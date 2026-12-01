import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  apiClient,
  type EnchantItemRef,
  type EnchantSourceDetail,
  type EnchantSourceSummary
} from '../../api/client';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

function itemLabel(item: EnchantItemRef): string {
  return item.name || item.nameAegis || (item.itemId != null ? `#${item.itemId}` : '?');
}

function ItemList({ title, items }: { title: string; items: EnchantItemRef[] }) {
  if (!items.length) {
    return (
      <>
        <h4>{title}</h4>
        <p className="encyclopedia-catalog-muted">Sin evidencia en el extract.</p>
      </>
    );
  }
  return (
    <>
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={`${item.role || 'item'}-${item.itemId}`}>
            {item.itemId != null ? (
              <Link to={`/database?tab=items&id=${item.itemId}`}>{itemLabel(item)}</Link>
            ) : (
              itemLabel(item)
            )}
            {item.type ? <span className="encyclopedia-catalog-muted"> · {item.type}</span> : null}
          </li>
        ))}
      </ul>
    </>
  );
}

const EnchantCatalog = () => {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [results, setResults] = useState<EnchantSourceSummary[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<EnchantSourceDetail | null>(null);
  const limit = 20;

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
      .searchEnchants({ q: debounced || undefined, page, limit })
      .then((response) => {
        if (cancelled) return;
        setResults(response.results);
        setTotal(response.total);
        setSelectedId((prev) => {
          if (prev && response.results.some((row) => row.id === prev)) return prev;
          return response.results[0]?.id || null;
        });
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message || 'No se pudieron cargar los enchants');
        setResults([]);
        setTotal(0);
        setSelectedId(null);
        setDetail(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debounced, page]);

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    let cancelled = false;
    setDetailLoading(true);
    apiClient
      .getEnchant(selectedId)
      .then((data) => {
        if (!cancelled) setDetail(data);
      })
      .catch(() => {
        if (!cancelled) setDetail(null);
      })
      .finally(() => {
        if (!cancelled) setDetailLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="info-content encyclopedia-catalog">
      <h2>Enchants</h2>
      <p className="custom-section-intro">
        Catálogo de scripts NPC con evidencia de piedras de enchant y equipos
        objetivo. No es un simulador de tasas ni de menús de slots — solo el
        inventario extractable.
      </p>

      <div className="encyclopedia-catalog-controls">
        <label className="encyclopedia-catalog-search">
          <span>Buscar</span>
          <input
            type="search"
            value={query}
            placeholder="Script, piedra u objetivo…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="encyclopedia-catalog-meta">
          {loading ? 'Cargando…' : `${total.toLocaleString('es')} fuentes`}
        </p>
      </div>

      {error && <p className="encyclopedia-catalog-error">{error}</p>}

      {!error && !loading && results.length === 0 && (
        <p className="encyclopedia-catalog-empty">No hay fuentes de enchant con ese filtro.</p>
      )}

      {results.length > 0 && (
        <div className="encyclopedia-catalog-layout">
          <div className="custom-table-wrap">
            <table className="bounty-table encyclopedia-catalog-table">
              <thead>
                <tr>
                  <th>Script</th>
                  <th>Piedras</th>
                  <th>Objetivos</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => (
                  <tr
                    key={row.id}
                    className={selectedId === row.id ? 'is-active' : undefined}
                    onClick={() => setSelectedId(row.id)}
                  >
                    <td>
                      <strong>{row.label}</strong>
                      <div className="encyclopedia-catalog-muted">{row.scriptPath}</div>
                    </td>
                    <td>{row.stoneCount}</td>
                    <td>{row.targetCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="encyclopedia-catalog-detail">
            {detailLoading && <p className="encyclopedia-catalog-muted">Cargando detalle…</p>}
            {!detailLoading && detail && (
              <>
                <h3>{detail.label}</h3>
                <p className="encyclopedia-catalog-muted">{detail.scriptPath}</p>
                <p>{detail.note}</p>
                <ItemList title={`Piedras (${detail.stones.length})`} items={detail.stones} />
                <ItemList title={`Objetivos (${detail.targets.length})`} items={detail.targets} />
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

export default EnchantCatalog;
