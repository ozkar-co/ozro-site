import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { hatQuests, type HatQuest } from '../../data/hatQuests';
import { resolveSprite, type SpriteRect } from '../../api/assets';
import { PLACEHOLDER_ITEM_ICON } from '../../api/placeholders';
import AtlasSprite from '../AtlasSprite';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const HatQuestCard = ({ quest }: { quest: HatQuest }) => {
  const [icon, setIcon] = useState<SpriteRect | string>(PLACEHOLDER_ITEM_ICON);

  useEffect(() => {
    let cancelled = false;
    resolveSprite(quest.id, 'items/icons').then((resolved) => {
      if (!cancelled) setIcon(resolved ?? PLACEHOLDER_ITEM_ICON);
    });
    return () => {
      cancelled = true;
    };
  }, [quest.id]);

  return (
    <article className="hat-quest-card">
      <AtlasSprite sprite={icon} alt="" className="hat-quest-icon" />
      <Link
        className="hat-quest-name"
        to={`/database?tab=items&q=${quest.id}&run=1`}
        title={quest.name}
      >
        {quest.name}
      </Link>
      <p className="hat-quest-ingredients" title={quest.ingredients}>
        {quest.ingredients}
      </p>
      <p className="hat-quest-npc">{quest.npc}</p>
      <p className="hat-quest-location">{quest.location}</p>
    </article>
  );
};

const HatQuests = () => {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return hatQuests;
    return hatQuests.filter((quest) =>
      [quest.name, quest.ingredients, quest.npc, quest.location]
        .join(' ')
        .toLowerCase()
        .includes(needle),
    );
  }, [query]);

  return (
    <div className="info-content hat-quests">
      <h2>Quests de sombreros</h2>
      <p className="custom-section-intro">
        Sombreros que se fabrican o se reclaman hablando con un NPC. El nombre
        abre la ficha del objeto.
      </p>

      <div className="encyclopedia-catalog-controls">
        <label className="encyclopedia-catalog-search">
          <span>Buscar</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Sombrero, ingrediente o NPC"
          />
        </label>
        <p className="encyclopedia-catalog-meta">
          {visible.length} de {hatQuests.length}
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="bounty-note">No hay quests de sombrero con ese filtro.</p>
      ) : (
        <div className="hat-quest-grid">
          {visible.map((quest) => (
            <HatQuestCard key={quest.id} quest={quest} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HatQuests;
