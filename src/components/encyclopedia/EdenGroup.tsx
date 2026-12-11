import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { mapDetailHref } from '../../api/databaseMappers';
import { edenBrackets, edenHeadquarters } from '../../data/edenGroup';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const formatExp = (value: number) => value.toLocaleString('es-AR');

const kindLabel: Record<string, string> = {
  hunt: 'Caza',
  collect: 'Recolección',
  delivery: 'Entrega',
  other: 'Otra',
};

const EdenGroup = () => {
  const [bracketId, setBracketId] = useState(edenBrackets[0]?.id ?? '');
  const bracket = useMemo(
    () => edenBrackets.find((entry) => entry.id === bracketId) ?? edenBrackets[0],
    [bracketId],
  );

  const missionCount = useMemo(
    () => edenBrackets.reduce((sum, entry) => sum + entry.missions.length, 0),
    [],
  );

  if (!bracket) return null;

  const zones = Array.from(
    new Set(bracket.missions.map((mission) => mission.zone).filter(Boolean)),
  ) as string[];

  return (
    <div className="info-content custom-quests">
      <h2>Grupo Eden</h2>
      <p className="custom-section-intro">
        Encargos del Paradise Group en la sede de Morocc ({edenHeadquarters.map}).
        Requieren la {edenHeadquarters.markItem}; te unís con{' '}
        {edenHeadquarters.joinNpc}. EXP de Base/Job según el tablón de tu rango.
      </p>

      <section className="custom-quest-block">
        <h3>Cómo funciona</h3>
        <ul>
          <li>
            <strong>Sede:</strong> {edenHeadquarters.name} en {edenHeadquarters.map}.
            Los tablones y oficiales están por rango de nivel.
          </li>
          <li>
            <strong>Marca:</strong> sin la {edenHeadquarters.markItem} no se leen los
            tablones.
          </li>
          <li>
            <strong>Tipos:</strong> caza, recolección y algunas entregas o búsquedas.
            En rangos bajos suele haber una misión a la vez; en rangos altos hay
            cooldown al entregar.
          </li>
        </ul>
        <p className="bounty-note">{edenHeadquarters.note}</p>
      </section>

      <section className="custom-quest-block">
        <h3>Misiones por rango</h3>
        <div className="bounty-selectors">
          <label className="bounty-select-label">
            Rango:
            <select
              className="bounty-select"
              value={bracket.id}
              onChange={(event) => setBracketId(event.target.value)}
            >
              {edenBrackets.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.label} ({entry.missions.length})
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="bounty-note">
          {bracket.board}
          {bracket.officer ? ` · Encargado: ${bracket.officer}` : ''} ·{' '}
          <Link
            className="custom-repeatable-map-link"
            to={mapDetailHref(bracket.map)}
          >
            {bracket.map} ({bracket.x}, {bracket.y})
          </Link>
        </p>

        {zones.length > 0 ? (
          zones.map((zone) => (
            <div className="bounty-board" key={zone}>
              <h4>{zone}</h4>
              <MissionTable
                missions={bracket.missions.filter((mission) => mission.zone === zone)}
              />
            </div>
          ))
        ) : (
          <MissionTable missions={bracket.missions} />
        )}

        {zones.length > 0 &&
          bracket.missions.some((mission) => !mission.zone) && (
            <div className="bounty-board">
              <h4>Otras</h4>
              <MissionTable
                missions={bracket.missions.filter((mission) => !mission.zone)}
              />
            </div>
          )}
      </section>

      <p className="bounty-note">
        Total: {missionCount} misiones Eden en {edenBrackets.length} rangos (11–140).
      </p>
    </div>
  );
};

function MissionTable({
  missions,
}: {
  missions: (typeof edenBrackets)[number]['missions'];
}) {
  return (
    <div className="custom-table-wrap">
      <table className="bounty-table custom-repeatable-table">
        <thead>
          <tr>
            <th>Misión</th>
            <th>Tipo</th>
            <th>Objetivo</th>
            <th>Base EXP</th>
            <th>Job EXP</th>
          </tr>
        </thead>
        <tbody>
          {missions.map((mission) => (
            <tr key={mission.questId}>
              <td>{mission.title}</td>
              <td>{kindLabel[mission.kind] ?? mission.kind}</td>
              <td>{mission.objective}</td>
              <td>{formatExp(mission.baseExp)}</td>
              <td>{mission.jobExp > 0 ? formatExp(mission.jobExp) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EdenGroup;
