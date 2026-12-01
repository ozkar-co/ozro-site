import { useEffect, useState } from 'react';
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

const SocketCatalog = () => {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [results, setResults] = useState<SocketTransformSummary[]>([]);
  const [selected, setSelected] = useState<SocketTransformSummary | null>(null);
  const limit = 25;

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    setPage(1);
  }, [debounced]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    apiClient
      .searchSockets({ q: debounced || undefined, page, limit })
      .then((response) => {
        if (cancelled) return;
        setResults(response.results);
        setTotal(response.total);
        setSelected((prev) => {
          if (prev && response.results.some((row) => row.id === prev.id)) {
            return response.results.find((row) => row.id === prev.id) || null;
          }
          return response.results[0] || null;
        });
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message || 'No se pudieron cargar los sockets');
        setResults([]);
        setTotal(0);
        setSelected(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debounced, page]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="info-content encyclopedia-catalog">
      <h2>Socket enchants</h2>
      <p className="custom-section-intro">
        Transformaciones A → A+ detectadas en scripts de socketing (ítem sin
        socket → versión con socket). No incluye zeny, materiales ni diálogo del
        NPC.
      </p>

      <div className="encyclopedia-catalog-controls">
        <label className="encyclopedia-catalog-search">
          <span>Buscar</span>
          <input
            type="search"
            value={query}
            placeholder="Nombre o ID de ítem…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="encyclopedia-catalog-meta">
          {loading ? 'Cargando…' : `${total.toLocaleString('es')} transforms`}
        </p>
      </div>

      {error && <p className="encyclopedia-catalog-error">{error}</p>}

      {!error && !loading && results.length === 0 && (
        <p className="encyclopedia-catalog-empty">No hay transforms de socket con ese filtro.</p>
      )}

      {results.length > 0 && (
        <div className="encyclopedia-catalog-layout">
          <div className="custom-table-wrap">
            <table className="bounty-table encyclopedia-catalog-table">
              <thead>
                <tr>
                  <th>Desde</th>
                  <th>Hacia</th>
                  <th>Script</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => (
                  <tr
                    key={row.id}
                    className={selected?.id === row.id ? 'is-active' : undefined}
                    onClick={() => setSelected(row)}
                  >
                    <td>
                      <ItemLink item={row.from} />
                    </td>
                    <td>
                      <ItemLink item={row.to} />
                    </td>
                    <td>
                      <span>{row.label}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="encyclopedia-catalog-detail">
            {selected && (
              <>
                <h3>{itemLabel(selected.from)} → {itemLabel(selected.to)}</h3>
                <p className="encyclopedia-catalog-muted">{selected.scriptPath}</p>
                <h4>Detalle</h4>
                <ul>
                  <li>
                    Desde:{' '}
                    <ItemLink item={selected.from} />
                    {selected.from.type ? (
                      <span className="encyclopedia-catalog-muted"> · {selected.from.type}</span>
                    ) : null}
                  </li>
                  <li>
                    Hacia:{' '}
                    <ItemLink item={selected.to} />
                    {selected.to.type ? (
                      <span className="encyclopedia-catalog-muted"> · {selected.to.type}</span>
                    ) : null}
                  </li>
                  {selected.funcName && <li>Función: {selected.funcName}</li>}
                  {selected.transformKind && <li>Tipo: {selected.transformKind}</li>}
                </ul>
              </>
            )}
          </aside>
        </div>
      )}

      {totalPages > 1 && (
        <div className="encyclopedia-catalog-pagination">
          <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Anterior
          </button>
          <span>
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
};

export default SocketCatalog;
