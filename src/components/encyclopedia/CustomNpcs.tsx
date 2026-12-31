import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  customNpcGroups,
  type CustomNpc,
  type CustomNpcItemGroup,
  type CustomNpcItemRef,
  type InvocationRandomCost,
} from '../../data/customNpcs';
import { resolveNpcSprite } from '../../api/npcData';
import { resolveSprite, type SpriteRect } from '../../api/assets';
import { PLACEHOLDER_ITEM_ICON } from '../../api/placeholders';
import {
  isRastreadorNpc,
  rastreadoresTodayHint,
} from '../../data/rastreadoresPost';
import AtlasSprite from '../AtlasSprite';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

function findNpc(id: string): CustomNpc | null {
  for (const group of customNpcGroups) {
    const match = group.npcs.find((npc) => npc.id === id);
    if (match) return match;
  }
  return null;
}

const FALLBACK_SPRITE = '/icons/npc.png';
const LOCATION_COORDS = /\(\s*-?\d+\s*,\s*-?\d+\s*\)/;

function locationsWithCoords(locations: string[]): string[] {
  return locations.filter((location) => LOCATION_COORDS.test(location));
}

const SpritePortrait = ({
  name,
  sprite,
  large = false,
}: {
  name: string;
  sprite: string;
  large?: boolean;
}) => {
  const [rect, setRect] = useState<SpriteRect | null>(null);

  useEffect(() => {
    let cancelled = false;
    resolveNpcSprite(sprite).then((resolved) => {
      if (!cancelled) setRect(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, [sprite]);

  return (
    <div className={large ? 'custom-npc-portrait is-large' : 'npc-sprite'}>
      <AtlasSprite sprite={rect} alt={name} fallback={FALLBACK_SPRITE} />
    </div>
  );
};

const NpcPortrait = ({ npc, large = false }: { npc: CustomNpc; large?: boolean }) => {
  const [sprite, setSprite] = useState<SpriteRect | null>(null);
  const useCutin = Boolean(npc.cutin);

  useEffect(() => {
    if (useCutin || (npc.portraits && npc.portraits.length > 0)) return;
    let cancelled = false;
    resolveNpcSprite(npc.sprite).then((resolved) => {
      if (!cancelled) setSprite(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, [npc.sprite, npc.portraits, useCutin]);

  if (useCutin) {
    return (
      <div className={large ? 'custom-npc-portrait is-large has-cutin' : 'custom-npc-portrait has-cutin'}>
        <img src={npc.cutin} alt={npc.name} />
      </div>
    );
  }

  if (npc.portraits && npc.portraits.length > 0) {
    return (
      <div className={large ? 'custom-npc-portraits is-large' : 'custom-npc-portraits'}>
        {npc.portraits.map((person) => (
          <figure key={person.name}>
            <SpritePortrait name={person.name} sprite={person.sprite} large={large} />
            <figcaption>{person.name}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className={large ? 'custom-npc-portrait is-large' : 'npc-sprite'}>
      <AtlasSprite
        sprite={sprite}
        alt={npc.name}
        fallback={FALLBACK_SPRITE}
      />
    </div>
  );
};

const ItemTile = ({ item }: { item: CustomNpcItemRef }) => {
  const [icon, setIcon] = useState<SpriteRect | string>(PLACEHOLDER_ITEM_ICON);

  useEffect(() => {
    let cancelled = false;
    resolveSprite(item.id, 'items/icons').then((resolved) => {
      if (!cancelled) setIcon(resolved ?? PLACEHOLDER_ITEM_ICON);
    });
    return () => {
      cancelled = true;
    };
  }, [item.id]);

  return (
    <Link
      className="custom-npc-item-tile"
      to={`/database?tab=items&q=${item.id}`}
      title={item.name}
    >
      <AtlasSprite sprite={icon} alt={item.name} className="custom-npc-item-icon" />
      <span className="custom-npc-item-name">{item.name}</span>
    </Link>
  );
};

const ItemGroups = ({ groups }: { groups: CustomNpcItemGroup[] }) => (
  <>
    {groups.map((group) => (
      <section
        className={
          group.tone
            ? `custom-npc-item-group has-tone tone-${group.tone}`
            : 'custom-npc-item-group'
        }
        key={group.id}
      >
        <h5>{group.title}</h5>
        {group.blurb && <p className="custom-npc-item-blurb">{group.blurb}</p>}
        <div className="custom-npc-item-grid">
          {group.items.map((item) => (
            <ItemTile key={`${group.id}-${item.id}`} item={item} />
          ))}
        </div>
      </section>
    ))}
  </>
);

const NpcDetails = ({ npc }: { npc: CustomNpc }) => (
  <>
    <h5>Qué ofrece</h5>
    <ul>
      {npc.services.map((service) => (
        <li key={service}>{service}</li>
      ))}
    </ul>
    {npc.itemGroups && npc.itemGroups.length > 0 && (
      <ItemGroups groups={npc.itemGroups} />
    )}
    <h5>Dónde encontrarlo</h5>
    <ul>
      {npc.locations.map((location) => (
        <li key={location}>{location}</li>
      ))}
    </ul>
    {npc.invocationCosts && (
      <>
        <h5>Costos de invocación</h5>
        <div className="custom-table-wrap">
          <table className="bounty-table custom-repeatable-table custom-invocation-table">
            <thead>
              <tr>
                <th>Almas</th>
                <th>MVP</th>
                <th>Objetos</th>
              </tr>
            </thead>
            <tbody>
              {npc.invocationCosts.flatMap((group) =>
                group.mvps.map((mvp) => (
                  <tr key={`${group.souls}-${mvp.name}`}>
                    <td>{group.souls}</td>
                    <td>{mvp.name}</td>
                    <td>{mvp.keys.join(' + ')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="bounty-note">
          El costo se paga al crear la arena. Reingresar a una arena activa no vuelve a cobrar.
        </p>
      </>
    )}
    {npc.invocationRandomCosts && npc.invocationRandomCosts.length > 0 && (
      <>
        <h5>Eco al azar</h5>
        <div className="custom-table-wrap">
          <table className="bounty-table custom-repeatable-table custom-invocation-table">
            <thead>
              <tr>
                <th>Grupo</th>
                <th>Almas</th>
                <th>Monedas</th>
              </tr>
            </thead>
            <tbody>
              {npc.invocationRandomCosts.map((cost: InvocationRandomCost) => (
                <tr key={`random-${cost.groupSouls}`}>
                  <td>{cost.groupSouls} Almas</td>
                  <td>{cost.souls}</td>
                  <td>
                    {cost.coins} {cost.coins === 1 ? 'Moneda de Oro OzRo' : 'Monedas de Oro OzRo'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bounty-note">
          El azar elige un eco del mismo grupo. Está disponible en los grupos de 3 y 5 Almas.
        </p>
      </>
    )}
  </>
);

const NpcCard = ({ npc, onOpen }: { npc: CustomNpc; onOpen: (npc: CustomNpc) => void }) => {
  const cardLocations = locationsWithCoords(npc.locations);
  return (
    <article className="custom-npc-card">
      <div className="custom-npc-card-head">
        <NpcPortrait npc={npc} />
        <div>
          <h4>{npc.name}</h4>
          <span className="custom-npc-role">{npc.role}</span>
        </div>
      </div>
      <p className="custom-npc-summary">{npc.summary}</p>
      {cardLocations.length > 0 && (
        <p className="custom-npc-location">{cardLocations.join(' · ')}</p>
      )}
      <button
        type="button"
        className="custom-npc-details"
        onClick={() => onOpen(npc)}
      >
        Ver detalles
      </button>
    </article>
  );
};

const NpcModal = ({
  npc,
  onClose,
  onOpenQuest,
}: {
  npc: CustomNpc;
  onClose: () => void;
  onOpenQuest: (questId: string) => void;
}) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="custom-npc-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="custom-npc-modal"
        role="dialog"
        aria-modal="true"
        aria-label={npc.name}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="custom-npc-modal-close"
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>

        <div className={npc.portraits?.length ? 'custom-npc-modal-hero has-portraits' : 'custom-npc-modal-hero'}>
          <NpcPortrait npc={npc} large />
          <div className="custom-npc-modal-heading">
            <span className="custom-npc-role">{npc.role}</span>
            <h4>{npc.name}</h4>
            <p>{npc.summary}</p>
          </div>
        </div>

        <div className="custom-npc-modal-body">
          {npc.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {isRastreadorNpc(npc.id) && (
            <p className="custom-npc-rumor">{rastreadoresTodayHint()}</p>
          )}
          {npc.quest && (
            <>
              <h5>Quest relacionada</h5>
              <p>
                <button
                  type="button"
                  className="custom-quest-link"
                  onClick={() => onOpenQuest(npc.quest!.id)}
                >
                  {npc.quest.title}
                </button>
              </p>
            </>
          )}
          <NpcDetails npc={npc} />
        </div>
      </div>
    </div>
  );
};

const CustomNpcs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const npcParam = searchParams.get('npc');
  const [selectedNpc, setSelectedNpc] = useState<CustomNpc | null>(
    () => (npcParam ? findNpc(npcParam) : null)
  );

  useEffect(() => {
    if (!npcParam) {
      setSelectedNpc(null);
      return;
    }
    setSelectedNpc(findNpc(npcParam));
  }, [npcParam]);

  const openNpc = (npc: CustomNpc) => {
    setSelectedNpc(npc);
    setSearchParams({ tab: 'npcs', npc: npc.id }, { replace: true });
  };

  const closeNpc = () => {
    setSelectedNpc(null);
    setSearchParams({ tab: 'npcs' }, { replace: true });
  };

  const openQuest = (questId: string) => {
    setSearchParams({ tab: 'quests', quest: questId }, { replace: true });
  };

  return (
    <div className="info-content custom-npcs">
      <h2>NPCs personalizados</h2>
      <p className="custom-section-intro">
        Habitantes de Rune-Midgard con funciones propias de OzRo: economía, soporte,
        colecciones y lore.
      </p>

      {customNpcGroups.map((group) => (
        <section className="custom-npc-group" key={group.id}>
          <h3>{group.title}</h3>
          <p>{group.description}</p>
          <div className="custom-npc-list">
            {group.npcs.map((npc) => (
              <NpcCard key={npc.id} npc={npc} onOpen={openNpc} />
            ))}
          </div>
        </section>
      ))}

      {selectedNpc && (
        <NpcModal
          npc={selectedNpc}
          onClose={closeNpc}
          onOpenQuest={openQuest}
        />
      )}
    </div>
  );
};

export default CustomNpcs;
