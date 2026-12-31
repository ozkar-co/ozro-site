import { useEffect, useMemo, useState } from 'react';
import type { MobDetail } from '../../api/client';
import {
  CANNONBALLS,
  CART_CANNON_MAX_LV,
  CART_REMODELING_MAX,
  CART_REMODELING_MIN,
  GENETIC_MAX_BASE_LEVEL,
  GENETIC_MAX_STAT,
  cannonballByElement,
  cannonballById,
  cartCannonSkillRatio,
  damageAgainstMob,
  normalizeMob,
  type CartCannonInput,
  type StatInputMode,
  type WeaponStatKind,
} from '../../api/cartCannonDamage';
import { ELEMENT_LABELS, type WeaponElement } from '../../api/elementDamage';
import { fetchApplicableCards, fetchSpawnedMobs, searchMobsByName } from '../../api/skillCalculatorData';
import {
  CARD_GROUP_LABELS,
  combineSelectedCards,
  type CardModGroup,
  type ParsedCard,
} from '../../api/skillCardMods';
import '../../styles/SkillDamageCalculator.css';

const numberFormat = new Intl.NumberFormat('es');
const GROUP_ORDER: CardModGroup[] = [
  'skill',
  'ranged',
  'race',
  'size',
  'element',
  'class',
  'atk',
  'ignoreDef',
];

function formatInt(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return numberFormat.format(Math.round(value));
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label className="encyclopedia-formula-field">
      <span>{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
      />
    </label>
  );
}

const CartCannonCalculator = () => {
  const [skillLv, setSkillLv] = useState(5);
  const [remodelingLv, setRemodelingLv] = useState(CART_REMODELING_MIN);
  const [element, setElement] = useState<WeaponElement>('Neutral');
  const [cannonballId, setCannonballId] = useState(18004);
  const [mode, setMode] = useState<StatInputMode>('final');
  const [baseLevel, setBaseLevel] = useState(150);
  const [intStat, setIntStat] = useState(100);
  const [statusAtk, setStatusAtk] = useState(0);
  const [weaponSideAtk, setWeaponSideAtk] = useState(0);
  const [str, setStr] = useState(1);
  const [dex, setDex] = useState(100);
  const [luk, setLuk] = useState(1);
  const [weaponKind, setWeaponKind] = useState<WeaponStatKind>('ranged');
  const [weaponAtk, setWeaponAtk] = useState(0);
  const [weaponLevel, setWeaponLevel] = useState(4);
  const [refine, setRefine] = useState(0);
  const [extraWeaponAtk, setExtraWeaponAtk] = useState(0);
  const [extraEquipAtk, setExtraEquipAtk] = useState(0);
  const [modsOpen, setModsOpen] = useState(false);
  const [selectedCardIds, setSelectedCardIds] = useState<number[]>([]);
  const [cards, setCards] = useState<ParsedCard[]>([]);
  const [cardsError, setCardsError] = useState<string | null>(null);
  const [cardsLoading, setCardsLoading] = useState(false);
  const [mobs, setMobs] = useState<MobDetail[]>([]);
  const [mobsError, setMobsError] = useState<string | null>(null);
  const [mobsLoading, setMobsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MobDetail[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedMob, setSelectedMob] = useState<MobDetail | null>(null);

  useEffect(() => {
    let cancelled = false;
    setMobsLoading(true);
    fetchSpawnedMobs()
      .then((rows) => {
        if (!cancelled) {
          setMobs(rows);
          setMobsError(null);
        }
      })
      .catch((error: Error) => {
        if (!cancelled) setMobsError(error.message);
      })
      .finally(() => {
        if (!cancelled) setMobsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!modsOpen || cards.length > 0 || cardsLoading) return;
    let cancelled = false;
    setCardsLoading(true);
    fetchApplicableCards()
      .then((rows) => {
        if (!cancelled) {
          setCards(rows);
          setCardsError(null);
        }
      })
      .catch((error: Error) => {
        if (!cancelled) setCardsError(error.message);
      })
      .finally(() => {
        if (!cancelled) setCardsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [modsOpen, cards.length, cardsLoading]);

  const selectedBall = cannonballById(cannonballId);
  const mods = useMemo(
    () => combineSelectedCards(cards, selectedCardIds),
    [cards, selectedCardIds]
  );

  const input: CartCannonInput = useMemo(
    () => ({
      skillLv,
      remodelingLv,
      baseLevel,
      intStat,
      patk: 0,
      mode,
      statusAtk,
      weaponSideAtk,
      str,
      dex,
      luk,
      weaponKind,
      weaponAtk,
      weaponLevel,
      refine,
      extraWeaponAtk,
      extraEquipAtk,
      cannonballId,
      mods,
    }),
    [
      skillLv,
      remodelingLv,
      baseLevel,
      intStat,
      mode,
      statusAtk,
      weaponSideAtk,
      str,
      dex,
      luk,
      weaponKind,
      weaponAtk,
      weaponLevel,
      refine,
      extraWeaponAtk,
      extraEquipAtk,
      cannonballId,
      mods,
    ]
  );

  const skillRatio = cartCannonSkillRatio(skillLv, remodelingLv, intStat, baseLevel);
  const hasAttack =
    mode === 'final'
      ? statusAtk > 0 || weaponSideAtk > 0 || weaponAtk > 0
      : weaponAtk > 0 || extraWeaponAtk > 0 || dex > 1 || str > 1;

  const topOneshots = useMemo(() => {
    if (!hasAttack) return [];
    const ranked = [];
    for (const mob of mobs) {
      const normalized = normalizeMob(mob);
      if (!normalized) continue;
      const probe = damageAgainstMob({ ...input, cannonballId: 18000 }, normalized);
      const best = damageAgainstMob(
        { ...input, cannonballId: probe.bestBall.id },
        normalized,
        probe.bestBall
      );
      if (!best.oneshot) continue;
      ranked.push({ mob: normalized, result: best });
    }
    ranked.sort((a, b) => b.mob.hp - a.mob.hp || b.mob.level - a.mob.level);
    return ranked.slice(0, 10);
  }, [mobs, hasAttack, input]);

  const selectedNormalized = selectedMob ? normalizeMob(selectedMob) : null;
  const selectedResult =
    selectedNormalized && hasAttack
      ? damageAgainstMob(input, selectedNormalized, selectedBall)
      : null;

  const groupedCards = useMemo(() => {
    const groups = new Map<CardModGroup, ParsedCard[]>();
    for (const group of GROUP_ORDER) groups.set(group, []);
    for (const card of cards) {
      groups.get(card.group)?.push(card);
    }
    return groups;
  }, [cards]);

  const onElementChange = (next: WeaponElement) => {
    setElement(next);
    setCannonballId(cannonballByElement(next).id);
  };

  const runSearch = () => {
    const term = query.trim();
    if (!term) {
      setSearchResults([]);
      return;
    }
    searchMobsByName(term)
      .then((rows) => {
        setSearchResults(rows);
        setSearchError(null);
        if (rows.length === 1) setSelectedMob(rows[0]);
      })
      .catch((error: Error) => setSearchError(error.message));
  };

  const toggleCard = (id: number) => {
    setSelectedCardIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );
  };

  return (
    <div className="skill-calc">
      <div className="encyclopedia-formula-panel">
        <div className="skill-calc-toolbar">
          <div className="skill-calc-mode">
            <button
              type="button"
              className={mode === 'final' ? 'is-active' : ''}
              onClick={() => setMode('final')}
            >
              ATK final
            </button>
            <button
              type="button"
              className={mode === 'base' ? 'is-active' : ''}
              onClick={() => setMode('base')}
            >
              Stats base
            </button>
          </div>
          <button type="button" className="custom-npc-details" onClick={() => setModsOpen(true)}>
            Cartas{selectedCardIds.length ? ` (${selectedCardIds.length})` : ''}
          </button>
        </div>

        <div className="encyclopedia-formula-grid">
          <NumberField label="Nivel de Cart Cannon" value={skillLv} onChange={setSkillLv} min={1} max={CART_CANNON_MAX_LV} />
          <NumberField
            label="Cart Remodeling"
            value={remodelingLv}
            onChange={(value) =>
              setRemodelingLv(Math.min(CART_REMODELING_MAX, Math.max(CART_REMODELING_MIN, value)))
            }
            min={CART_REMODELING_MIN}
            max={CART_REMODELING_MAX}
          />
          <label className="encyclopedia-formula-field">
            <span>Elemento</span>
            <select value={element} onChange={(event) => onElementChange(event.target.value as WeaponElement)}>
              {Object.entries(ELEMENT_LABELS)
                .filter(([key]) => key !== 'Undead')
                .map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
            </select>
          </label>
          <label className="encyclopedia-formula-field">
            <span>Bala</span>
            <select
              value={cannonballId}
              onChange={(event) => {
                const id = Number(event.target.value);
                setCannonballId(id);
                setElement(cannonballById(id).element);
              }}
            >
              {CANNONBALLS.map((ball) => (
                <option key={ball.id} value={ball.id}>
                  {ball.name} · {ball.attack} ATK
                </option>
              ))}
            </select>
          </label>
          <NumberField label="Nivel base" value={baseLevel} onChange={setBaseLevel} min={1} max={GENETIC_MAX_BASE_LEVEL} />
          <NumberField label="INT" value={intStat} onChange={setIntStat} min={1} max={GENETIC_MAX_STAT} />

          {mode === 'final' ? (
            <>
              <NumberField label="ATK de status" value={statusAtk} onChange={setStatusAtk} />
              <NumberField label="ATK de arma" value={weaponSideAtk} onChange={setWeaponSideAtk} />
              <NumberField label="DEX" value={dex} onChange={setDex} min={1} max={GENETIC_MAX_STAT} />
              <NumberField label="ATK del arma" value={weaponAtk} onChange={setWeaponAtk} />
              <NumberField label="Nivel del arma" value={weaponLevel} onChange={setWeaponLevel} min={1} max={4} />
              <NumberField label="Refine" value={refine} onChange={setRefine} max={20} />
            </>
          ) : (
            <>
              <NumberField label="STR" value={str} onChange={setStr} min={1} max={GENETIC_MAX_STAT} />
              <NumberField label="DEX" value={dex} onChange={setDex} min={1} max={GENETIC_MAX_STAT} />
              <NumberField label="LUK" value={luk} onChange={setLuk} min={1} max={GENETIC_MAX_STAT} />
              <label className="encyclopedia-formula-field">
                <span>Arma</span>
                <select
                  value={weaponKind}
                  onChange={(event) => setWeaponKind(event.target.value as WeaponStatKind)}
                >
                  <option value="ranged">Distancia</option>
                  <option value="melee">Cuerpo a cuerpo</option>
                </select>
              </label>
              <NumberField label="ATK del arma" value={weaponAtk} onChange={setWeaponAtk} />
              <NumberField label="Nivel del arma" value={weaponLevel} onChange={setWeaponLevel} min={1} max={4} />
              <NumberField label="Refine" value={refine} onChange={setRefine} max={20} />
              <NumberField label="ATK extra de arma" value={extraWeaponAtk} onChange={setExtraWeaponAtk} />
              <NumberField label="ATK extra de equipo" value={extraEquipAtk} onChange={setExtraEquipAtk} />
            </>
          )}
        </div>
        <p className="skill-calc-ratio">
          Ratio de skill: <strong>{formatInt(skillRatio)}%</strong>
          {' · '}
          {selectedBall.name} ({ELEMENT_LABELS[selectedBall.element]})
        </p>
      </div>

      <section className="skill-calc-section">
        <h3>Top 10 oneshot</h3>
        <p className="encyclopedia-catalog-muted">
          Los mobs más fuertes que mueren de un golpe con el mínimo daño. Cada uno usa la bala que más daño le hace.
        </p>
        {mobsLoading && <p>Cargando mobs…</p>}
        {mobsError && <p className="skill-calc-error">{mobsError}</p>}
        {!mobsLoading && !hasAttack && <p>Indica el ATK para calcular el top.</p>}
        {!mobsLoading && hasAttack && topOneshots.length === 0 && (
          <p>Con estos stats no hay oneshots entre los mobs con spawn.</p>
        )}
        {topOneshots.length > 0 && (
          <div className="custom-table-wrap">
            <table className="bounty-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Mob</th>
                  <th>Nv</th>
                  <th>HP</th>
                  <th>EXP base</th>
                  <th>EXP job</th>
                  <th>Bala</th>
                  <th>Daño mín.</th>
                </tr>
              </thead>
              <tbody>
                {topOneshots.map((row, index) => (
                  <tr key={row.mob.id}>
                    <td>{index + 1}</td>
                    <td>
                      <button
                        type="button"
                        className="skill-calc-mob-link"
                        onClick={() => setSelectedMob(mobs.find((mob) => mob.id === row.mob.id) ?? null)}
                      >
                        {row.mob.name}
                      </button>
                    </td>
                    <td>{row.mob.level}</td>
                    <td>{formatInt(row.mob.hp)}</td>
                    <td>{formatInt(row.mob.baseExp)}</td>
                    <td>{formatInt(row.mob.jobExp)}</td>
                    <td>
                      {row.result.bestBall.name} · {row.result.bestElementLabel}
                    </td>
                    <td>{formatInt(row.result.min)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="skill-calc-section">
        <h3>Buscar un mob</h3>
        <form
          className="skill-calc-search"
          onSubmit={(event) => {
            event.preventDefault();
            runSearch();
          }}
        >
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nombre o ID"
          />
          <button type="submit" className="custom-npc-details">
            Buscar
          </button>
        </form>
        {searchError && <p className="skill-calc-error">{searchError}</p>}
        {searchResults.length > 0 && (
          <ul className="skill-calc-results">
            {searchResults.map((mob) => (
              <li key={mob.id}>
                <button type="button" onClick={() => setSelectedMob(mob)}>
                  {mob.name} <span>#{mob.id}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {selectedMob && selectedNormalized && selectedResult && (
          <div className="encyclopedia-formula-result skill-calc-mob-detail">
            <h4>{selectedNormalized.name}</h4>
            <p>
              Nivel {selectedNormalized.level} · HP {formatInt(selectedNormalized.hp)} · EXP{' '}
              {formatInt(selectedNormalized.baseExp)} / {formatInt(selectedNormalized.jobExp)}
            </p>
            <p>
              Daño {formatInt(selectedResult.min)}–{formatInt(selectedResult.max)}
              {' · '}
              promedio {formatInt(selectedResult.avg)}
            </p>
            <p>
              Hits para matar: <strong>{formatInt(selectedResult.hitsMin)}</strong>
              {' '}
              con el daño mínimo
              {selectedResult.hitsAvg !== selectedResult.hitsMin
                ? ` · ${formatInt(selectedResult.hitsAvg)} con el promedio`
                : ''}
            </p>
            <p>
              Bala elegida: {selectedResult.usedBall.name} ({selectedResult.usedElementLabel}).
              Mejor opción: {selectedResult.bestBall.name} ({selectedResult.bestElementLabel}).
            </p>
            {selectedResult.plant && <p>Este mob recibe 1 de daño por golpe.</p>}
          </div>
        )}
      </section>

      {modsOpen && (
        <div className="custom-npc-modal-backdrop" onClick={() => setModsOpen(false)} role="presentation">
          <div
            className="custom-npc-modal skill-calc-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button type="button" className="custom-npc-modal-close" onClick={() => setModsOpen(false)}>
              ×
            </button>
            <div className="skill-calc-modal-body">
              <h3>Cartas que afectan Cart Cannon</h3>
              {cardsLoading && <p>Cargando cartas…</p>}
              {cardsError && <p className="skill-calc-error">{cardsError}</p>}
              {GROUP_ORDER.map((group) => {
                const list = groupedCards.get(group) || [];
                if (list.length === 0) return null;
                return (
                  <section key={group} className="skill-calc-card-group">
                    <h4>{CARD_GROUP_LABELS[group]}</h4>
                    <ul>
                      {list.map((card) => (
                        <li key={card.id}>
                          <label>
                            <input
                              type="checkbox"
                              checked={selectedCardIds.includes(card.id)}
                              onChange={() => toggleCard(card.id)}
                            />
                            <span>
                              {card.name}
                              <small>
                                {card.summary}
                                {card.conditional ? ' · depende de condiciones' : ''}
                              </small>
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartCannonCalculator;
