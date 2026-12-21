import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiClient, type SocketTransformSummary } from '../../api/client';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

function itemLabel(item: SocketTransformSummary['from']): string {
  return item.name || item.nameAegis || (item.itemId != null ? `#${item.itemId}` : '?');
}

function ItemLink({ item }: { item: SocketTransformSummary['from'] }) {
  const label = itemLabel(item);
  if (item.itemId == null) return <span>{label}</span>;
  return <Link to={`/database?tab=items&id=${item.itemId}`}>{label}</Link>;
}

function slotLabel(slots: number | null | undefined): string {
  return `${slots ?? 0}`;
}

function groupTitle(row: SocketTransformSummary): string {
  if (row.from.type === 'Weapon') {
    return row.from.level != null ? `Arma nivel ${row.from.level}` : 'Arma sin nivel';
  }
  return row.from.equipLevelMin != null
    ? `Armadura, nivel de equipo ${row.from.equipLevelMin}`
    : 'Armadura sin nivel de equipo';
}

function groupRank(title: string): string {
  const weapon = title.startsWith('Arma');
  const level = Number(title.match(/nivel(?: de equipo)? (\d+)/)?.[1] ?? 99);
  return `${weapon ? '0' : '1'}-${String(level).padStart(3, '0')}-${title}`;
}

const SocketCatalog = () => {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [results, setResults] = useState<SocketTransformSummary[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    apiClient
      .searchSockets({ q: debounced || undefined, page: 1, limit: 300 })
      .then((response) => {
        if (cancelled) return;
        setResults(response.results);
        setTotal(response.total);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message || 'No se pudieron cargar los sockets');
        setResults([]);
        setTotal(0);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const groups = useMemo(() => {
    const map = new Map<string, SocketTransformSummary[]>();
    for (const row of results) {
      const title = groupTitle(row);
      const list = map.get(title) || [];
      list.push(row);
      map.set(title, list);
    }
    return [...map.entries()].sort((a, b) => groupRank(a[0]).localeCompare(groupRank(b[0])));
  }, [results]);

  return (
    <div className="info-content encyclopedia-catalog">
      <h2>Socket enchants</h2>
      <p className="custom-section-intro">
        Cada NPC atiende en dos ciudades. Seiyablem está en Prontera y Payon.
        Leablem está en Lighthalzen y Morocc. Veablem está en Payon y Lighthalzen
        y trabaja piezas extra, entre ellas Sunglasses, Orc Archer Bow, Ice
        Falchion y Fireblend. Si el intento falla, se puede pagar la misma
        tarifa para intentar salvar el equipo: la mitad de las veces se conserva.
      </p>

      <div className="encyclopedia-catalog-controls">
        <label className="encyclopedia-catalog-search">
          <span>Buscar</span>
          <input
            type="search"
            value={query}
            placeholder="Ítem, ID o NPC…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="encyclopedia-catalog-meta">
          {loading ? 'Cargando…' : `${total.toLocaleString('es')} piezas`}
        </p>
      </div>

      {error && <p className="encyclopedia-catalog-error">{error}</p>}

      {!error && !loading && results.length === 0 && (
        <p className="encyclopedia-catalog-empty">No hay sockets con ese filtro.</p>
      )}

      {groups.map(([title, rows]) => (
        <section key={title} className="socket-level-group">
          <h3>{title}</h3>
          <div className="custom-table-wrap">
            <table className="bounty-table encyclopedia-catalog-table">
              <thead>
                <tr>
                  <th>Base</th>
                  <th>Slots</th>
                  <th>Con ranura</th>
                  <th>Slots</th>
                  <th>NPC</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <ItemLink item={row.from} />
                    </td>
                    <td>{slotLabel(row.from.slots)}</td>
                    <td>
                      <ItemLink item={row.to} />
                    </td>
                    <td>{slotLabel(row.to.slots)}</td>
                    <td>{row.npcName || row.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};

export default SocketCatalog;
