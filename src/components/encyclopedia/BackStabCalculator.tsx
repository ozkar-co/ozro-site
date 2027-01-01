import { useEffect, useMemo, useState } from 'react';
import type { MobDetail } from '../../api/client';
import {
  BACK_STAB_MAX_BASE_LEVEL,
  BACK_STAB_MAX_LV,
  BACK_STAB_MAX_STAT,
  BACK_STAB_WEAPONS,
  backStabHits,
  backStabSkillRatio,
  damageAgainstMob,
  emptyMods,
  normalizeMob,
  type BackStabInput,
  type BackStabWeapon,
} from '../../api/backStabDamage';
import { ELEMENT_LABELS, WEAPON_ELEMENTS, type WeaponElement } from '../../api/elementDamage';
import { fetchSpawnedMobs, searchMobsByName } from '../../api/skillCalculatorData';
import '../../styles/SkillDamageCalculator.css';

const numberFormat = new Intl.NumberFormat('es');
const STAR_VARIANT_AEGIS = /^C[1-5]_/;

function formatInt(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return numberFormat.format(Math.round(value));
}

function isStarVariant(mob: MobDetail): boolean {
  return STAR_VARIANT_AEGIS.test(mob.nameAegis || '');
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

const BackStabCalculator = () => {
  const [skillLv, setSkillLv] = useState(BACK_STAB_MAX_LV);
  const [element, setElement] = useState<WeaponElement>('Neutral');
  const [weaponType, setWeaponType] = useState<BackStabWeapon>('dagger');
  const [baseLevel, setBaseLevel] = useState(150);
  const [str, setStr] = useState(1);
  const [dex, setDex] = useState(1);
  const [luk, setLuk] = useState(1);
  const [weaponAtk, setWeaponAtk] = useState(0);
  const [weaponLevel, setWeaponLevel] = useState(1);
  const [refine, setRefine] = useState(0);
  const [extraAtk, setExtraAtk] = useState(0);
  const [meleePercent, setMeleePercent] = useState(0);
  const [racePercent, setRacePercent] = useState(0);
  const [sizePercent, setSizePercent] = useState(0);
  const [elementPercent, setElementPercent] = useState(0);
  const [atkPercent, setAtkPercent] = useState(0);
  const [skillPercent, setSkillPercent] = useState(0);
  const [bossPercent, setBossPercent] = useState(0);
  const [ignoreDefPercent, setIgnoreDefPercent] = useState(0);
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

  const mods = useMemo(() => {
    const next = emptyMods();
    if (racePercent) next.race.All = racePercent;
    if (sizePercent) next.size.All = sizePercent;
    if (elementPercent) next.element.All = elementPercent;
    if (bossPercent) next.mobClass.Boss = bossPercent;
    if (ignoreDefPercent) next.ignoreDefRace.All = ignoreDefPercent;
    next.atkRate = atkPercent;
    next.skillAtk = skillPercent;
    return next;
  }, [
    racePercent,
    sizePercent,
    elementPercent,
    bossPercent,
    ignoreDefPercent,
    atkPercent,
    skillPercent,
  ]);

  const input: BackStabInput = useMemo(
    () => ({
      skillLv,
      baseLevel,
      str,
      dex,
      luk,
      weaponAtk,
      weaponLevel,
      refine,
      extraAtk,
      weaponElement: element,
      weaponType,
      patk: 0,
      shortAtkRate: meleePercent,
      mods,
    }),
    [
      skillLv,
      baseLevel,
      str,
      dex,
      luk,
      weaponAtk,
      weaponLevel,
      refine,
      extraAtk,
      element,
      weaponType,
      meleePercent,
      mods,
    ]
  );

  const hasAttack = weaponAtk > 0 || extraAtk > 0 || str > 1 || dex > 1;
  const hits = backStabHits(weaponType);
  const skillRatio = backStabSkillRatio(skillLv);

  const topOneshots = useMemo(() => {
    if (!hasAttack) return [];
    const ranked = [];
    for (const mob of mobs) {
      if (isStarVariant(mob)) continue;
      const normalized = normalizeMob(mob);
      if (!normalized) continue;
      const probe = damageAgainstMob(input, normalized);
      const best = damageAgainstMob({ ...input, weaponElement: probe.bestElement }, normalized, probe.bestElement);
      if (!best.oneshot) continue;
      ranked.push({ mob: normalized, result: best });
    }
    ranked.sort(
      (a, b) =>
        b.mob.baseExp - a.mob.baseExp ||
        b.mob.jobExp - a.mob.jobExp ||
        b.mob.hp - a.mob.hp
    );
    return ranked.slice(0, 10);
  }, [mobs, hasAttack, input]);

  const selectedNormalized = selectedMob ? normalizeMob(selectedMob) : null;
  const selectedResult =
    selectedNormalized && hasAttack
      ? damageAgainstMob(input, selectedNormalized, element)
      : null;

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

  return (
    <div className="skill-calc">
      <div className="encyclopedia-formula-panel">
        <section className="skill-calc-block">
          <h4>Skill</h4>
          <div className="encyclopedia-formula-grid">
            <NumberField
              label="Nivel de Back Stab"
              value={skillLv}
              onChange={setSkillLv}
              min={1}
              max={BACK_STAB_MAX_LV}
            />
            <label className="encyclopedia-formula-field">
              <span>Arma</span>
              <select
                value={weaponType}
                onChange={(event) => setWeaponType(event.target.value as BackStabWeapon)}
              >
                {BACK_STAB_WEAPONS.map((weapon) => (
                  <option key={weapon.id} value={weapon.id}>
                    {weapon.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="encyclopedia-formula-field">
              <span>Elemento del arma</span>
              <select value={element} onChange={(event) => setElement(event.target.value as WeaponElement)}>
                {WEAPON_ELEMENTS.map((key) => (
                  <option key={key} value={key}>
                    {ELEMENT_LABELS[key]}
                  </option>
                ))}
              </select>
            </label>
            <NumberField
              label="Nivel base"
              value={baseLevel}
              onChange={setBaseLevel}
              min={1}
              max={BACK_STAB_MAX_BASE_LEVEL}
            />
          </div>
        </section>

        <section className="skill-calc-block">
          <h4>Stats</h4>
          <div className="encyclopedia-formula-grid">
            <NumberField label="STR total" value={str} onChange={setStr} min={1} max={BACK_STAB_MAX_STAT} />
            <NumberField label="DEX total" value={dex} onChange={setDex} min={1} max={BACK_STAB_MAX_STAT} />
            <NumberField label="LUK total" value={luk} onChange={setLuk} min={1} max={BACK_STAB_MAX_STAT} />
            <NumberField label="ATK del arma" value={weaponAtk} onChange={setWeaponAtk} />
            <NumberField label="Nivel del arma" value={weaponLevel} onChange={setWeaponLevel} min={1} max={4} />
            <NumberField label="Refine" value={refine} onChange={setRefine} max={20} />
          </div>
        </section>

        <section className="skill-calc-block">
          <h4>Modificadores</h4>
          <div className="encyclopedia-formula-grid">
            <NumberField label="ATK extra" value={extraAtk} onChange={setExtraAtk} />
            <NumberField label="Cuerpo a cuerpo %" value={meleePercent} onChange={setMeleePercent} />
            <NumberField label="Raza %" value={racePercent} onChange={setRacePercent} />
            <NumberField label="Tamaño %" value={sizePercent} onChange={setSizePercent} />
            <NumberField label="Elemento %" value={elementPercent} onChange={setElementPercent} />
            <NumberField label="ATK %" value={atkPercent} onChange={setAtkPercent} />
            <NumberField label="Back Stab %" value={skillPercent} onChange={setSkillPercent} />
            <NumberField label="Boss %" value={bossPercent} onChange={setBossPercent} />
            <NumberField label="Ignorar DEF %" value={ignoreDefPercent} onChange={setIgnoreDefPercent} />
          </div>
        </section>

        <p className="skill-calc-ratio">
          Ratio de skill: <strong>{formatInt(skillRatio)}%</strong>
          {' · '}
          {formatInt(hits)} golpe{hits === 1 ? '' : 's'}
          {' · '}
          {ELEMENT_LABELS[element]}
        </p>
      </div>

      <section className="skill-calc-section">
        <h3>Top 10 oneshot</h3>
        <p className="encyclopedia-catalog-muted">
          Los oneshots que más EXP base dan. Cada uno usa el elemento de arma que más daño le hace. El oneshot se decide con el daño mínimo de todos los golpes juntos.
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
                  <th>Mob</th>
                  <th>Nv</th>
                  <th>HP</th>
                  <th>EXP base</th>
                  <th>EXP job</th>
                  <th>Elemento</th>
                  <th>Daño</th>
                </tr>
              </thead>
              <tbody>
                {topOneshots.map((row) => (
                  <tr key={row.mob.id}>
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
                    <td>{row.result.bestElementLabel}</td>
                    <td>
                      {formatInt(row.result.min)} ~ {formatInt(row.result.max)}
                    </td>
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
              Daño total {formatInt(selectedResult.min)} ~ {formatInt(selectedResult.max)}
              {' · '}
              promedio {formatInt(selectedResult.avg)}
            </p>
            <p>
              Por golpe {formatInt(selectedResult.perHitMin)} ~ {formatInt(selectedResult.perHitMax)}
              {' · '}
              {selectedResult.hits} golpe{selectedResult.hits === 1 ? '' : 's'}
            </p>
            <p>
              Casteos para matar: <strong>{formatInt(selectedResult.castsMin)}</strong>
              {' '}
              con el daño mínimo
              {selectedResult.castsAvg !== selectedResult.castsMin
                ? ` · ${formatInt(selectedResult.castsAvg)} con el promedio`
                : ''}
            </p>
            <p>
              Elemento elegido: {selectedResult.usedElementLabel}.
              Mejor opción: {selectedResult.bestElementLabel}.
            </p>
            {selectedResult.plant && <p>Este mob recibe 1 de daño por golpe.</p>}
          </div>
        )}
      </section>
    </div>
  );
};

export default BackStabCalculator;
