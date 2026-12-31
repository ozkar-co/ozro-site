import { Link } from 'react-router-dom';
import { mapDetailHref } from '../../api/databaseMappers';
import {
  junoExaminers,
  junoSocietyHubs,
} from '../../data/junoMonsterSociety';
import {
  formatLevelRange,
  formatQuestExp,
} from '../../utils/questLevelPercent';
import QuestLevelControls, { useQuestPlayerLevel } from './QuestLevelControls';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const JunoMonsterSociety = () => {
  const { level, setLevel, trackId, setTrackId, percentFor, formatPercent } =
    useQuestPlayerLevel();

  return (
    <div className="info-content custom-quests">
      <h2>Sociedad de Monstruos de Juno</h2>
      <p className="custom-section-intro">
        Organización de Schwartzvald que vigila cambios en la fauna. Desde la sede en
        Juno envían Examinadores de Mapas a campos y mazmorras; a cambio de sodas bien
        frías, encargan subyugaciones diarias.
      </p>
      <p className="custom-section-intro">
        La{' '}
        <Link to="/encyclopedia?tab=calc-progress&tool=leveling">
          calculadora de leveleo
        </Link>{' '}
        ordena los examinadores disponibles a tu nivel junto con el resto de
        misiones de caza.
      </p>

      <section className="custom-quest-block">
        <h3>Cómo funciona</h3>
        <ul>
          <li>
            <strong>Sede:</strong> {junoSocietyHubs.headquarters.name} en Juno (
            {junoSocietyHubs.headquarters.x}, {junoSocietyHubs.headquarters.y}). Viaje
            a un examinador por 1 Blue Gemstone + 10.000 zeny, según tu nivel.
          </li>
          <li>
            <strong>Ciudades:</strong> los asistentes cuentan de la Sociedad y, por
            1 soda, te dejan junto a Avery en Juno (
            {junoSocietyHubs.cityAssistants.map((a) => a.city).join(', ')}).
          </li>
          <li>
            <strong>Soda:</strong> {junoSocietyHubs.soda.itemName}. Hace falta{' '}
            {junoSocietyHubs.soda.startCost} para aceptar la misión; con{' '}
            {junoSocietyHubs.soda.cooldownSkipCost} puedes volver a hablar con el
            examinador si ya cerró por hoy. Las expendedoras están en{' '}
            {junoSocietyHubs.soda.machines.join(', ')}. Fichas en{' '}
            <Link to="/encyclopedia?tab=npcs&npc=soda-vending">
              NPCs personalizados
            </Link>
            .
          </li>
          <li>
            <strong>Expendedora:</strong>{' '}
            {junoSocietyHubs.soda.drinks
              .map((drink) => `${drink.name} ${formatQuestExp(drink.price)}z`)
              .join(' · ')}
            .
          </li>
          <li>
            <strong>Misión:</strong> cazar {junoExaminers[0]?.killCount ?? 80}{' '}
            monstruos del mapa (o de la lista indicada). Recompensa en Base/Job EXP.
            Una vez al día; el examinador puede devolverte gratis a Juno.
          </li>
        </ul>
        <p className="bounty-note">
          Rangos de viaje desde Avery:{' '}
          {junoSocietyHubs.travelBrackets.map((b) => b.label).join(' · ')}.
        </p>
      </section>

      <section className="custom-quest-block">
        <h3>Examinadores de Mapas</h3>
        <QuestLevelControls
          level={level}
          onLevelChange={setLevel}
          trackId={trackId}
          onTrackChange={setTrackId}
        />

        <div className="custom-table-wrap">
          <table className="bounty-table custom-repeatable-table quest-reward-table">
            <thead>
              <tr>
                <th>Examinador</th>
                <th>Zona</th>
                <th>Nivel</th>
                <th>Objetivos</th>
                <th className="bounty-num">Base EXP</th>
                <th className="bounty-num">≈ % nivel</th>
                <th className="bounty-num">Job EXP</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {junoExaminers.map((row) => {
                const pct = percentFor(row.baseExp, row.minLevel, null);
                return (
                  <tr key={`${row.examiner}-${row.map}`}>
                    <td>{row.examiner}</td>
                    <td>
                      {row.zone}
                      <br />
                      <span className="custom-repeatable-map-link">
                        {row.map} ({row.x}, {row.y})
                      </span>
                    </td>
                    <td>{formatLevelRange(row.minLevel, null)}</td>
                    <td>
                      {row.mobs.length > 0
                        ? `${row.killCount} · ${row.mobs.join(', ')}`
                        : `${row.killCount} · cualquier monstruo del mapa`}
                    </td>
                    <td className="bounty-num">{formatQuestExp(row.baseExp)}</td>
                    <td className="bounty-num quest-pct">{formatPercent(pct)}</td>
                    <td className="bounty-num">{formatQuestExp(row.jobExp)}</td>
                    <td className="custom-repeatable-map-cell">
                      <Link
                        className="custom-repeatable-map-link"
                        to={mapDetailHref(row.map)}
                      >
                        Ver mapa
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="bounty-note">
          Total: {junoExaminers.length} examinadores activos. Los kills son por mapa;
          si hay lista de monstruos, solo cuentan esos. El mínimo indicado es el nivel
          del examinador; no hay tope superior en el script.
        </p>
      </section>
    </div>
  );
};

export default JunoMonsterSociety;
