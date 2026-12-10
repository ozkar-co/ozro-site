import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  customStoryQuests,
  getStoryQuest,
  type CustomStoryQuest,
} from '../../data/customStoryQuests';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const QuestCard = ({
  quest,
  onOpen,
}: {
  quest: CustomStoryQuest;
  onOpen: (quest: CustomStoryQuest) => void;
}) => (
  <article className="custom-npc-card">
    <div className="custom-npc-card-head">
      <div className="custom-quest-card-art">
        {quest.npcs[0]?.cutin ? (
          <img src={quest.npcs[0].cutin} alt="" />
        ) : (
          <img src="/icons/hunt.png" alt="" />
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

          <h5>Resultado</h5>
          <p>{quest.result}</p>

          <h5>Personajes</h5>
          <div className="custom-quest-cast">
            {quest.npcs.map((npc) => (
              <button
                key={npc.id}
                type="button"
                className="custom-quest-cast-card"
                onClick={() => onOpenNpc(npc.id)}
              >
                {npc.cutin ? (
                  <img src={npc.cutin} alt={npc.name} />
                ) : (
                  <img src="/icons/npc.png" alt="" />
                )}
                <span className="custom-quest-cast-name">{npc.name}</span>
                <span className="custom-npc-role">{npc.role}</span>
              </button>
            ))}
          </div>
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
