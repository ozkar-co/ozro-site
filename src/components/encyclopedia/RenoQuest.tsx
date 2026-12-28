import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { renoNpc, renoPools, type RenoReward } from '../../data/renoQuests';
import { resolveSprite, type SpriteRect } from '../../api/assets';
import { PLACEHOLDER_ITEM_ICON } from '../../api/placeholders';
import AtlasSprite from '../AtlasSprite';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const RewardTile = ({ item }: { item: RenoReward }) => {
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
      to={`/database?tab=items&q=${item.id}&run=1`}
      title={item.name}
    >
      <AtlasSprite sprite={icon} alt={item.name} className="custom-npc-item-icon" />
      <span className="custom-npc-item-name">{item.name}</span>
    </Link>
  );
};

const RenoQuest = () => (
  <div className="info-content hat-quests">
    <h2>Reno</h2>
    <p className="custom-section-intro">
      Reno cambia cristales de energía por un equipo al azar. Está en{' '}
      {renoNpc.location}. Los cristales salen de sus cacerías diarias: nivel 60
      para los en bruto, 80 para los purificados y 90 para los de alta energía.
    </p>

    {renoPools.map((pool) => (
      <section className="custom-quest-block" key={pool.id}>
        <h3>{pool.title}</h3>
        <p>{pool.cost}. El resultado es uno de estos equipos.</p>
        <div className="custom-npc-item-grid">
          {pool.hats.map((item) => (
            <RewardTile key={item.id} item={item} />
          ))}
        </div>
        {pool.others.length > 0 && (
          <>
            <p className="hat-quest-reno-others">También puede salir otro equipo.</p>
            <div className="custom-npc-item-grid">
              {pool.others.map((item) => (
                <RewardTile key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </section>
    ))}
  </div>
);

export default RenoQuest;
