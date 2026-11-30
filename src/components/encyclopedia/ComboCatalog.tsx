import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  apiClient,
  type ComboSetSummary
} from '../../api/client';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

type ComboKind = 'card' | 'equipment';

const COPY: Record<ComboKind, { title: string; intro: string; empty: string }> = {
  card: {
    title: 'Combos de cartas',
    intro:
      'Bonos activos al equipar varias cartas juntas. Cada fila es una combinación válida del mismo efecto.',
    empty: 'No hay combos de cartas con ese filtro.'
  },
  equipment: {
    title: 'Sets de equipos',
    intro:
      'Bonos de set al usar piezas de equipo (o equipo + carta) juntas. Incluye sets mixtos.',
    empty: 'No hay sets de equipo con ese filtro.'
  }
};

function memberLabel(member: ComboSetSummary['members'][number]): string {
  return member.name || member.nameAegis || (member.itemId != null ? `#${member.itemId}` : '?');
}

function ComboCatalog({ kind }: { kind: ComboKind }) {
  const copy = COPY[kind];
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [results, setResults] = useState<ComboSetSummary[]>([]);
  const [selected, setSelected] = useState<ComboSetSummary | null>(null);
  const limit = 20;

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    setPage(1);
  }, [debounced, kind]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    apiClient
      .searchCombos({ kind, q: debounced || undefined, page, limit })
      .then((response) => {
        if (cancelled) return;
        setResults(response.results);
        setTotal(response.total);
        setSelected((prev) => {
          if (!prev) return response.results[0] || null;
          return response.results.find((row) => row.setId === prev.setId) || response.results[0] || null;
        });
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message || 'No se pudieron cargar los combos');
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
  }, [kind, debounced, page]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="info-content encyclopedia-catalog">
      <h2>{copy.title}</h2>
      <p className="custom-section-intro">{copy.intro}</p>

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
          {loading ? 'Cargando…' : `${total.toLocaleString('es')} sets`}
        </p>
      </div>

      {error && <p className="encyclopedia-catalog-error">{error}</p>}

      {!error && !loading && results.length === 0 && (
        <p className="encyclopedia-catalog-empty">{copy.empty}</p>
      )}

      {results.length > 0 && (
        <div className="encyclopedia-catalog-layout">
          <div className="custom-table-wrap">
            <table className="bounty-table encyclopedia-catalog-table">
              <thead>
                <tr>
                  <th>Miembros</th>
                  <th>Efecto</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => {
                  const active = selected?.setId === row.setId;
                  return (
                    <tr
                      key={row.setId}
                      className={active ? 'is-active' : undefined}
                      onClick={() => setSelected(row)}
                    >
                      <td>
                        {row.members.map((member, index) => (
                          <span key={`${row.setId}-${member.itemId}-${index}`}>
                            {index > 0 && ' + '}
                            {member.itemId != null ? (
                              <Link to={`/database?tab=items&q=${member.itemId}`}>
                                {memberLabel(member)}
                              </Link>
                            ) : (
                              memberLabel(member)
                            )}
                          </span>
                        ))}
                      </td>
                      <td className="encyclopedia-script-cell">
                        {row.scriptBody || '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {selected && (
            <aside className="encyclopedia-catalog-detail">
              <h3>Detalle</h3>
              <p className="encyclopedia-catalog-muted">
                Grupo {selected.groupId.slice(0, 8)}… · set {selected.setId.slice(0, 8)}…
              </p>
              <h4>Miembros</h4>
              <ul>
                {selected.members.map((member, index) => (
                  <li key={`${selected.setId}-d-${member.itemId}-${index}`}>
                    {member.itemId != null ? (
                      <Link to={`/database?tab=items&q=${member.itemId}`}>
                        {memberLabel(member)}
                      </Link>
                    ) : (
                      memberLabel(member)
                    )}
                    {member.type && <span className="encyclopedia-catalog-muted"> · {member.type}</span>}
                  </li>
                ))}
              </ul>
              <h4>Script</h4>
              <pre className="encyclopedia-script-block">{selected.scriptBody || '—'}</pre>
              {selected.parseStatus && (
                <p className="encyclopedia-catalog-muted">Parse: {selected.parseStatus}</p>
              )}
            </aside>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <div className="encyclopedia-catalog-pagination">
          <button type="button" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
            Anterior
          </button>
          <span>
            Página {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages || loading}
            onClick={() => setPage((p) => p + 1)}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

export function CardCombos() {
  return <ComboCatalog kind="card" />;
}

export function EquipmentSets() {
  return <ComboCatalog kind="equipment" />;
}

export default ComboCatalog;
