import { Link } from 'react-router-dom';
import { mapDetailHref } from '../../api/databaseMappers';
import { repeatableQuests } from '../../data/repeatables';
import {
  formatLevelRange,
  formatQuestExp,
} from '../../utils/questLevelPercent';
import QuestLevelControls, { useQuestPlayerLevel } from './QuestLevelControls';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const CustomQuests = () => {
  const { level, setLevel, trackId, setTrackId, percentFor, formatPercent } =
    useQuestPlayerLevel();

  return (
    <div className="info-content custom-quests">
      <h2>Quests repetibles</h2>
      <p className="custom-section-intro">
        Contenido de progresión creado para OzRo. Cada NPC pide cazar 50 monstruos y
        entrega EXP al completar el encargo. El ciclo continúa en cadenas de 100 y 150
        kills con la misma recompensa por tramo.
      </p>
      <p className="custom-section-intro">
        La{' '}
        <Link to="/encyclopedia?tab=calc-progress&tool=leveling">
          calculadora de leveleo
        </Link>{' '}
        compara estas repetibles con bounty, Sociedad de Monstruos y Eden según
        tu nivel.
      </p>

      <section className="custom-quest-block">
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
                <th>NPC</th>
                <th>Monstruo</th>
                <th>Nivel</th>
                <th className="bounty-num">Base EXP</th>
                <th className="bounty-num">≈ % nivel</th>
                <th className="bounty-num">Job EXP</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {repeatableQuests.map((quest) => {
                const pct = percentFor(
                  quest.baseExp,
                  quest.minLevel,
                  quest.maxLevel,
                );
                return (
                  <tr key={`${quest.npc}-${quest.monster}`}>
                    <td>{quest.npc}</td>
                    <td>{quest.monster}</td>
                    <td>{formatLevelRange(quest.minLevel, quest.maxLevel)}</td>
                    <td className="bounty-num">{formatQuestExp(quest.baseExp)}</td>
                    <td className="bounty-num quest-pct">{formatPercent(pct)}</td>
                    <td className="bounty-num">{formatQuestExp(quest.jobExp)}</td>
                    <td className="custom-repeatable-map-cell">
                      <Link
                        className="custom-repeatable-map-link"
                        to={mapDetailHref(quest.map, null, quest.npcId)}
                      >
                        Ver en el mapa
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="bounty-note">
          Total: {repeatableQuests.length} quests repetibles activas en el servidor.
          Los niveles indicados son el rango efectivo del script.
        </p>
      </section>
    </div>
  );
};

export default CustomQuests;
