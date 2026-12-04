import { useEffect, useState } from 'react';
import {
  searchItems,
  simulateMarket,
  type ItemSearchResult,
  type MarketSimulation
} from '../../api/market';
import '../../styles/MarketSimulator.css';

function formatZeny(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return `${Math.round(value).toLocaleString('es')} z`;
}

function ItemSearch({
  label,
  placeholder,
  onSelect
}: {
  label: string;
  placeholder: string;
  onSelect: (item: ItemSearchResult) => void;
}) {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<ItemSearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (term.trim().length < 2) {
      setResults([]);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      setLoading(true);
      searchItems({ q: term.trim(), limit: 8 })
        .then((data) => {
          if (!cancelled) setResults(data.results);
        })
        .catch(() => {
          if (!cancelled) setResults([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [term]);

  return (
    <div className="market-sim-search">
      <label>
        <span>{label}</span>
        <input
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder={placeholder}
        />
      </label>
      {loading && <div className="market-sim-hint">Buscando...</div>}
      {results.length > 0 && (
        <div className="market-sim-results">
          {results.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => {
                onSelect(item);
                setTerm('');
                setResults([]);
              }}
            >
              <strong>{item.name}</strong>
              <span>
                #{item.id} · {item.type}
                {item.slots ? ` · ${item.slots} slots` : ''}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const MarketSimulator = () => {
  const [item, setItem] = useState<ItemSearchResult | null>(null);
  const [simulation, setSimulation] = useState<MarketSimulation | null>(null);
  const [loading, setLoading] = useState(false);
  const [randomizing, setRandomizing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickRandomItem = async () => {
    setRandomizing(true);
    setError(null);
    try {
      const firstPage = await searchItems({ limit: 1, page: 1 });
      if (firstPage.total <= 0) {
        throw new Error('No hay items disponibles para elegir.');
      }
      const randomPage = Math.floor(Math.random() * firstPage.total) + 1;
      const randomResult = await searchItems({ limit: 1, page: randomPage });
      const randomItem = randomResult.results[0];
      if (!randomItem) {
        throw new Error('No se pudo seleccionar un item aleatorio.');
      }
      setItem(randomItem);
    } catch (pickError: unknown) {
      setError(pickError instanceof Error ? pickError.message : 'No se pudo elegir un item aleatorio.');
    } finally {
      setRandomizing(false);
    }
  };

  useEffect(() => {
    if (!item) {
      setSimulation(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setSimulation(null);

    simulateMarket(item.id)
      .then((result) => {
        if (!cancelled) setSimulation(result);
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'No se pudo tasar');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [item]);

  return (
    <section className="market-sim">
      <div className="market-sim-intro">
        <h2>Simulador de mercado</h2>
        <p>
          Vista previa del futuro NPC tasador: precio medio de compra y tiempo
          esperado de venta para unos 2.500 objetos con ruta de adquisición
          fiable. Es una simulación de referencia, no una oferta.
        </p>
      </div>

      <div className="market-sim-grid">
        <div className="market-sim-controls">
          <ItemSearch
            label="Buscar objeto"
            placeholder="Nombre o ID"
            onSelect={(selected) => setItem(selected)}
          />
          <button
            type="button"
            className="market-sim-run"
            onClick={pickRandomItem}
            disabled={randomizing || loading}
          >
            {randomizing ? 'Eligiendo item…' : 'Item aleatorio'}
          </button>

          {item && (
            <div className="market-sim-selected">
              <strong>{item.name}</strong>
              <span>
                #{item.id} · {item.type}
                {item.slots ? ` · ${item.slots} slots` : ''}
              </span>
              <button type="button" onClick={() => setItem(null)}>
                Cambiar
              </button>
            </div>
          )}

          {error && <div className="market-sim-error">{error}</div>}
        </div>

        <div className="market-sim-output">
          {!item && !loading && (
            <div className="market-sim-empty">
              Elige un objeto para ver la tasación media y el tiempo de venta
              esperado.
            </div>
          )}

          {loading && <div className="market-sim-empty">Calculando…</div>}

          {simulation && !loading && (
            <>
              {simulation.tasable && simulation.appraisal && simulation.sellTime ? (
                <div className="market-sim-prices market-sim-prices-two">
                  <div className="highlight">
                    <span>Tasación media</span>
                    <strong>{formatZeny(simulation.appraisal.zeny)}</strong>
                    <small>precio de compra estimado</small>
                  </div>
                  <div>
                    <span>Tiempo de venta</span>
                    <strong>{simulation.sellTime.label}</strong>
                    <small>{simulation.sellTime.bucketLabel}</small>
                  </div>
                </div>
              ) : (
                <div className="market-sim-warning">
                  {simulation.reason || 'Este objeto no se puede tasar.'}
                </div>
              )}

              {simulation.explain && (
                <div className="market-sim-section">
                  <h3>Cómo se calcula</h3>
                  <p className="market-sim-hint">{simulation.explain.summary}</p>
                  {simulation.tasable && simulation.explain.price && (
                    <p className="market-sim-hint">{simulation.explain.price}</p>
                  )}
                  {simulation.tasable && simulation.explain.sellTime && (
                    <p className="market-sim-hint">{simulation.explain.sellTime}</p>
                  )}
                </div>
              )}

              {simulation.tasable && simulation.inputs && (
                <div className="market-sim-breakdown">
                  <p>
                    H ≈{' '}
                    {simulation.inputs.pricingHours != null
                      ? simulation.inputs.pricingHours.toFixed(3)
                      : '—'}{' '}
                    h
                    {simulation.inputs.pricingRouteKind
                      ? ` (${simulation.inputs.pricingRouteKind})`
                      : ''}
                    {' · '}S ≈{' '}
                    {simulation.inputs.scarcityFactor != null
                      ? simulation.inputs.scarcityFactor.toFixed(2)
                      : '—'}
                    {simulation.inputs.specialtyTier
                      ? ` · ${simulation.inputs.specialtyTier}`
                      : ''}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default MarketSimulator;
