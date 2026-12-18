import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  crimsonWeapons,
  crimsonWeaponTypes,
  type CrimsonWeapon,
} from '../../data/crimsonWeapons';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

/** rAthena drop rates are out of 10_000. */
function formatDropRate(rate: number): string {
  const pct = rate / 100;
  return `${pct.toLocaleString('es-AR', {
    maximumFractionDigits: pct % 1 === 0 ? 0 : 2,
  })}%`;
}

const CrimsonWeapons = () => {
  const [subtype, setSubtype] = useState(crimsonWeaponTypes[0]?.subtype ?? '');

  const weapons = useMemo(
    () => crimsonWeapons.filter((weapon) => weapon.subtype === subtype),
    [subtype],
  );

  const selectedType = crimsonWeaponTypes.find((entry) => entry.subtype === subtype);
  const totalMobs = useMemo(() => {
    const ids = new Set<number>();
    crimsonWeapons.forEach((weapon) => {
      weapon.drops.forEach((drop) => ids.add(drop.mobId));
    });
    return ids.size;
  }, []);

  return (
    <div className="info-content custom-quests">
      <h2>Armas Crimson</h2>
      <p className="custom-section-intro">
        Armas Scarlet/Crimson de nivel 70 (weapon level 3, 2 slots). Al dropear
        reciben opciones aleatorias del grupo 5. Acá están los monstruos que las
        sueltan, agrupados por tipo de arma.
      </p>

      <section className="custom-quest-block">
        <div className="bounty-selectors">
          <label className="bounty-select-label">
            Tipo:
            <select
              className="bounty-select"
              value={subtype}
              onChange={(event) => setSubtype(event.target.value)}
            >
              {crimsonWeaponTypes.map((entry) => {
                const count = crimsonWeapons
                  .filter((weapon) => weapon.subtype === entry.subtype)
                  .reduce((sum, weapon) => sum + weapon.drops.length, 0);
                return (
                  <option key={entry.subtype} value={entry.subtype}>
                    {entry.typeLabel} ({count})
                  </option>
                );
              })}
            </select>
          </label>
        </div>

        {weapons.map((weapon) => (
          <WeaponBlock key={weapon.itemId} weapon={weapon} />
        ))}

        {weapons.length === 0 && (
          <p className="bounty-note">No hay armas Crimson de este tipo.</p>
        )}

        <p className="bounty-note">
          {selectedType ? `${selectedType.typeLabel}: ` : ''}
          {weapons.reduce((sum, weapon) => sum + weapon.drops.length, 0)} entradas
          de drop en este tipo. Total del set: {crimsonWeapons.length} armas,{' '}
          {totalMobs} monstruos distintos.
        </p>
      </section>
    </div>
  );
};

function WeaponBlock({ weapon }: { weapon: CrimsonWeapon }) {
  return (
    <div className="bounty-board">
      <h3>
        <Link
          className="custom-repeatable-map-link"
          to={`/database?tab=items&id=${weapon.itemId}`}
        >
          {weapon.name}
        </Link>
        <span className="encyclopedia-catalog-muted">
          {' '}
          · {weapon.typeLabel} · #{weapon.itemId}
        </span>
      </h3>
      <div className="custom-table-wrap">
        <table className="bounty-table custom-repeatable-table quest-reward-table">
          <thead>
            <tr>
              <th>Monstruo</th>
              <th className="bounty-num">Nivel</th>
              <th className="bounty-num">Drop</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {weapon.drops.map((drop) => (
              <tr key={`${weapon.itemId}-${drop.mobId}`}>
                <td>{drop.name}</td>
                <td className="bounty-num">
                  {drop.level != null ? drop.level : '—'}
                </td>
                <td className="bounty-num quest-pct">{formatDropRate(drop.rate)}</td>
                <td className="custom-repeatable-map-cell">
                  <Link
                    className="custom-repeatable-map-link"
                    to={`/database?tab=mobs&q=${drop.mobId}&run=1`}
                  >
                    Ver ficha
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CrimsonWeapons;
