import { useState } from 'react';
import { Link } from 'react-router-dom';
import { bountyBoards, bountyCashPoints, type BountyBoard } from '../data/bounties';
import {
  formatLevelRange,
  formatQuestExp,
} from '../utils/questLevelPercent';
import QuestLevelControls, {
  useQuestPlayerLevel,
} from './encyclopedia/QuestLevelControls';
import '../styles/Information.css';

const BountyBoards = ({ embedded = false }: { embedded?: boolean }) => {
  const [city, setCity] = useState<string>(bountyBoards[0]?.city ?? '');
  const { level, setLevel, trackId, setTrackId, percentFor, formatPercent } =
    useQuestPlayerLevel();

  const selectedCity = bountyBoards.find((entry) => entry.city === city);
  const cashPoints = bountyCashPoints(level);

  const renderBoard = (board: BountyBoard, heading: string, key: string) => (
    <div className="bounty-board" key={key}>
      <h3>{heading}</h3>
      <div className="custom-table-wrap">
        <table className="bounty-table custom-repeatable-table quest-reward-table">
          <thead>
            <tr>
              <th>Monstruo</th>
              <th>Nivel</th>
              <th className="bounty-num">Base EXP</th>
              <th className="bounty-num">≈ % nivel</th>
              <th className="bounty-num">Job EXP</th>
              <th className="bounty-num">Cash</th>
            </tr>
          </thead>
          <tbody>
            {board.monsters.map((monster) => {
              const pct = percentFor(
                monster.baseExp,
                board.minLevel,
                board.maxLevel,
              );
              return (
                <tr key={monster.questId}>
                  <td>{monster.name}</td>
                  <td>{formatLevelRange(board.minLevel, board.maxLevel)}</td>
                  <td className="bounty-num">{formatQuestExp(monster.baseExp)}</td>
                  <td className="bounty-num quest-pct">{formatPercent(pct)}</td>
                  <td className="bounty-num">{formatQuestExp(monster.jobExp)}</td>
                  <td className="bounty-num">{cashPoints}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className={embedded ? 'bounty-boards' : 'info-content'}>
      {embedded ? <h3>Bounty Boards</h3> : <h2>Bounty Boards</h2>}
      <div className="content-section">
        <p>
          Tablones de caza por ciudad. Elige tu nivel para ver qué porcentaje
          aproximado de la barra de Base EXP da cada bounty. Cada misión
          completada paga Base EXP, Job EXP, 37.500 zeny y de 1 a 10 cash
          points según tu nivel.
        </p>
        <p>
          Para elegir entre ciudades, la{' '}
          <Link to="/encyclopedia?tab=calc-progress&tool=leveling">
            calculadora de leveleo
          </Link>{' '}
          marca las bounty que más porcentaje dan a tu nivel.
        </p>

        <QuestLevelControls
          level={level}
          onLevelChange={setLevel}
          trackId={trackId}
          onTrackChange={setTrackId}
        >
          <label className="bounty-select-label">
            Ciudad:
            <select
              className="bounty-select"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              {bountyBoards.map((entry) => (
                <option key={entry.city} value={entry.city}>
                  {entry.city}
                </option>
              ))}
            </select>
          </label>
        </QuestLevelControls>

        {selectedCity?.boards.map((board, index) =>
          renderBoard(
            board,
            formatLevelRange(board.minLevel, board.maxLevel),
            `${selectedCity.city}-${index}`,
          ),
        )}

        <p className="bounty-note">
          Total: {bountyBoards.length} ciudades. Los rangos con “+” no tienen
          tope superior.
        </p>
      </div>
    </div>
  );
};

export default BountyBoards;
