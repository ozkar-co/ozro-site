import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { resolveSprite, type SpriteRect } from '../../api/assets';
import { PLACEHOLDER_MOB_SPRITE } from '../../api/placeholders';
import { endlessFinalWaves, endlessFloors, type EndlessMob } from '../../data/endlessTower';
import AtlasSprite from '../AtlasSprite';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';
import '../../styles/EndlessTower.css';

const MOB_IDS = [...new Set([
  ...endlessFloors.flatMap((f) => [...f.mobs, ...(f.random?.options ?? [])].map((m) => m.id)),
  ...endlessFinalWaves.flatMap((w) => w.mobs.map((m) => m.id)),
])];

const BLOCKS = [0, 25, 50, 75].map((start) => endlessFloors.slice(start, start + 25));

type Sprites = Record<number, SpriteRect | null>;

const MobRow = ({ mob, sprites }: { mob: EndlessMob; sprites: Sprites }) => (
  <li>
    <Link
      className={mob.mvp ? 'et-mob is-mvp' : 'et-mob'}
      to={`/database?tab=mobs&q=${mob.id}&run=1`}
      title={mob.species ? `${mob.name} (${mob.species})` : mob.name}
    >
      <span className="et-sprite">
        <AtlasSprite
          sprite={sprites[mob.id]}
          alt=""
          fallback={PLACEHOLDER_MOB_SPRITE}
          fit={mob.mvp ? { maxWidth: 44, maxHeight: 44 } : { maxWidth: 28, maxHeight: 28 }}
        />
      </span>
      <span className="et-mob-name">
        {mob.name}
        {mob.species && <small>{mob.species}</small>}
      </span>
      <span className="et-count">×{mob.count}</span>
    </Link>
  </li>
);

const EndlessTower = () => {
  const [sprites, setSprites] = useState<Sprites>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all(MOB_IDS.map(async (id) => [id, await resolveSprite(id, 'mobs/sprites')] as const))
      .then((entries) => {
        if (!cancelled) setSprites(Object.fromEntries(entries));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="info-content endless-tower">
      <h2>Torre Infinita</h2>

      {BLOCKS.map((block) => (
        <section className="custom-quest-block" key={block[0].floor}>
          <h3>Pisos {block[0].floor}–{block[block.length - 1].floor}</h3>
          <div className="et-grid">
            {block.map((floor) => (
              <article className={floor.mobs.some((m) => m.mvp) ? 'et-card is-mvp' : 'et-card'} key={floor.floor}>
                <h4>Piso {floor.floor}</h4>
                {floor.mobs.length > 0 && (
                  <ul className="et-mobs">
                    {floor.mobs.map((mob) => <MobRow key={mob.id} mob={mob} sprites={sprites} />)}
                  </ul>
                )}
                {floor.random && (
                  <details className="et-random">
                    <summary>{floor.random.picks} aleatorios entre {floor.random.options.length}</summary>
                    <ul className="et-mobs">
                      {floor.random.options.map((mob, i) => <MobRow key={i} mob={mob} sprites={sprites} />)}
                    </ul>
                  </details>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="custom-quest-block">
        <h3>Piso 101</h3>
        <div className="et-grid">
          {endlessFinalWaves.map((wave, i) => (
            <article className={wave.mobs.some((m) => m.mvp) ? 'et-card is-mvp' : 'et-card'} key={i}>
              <h4>Oleada {i + 1}</h4>
              <ul className="et-mobs">
                {wave.mobs.map((mob) => <MobRow key={mob.id} mob={mob} sprites={sprites} />)}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EndlessTower;
