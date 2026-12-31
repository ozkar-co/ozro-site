import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  customStoryQuests,
  getStoryQuest,
  type CustomStoryQuest,
} from '../../data/customStoryQuests';
import { customNpcGroups, type CustomNpc } from '../../data/customNpcs';
import { resolveNpcSprite } from '../../api/npcData';
import type { SpriteRect } from '../../api/assets';
import AtlasSprite from '../AtlasSprite';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const npcsById = new Map(customNpcGroups.flatMap((group) => group.npcs).map((npc) => [npc.id, npc]));

const npcCutin = (id: string, fallback?: string) => npcsById.get(id)?.cutin ?? fallback;

const QuestSprite = ({
  npc,
  fit,
  fallback = '/icons/npc.png',
}: {
  npc: CustomNpc | undefined;
  fit?: { maxWidth: number; maxHeight: number };
  fallback?: string;
}) => {
  const [sprite, setSprite] = useState<SpriteRect | null>(null);
  const key = npc?.sprite;

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    resolveNpcSprite(key).then((resolved) => {
      if (!cancelled) setSprite(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return <AtlasSprite sprite={sprite} alt={npc?.name ?? ''} fallback={fallback} fit={fit} />;
};

const QuestNpcCard = ({ npc, onOpen }: { npc: CustomNpc; onOpen: (npcId: string) => void }) => (
  <button type="button" className="custom-quest-cast-card" onClick={() => onOpen(npc.id)}>
    {npc.cutin ? (
      <img src={npc.cutin} alt={npc.name} />
    ) : (
      <span className="custom-quest-sprite">
        <QuestSprite npc={npc} />
      </span>
    )}
    <span className="custom-quest-cast-name">{npc.name}</span>
    <span className="custom-npc-role">{npc.role}</span>
    {npc.locations.map((location) => (
      <span key={location} className="custom-quest-coords">{location}</span>
    ))}
  </button>
);

const QuestCard = ({
  quest,
  onOpen,
}: {
  quest: CustomStoryQuest;
  onOpen: (quest: CustomStoryQuest) => void;
}) => {
  const lead = quest.npcs[0];
  const leadCutin = lead ? npcCutin(lead.id, lead.cutin) : undefined;
  return (
    <article className="custom-npc-card">
      <div className="custom-npc-card-head">
        <div className="custom-quest-card-art">
          {leadCutin ? (
            <img src={leadCutin} alt="" />
          ) : (
            <QuestSprite
              npc={npcsById.get(lead?.id)}
              fit={{ maxWidth: 56, maxHeight: 56 }}
              fallback="/icons/hunt.png"
            />
          )}
        </div>
        <div>
          <h4>{quest.title}</h4>
          <span className="custom-npc-role">Quest personalizada</span>
        </div>
      </div>
      <p className="custom-npc-summary">{quest.summary}</p>
      <p className="custom-npc-location">
        {quest.npcs.map((npc) => npc.name).join(' · ')}
      </p>
      <button type="button" className="custom-npc-details" onClick={() => onOpen(quest)}>
        Leer entrada
      </button>
    </article>
  );
};

const QuestModal = ({
  quest,
  onClose,
  onOpenNpc,
}: {
  quest: CustomStoryQuest;
  onClose: () => void;
  onOpenNpc: (npcId: string) => void;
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

  const startNpc = quest.startNpcId ? npcsById.get(quest.startNpcId) : undefined;
  const suspects = (quest.suspectIds ?? []).flatMap((id) => npcsById.get(id) ?? []);

  return (
    <div className="custom-npc-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="custom-npc-modal custom-quest-modal"
        role="dialog"
        aria-modal="true"
        aria-label={quest.title}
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

        <div className="custom-npc-modal-hero">
          <div className="custom-npc-modal-heading">
            <span className="custom-npc-role">Quest personalizada</span>
            <h4>{quest.title}</h4>
            <p>{quest.summary}</p>
          </div>
        </div>

        <div className="custom-npc-modal-body">
          <h5>Lore</h5>
          {quest.lore.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {startNpc && (
            <>
              <h5>Punto de partida</h5>
              <div className="custom-quest-cast">
                <QuestNpcCard npc={startNpc} onOpen={onOpenNpc} />
              </div>
            </>
          )}

          <h5>Resultado</h5>
          <p>{quest.result}</p>

          <h5>Personajes</h5>
          <div className="custom-quest-cast">
            {quest.npcs.map((npc) => {
              const cutin = npcCutin(npc.id, npc.cutin);
              return (
                <button
                  key={npc.id}
                  type="button"
                  className="custom-quest-cast-card"
                  onClick={() => onOpenNpc(npc.id)}
                >
                  {cutin ? (
                    <img src={cutin} alt={npc.name} />
                  ) : (
                    <span className="custom-quest-sprite">
                      <QuestSprite npc={npcsById.get(npc.id)} />
                    </span>
                  )}
                  <span className="custom-quest-cast-name">{npc.name}</span>
                  <span className="custom-npc-role">{npc.role}</span>
                </button>
              );
            })}
          </div>

          {suspects.length > 0 && (
            <>
              <h5>Sospechosos</h5>
              <div className="custom-quest-cast">
                {suspects.map((npc) => (
                  <QuestNpcCard key={npc.id} npc={npc} onOpen={onOpenNpc} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const StoryQuests = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const questParam = searchParams.get('quest');
  const [selected, setSelected] = useState<CustomStoryQuest | null>(
    () => (questParam ? getStoryQuest(questParam) ?? null : null)
  );

  useEffect(() => {
    if (!questParam) {
      setSelected(null);
      return;
    }
    setSelected(getStoryQuest(questParam) ?? null);
  }, [questParam]);

  const openQuest = (quest: CustomStoryQuest) => {
    setSelected(quest);
    setSearchParams({ tab: 'quests', quest: quest.id }, { replace: true });
  };

  const closeQuest = () => {
    setSelected(null);
    setSearchParams({ tab: 'quests' }, { replace: true });
  };

  const openNpc = (npcId: string) => {
    setSearchParams({ tab: 'npcs', npc: npcId }, { replace: true });
  };

  return (
    <div className="info-content custom-npcs">
      <h2>Quests personalizadas</h2>
      <p className="custom-section-intro">
        Arcos de lore creados para OzRo. Cada entrada presenta la historia y lo que
        desbloquea; no es una guía de pasos.
      </p>

      <div className="custom-npc-list">
        {customStoryQuests.map((quest) => (
          <QuestCard key={quest.id} quest={quest} onOpen={openQuest} />
        ))}
      </div>

      {selected && (
        <QuestModal quest={selected} onClose={closeQuest} onOpenNpc={openNpc} />
      )}
    </div>
  );
};

export default StoryQuests;
