import { Link } from 'react-router-dom';
import {
  formatQuestExp,
  formatQuestPercent,
} from '../../utils/questLevelPercent';
import { recommendHuntMissions } from '../../utils/levelingRecommendations';
import QuestLevelControls, { useQuestPlayerLevel } from './QuestLevelControls';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

const LevelingCalculator = () => {
  const { level, setLevel, trackId, setTrackId, track } = useQuestPlayerLevel();
  const groups = recommendHuntMissions(level, track);
  const atTrackCap = level >= track.maxLevel;

  return (
    <div className="leveling-calc">
      <QuestLevelControls
        level={level}
        onLevelChange={setLevel}
        trackId={trackId}
        onTrackChange={setTrackId}
      />

      {atTrackCap ? (
        <p className="bounty-note">
          En el nivel máximo de esta clase no hay barra siguiente, así que no se
          puede calcular el porcentaje.
        </p>
      ) : (
        groups.map((group) => (
          <section className="bounty-board leveling-calc-group" key={group.type}>
            <div className="leveling-calc-group-head">
              <h3>{group.label}</h3>
              <Link className="custom-repeatable-map-link" to={group.catalogHref}>
                {group.catalogLabel}
              </Link>
            </div>
            {group.available === 0 ? (
              <p className="bounty-note">
                Ninguna misión de este tipo está disponible en el nivel {level}.
              </p>
            ) : (
              <>
                <p className="bounty-note leveling-calc-available">
                  {group.available === 1
                    ? '1 misión disponible'
                    : `${group.available} misiones disponibles`}
                  {group.available > group.picks.length
                    ? ` · se muestran las ${group.picks.length} de mayor %`
                    : ''}
                  .
                </p>
                <div className="custom-table-wrap">
                  <table className="bounty-table custom-repeatable-table quest-reward-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Misión</th>
                        <th>Dónde</th>
                        <th>Nivel</th>
                        <th className="bounty-num">Base EXP</th>
                        <th className="bounty-num">≈ % nivel</th>
                        <th className="bounty-num">Job EXP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.picks.map((pick, index) => (
                        <tr key={pick.id}>
                          <td>{index + 1}</td>
                          <td>
                            {pick.title}
                            <br />
                            <span className="leveling-calc-detail">{pick.detail}</span>
                          </td>
                          <td>
                            {pick.mapHref ? (
                              <Link
                                className="custom-repeatable-map-link"
                                to={pick.mapHref}
                              >
                                {pick.place}
                              </Link>
                            ) : (
                              pick.place
                            )}
                          </td>
                          <td>{pick.rangeLabel}</td>
                          <td className="bounty-num">{formatQuestExp(pick.baseExp)}</td>
                          <td className="bounty-num quest-pct">
                            {formatQuestPercent(pick.percent)}
                          </td>
                          <td className="bounty-num">
                            {pick.jobExp > 0 ? formatQuestExp(pick.jobExp) : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {group.tiedWithLast > 0 ? (
                  <p className="bounty-note">
                    Hay {group.tiedWithLast}{' '}
                    {group.tiedWithLast === 1 ? 'misión más' : 'misiones más'} con
                    el mismo % que la última de esta lista.
                  </p>
                ) : null}
              </>
            )}
          </section>
        ))
      )}

      <p className="bounty-note">
        La lista cubre bounty, repetibles, Sociedad de Monstruos y Eden, con los
        valores publicados en Enciclopedia. Los contratos de Liora se arman en
        el momento según el monstruo que salga.
      </p>
    </div>
  );
};

export default LevelingCalculator;
