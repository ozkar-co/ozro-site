import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  apiClient,
  type RecipeDetail,
  type RecipeSummary
} from '../../api/client';
import {
  cookingSuccessRange,
  forgeSuccessPercent,
  formatSuccessPercent,
  pharmacySuccessRange,
  type AnvilKind
} from './recipeFormulas';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

type RecipeTab = 'cooking' | 'alchemy' | 'forging';

const TAB_CONFIG: Record<
  RecipeTab,
  { title: string; intro: string; families: string[]; familyLabels: Record<string, string> }
> = {
  cooking: {
    title: 'Calculadora de cocina',
    intro:
      'Recetas de cocina del produce_db. El éxito variable depende del set de cocina, stats y mastery.',
    families: ['cooking', 'cooking_extended', 'mix_cooking'],
    familyLabels: {
      cooking: 'Cocina',
      cooking_extended: 'Cocina extendida',
      mix_cooking: 'Mix cooking'
    }
  },
  alchemy: {
    title: 'Calculadora de alquimia',
    intro: 'Pociones y preparados de AM_PHARMACY. El % variable usa la fórmula de pharmacy.',
    families: ['potions'],
    familyLabels: { potions: 'Pociones' }
  },
  forging: {
    title: 'Calculadora de forja',
    intro: 'Armas forjables (Blacksmith). El éxito se calcula con job, DEX/LUK, skills y yunque.',
    families: ['weapon'],
    familyLabels: { weapon: 'Armas' }
  }
};

function successLabel(recipe: RecipeSummary): string {
  if (recipe.successStatus === 'variable') return 'Variable';
  if (recipe.successChancePercent != null) {
    return formatSuccessPercent(recipe.successChancePercent);
  }
  return recipe.successStatus || '—';
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label className="encyclopedia-formula-field">
      <span>{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
      />
    </label>
  );
}

function VariableSuccessPanel({
  tab,
  recipe
}: {
  tab: RecipeTab;
  recipe: RecipeDetail | RecipeSummary;
}) {
  const [jobLevel, setJobLevel] = useState(50);
  const [baseLevel, setBaseLevel] = useState(99);
  const [dex, setDex] = useState(50);
  const [luk, setLuk] = useState(30);
  const [intStat, setIntStat] = useState(50);
  const [forgeSkillLv, setForgeSkillLv] = useState(recipe.requireSkillLv || 1);
  const [weaponResearchLv, setWeaponResearchLv] = useState(5);
  const [orideconSkillLv, setOrideconSkillLv] = useState(1);
  const [starCrumbs, setStarCrumbs] = useState(0);
  const [elementalStone, setElementalStone] = useState(false);
  const [anvil, setAnvil] = useState<AnvilKind>('anvil');
  const [isThirdClass, setIsThirdClass] = useState(false);
  const [isBaby, setIsBaby] = useState(false);
  const [learningPotionLv, setLearningPotionLv] = useState(10);
  const [pharmacyLv, setPharmacyLv] = useState(10);
  const [instructLv, setInstructLv] = useState(0);
  const [cookingSetLevel, setCookingSetLevel] = useState(14);
  const [cookMastery, setCookMastery] = useState(0);

  const materialKinds = recipe.materials?.length
    ?? recipe.materialCount
    ?? 1;

  const forgePercent = useMemo(() => {
    if (tab !== 'forging') return null;
    return forgeSuccessPercent({
      jobLevel,
      dex,
      luk,
      forgeSkillLv,
      weaponResearchLv,
      orideconSkillLv,
      weaponLevel: recipe.itemLv || 1,
      elementalStone,
      starCrumbs,
      anvil,
      isThirdClass,
      isBaby
    });
  }, [
    tab, jobLevel, dex, luk, forgeSkillLv, weaponResearchLv, orideconSkillLv,
    recipe.itemLv, elementalStone, starCrumbs, anvil, isThirdClass, isBaby
  ]);

  const pharmacy = useMemo(() => {
    if (tab !== 'alchemy') return null;
    return pharmacySuccessRange({
      learningPotionLv,
      pharmacyLv,
      jobLevel,
      int: intStat,
      dex,
      luk,
      instructLv,
      resultAegis: recipe.resultAegisName,
      resultName: recipe.resultName,
      isBaby
    });
  }, [
    tab, learningPotionLv, pharmacyLv, jobLevel, intStat, dex, luk, instructLv,
    recipe.resultAegisName, recipe.resultName, isBaby
  ]);

  const cooking = useMemo(() => {
    if (tab !== 'cooking') return null;
    return cookingSuccessRange({
      cookingSetLevel,
      baseLevel,
      dex,
      luk,
      itemLv: recipe.itemLv || 11,
      materialKinds: Number(materialKinds) || 1,
      cookMastery,
      isBaby
    });
  }, [tab, cookingSetLevel, baseLevel, dex, luk, recipe.itemLv, materialKinds, cookMastery, isBaby]);

  return (
    <div className="encyclopedia-formula-panel">
      <h4>Calculadora de éxito</h4>
      <p className="encyclopedia-catalog-muted">
        Fórmula de <code>skill_produce_mix</code>. No inventa un % fijo en la DB.
      </p>

      <div className="encyclopedia-formula-grid">
        {tab === 'forging' && (
          <>
            <NumberField label="Job level" value={jobLevel} onChange={setJobLevel} max={70} />
            <NumberField label="DEX" value={dex} onChange={setDex} max={150} />
            <NumberField label="LUK" value={luk} onChange={setLuk} max={150} />
            <NumberField label="Skill de forja" value={forgeSkillLv} onChange={setForgeSkillLv} max={10} />
            <NumberField label="Weapon Research" value={weaponResearchLv} onChange={setWeaponResearchLv} max={10} />
            <NumberField label="Oridecon Research" value={orideconSkillLv} onChange={setOrideconSkillLv} max={5} />
            <NumberField label="Star Crumbs" value={starCrumbs} onChange={setStarCrumbs} max={3} />
            <label className="encyclopedia-formula-field">
              <span>Yunque</span>
              <select value={anvil} onChange={(event) => setAnvil(event.target.value as AnvilKind)}>
                <option value="none">Ninguno</option>
                <option value="anvil">Anvil</option>
                <option value="oridecon">Oridecon Anvil</option>
                <option value="golden">Golden Anvil</option>
                <option value="emperium">Emperium Anvil</option>
              </select>
            </label>
            <label className="encyclopedia-formula-check">
              <input
                type="checkbox"
                checked={elementalStone}
                onChange={(event) => setElementalStone(event.target.checked)}
              />
              Piedra elemental
            </label>
            <label className="encyclopedia-formula-check">
              <input
                type="checkbox"
                checked={isThirdClass}
                onChange={(event) => setIsThirdClass(event.target.checked)}
              />
              Clase 3ª
            </label>
          </>
        )}

        {tab === 'alchemy' && (
          <>
            <NumberField label="Learning Potion" value={learningPotionLv} onChange={setLearningPotionLv} max={10} />
            <NumberField label="Pharmacy" value={pharmacyLv} onChange={setPharmacyLv} max={10} />
            <NumberField label="Job level" value={jobLevel} onChange={setJobLevel} max={70} />
            <NumberField label="INT" value={intStat} onChange={setIntStat} max={150} />
            <NumberField label="DEX" value={dex} onChange={setDex} max={150} />
            <NumberField label="LUK" value={luk} onChange={setLuk} max={150} />
            <NumberField label="Homun Instruct" value={instructLv} onChange={setInstructLv} max={5} />
          </>
        )}

        {tab === 'cooking' && (
          <>
            <NumberField label="Nivel set cocina (11–20)" value={cookingSetLevel} onChange={setCookingSetLevel} min={11} max={20} />
            <NumberField label="Base level" value={baseLevel} onChange={setBaseLevel} max={200} />
            <NumberField label="DEX" value={dex} onChange={setDex} max={150} />
            <NumberField label="LUK" value={luk} onChange={setLuk} max={150} />
            <NumberField label="Cook mastery" value={cookMastery} onChange={setCookMastery} max={2000} />
          </>
        )}

        <label className="encyclopedia-formula-check">
          <input type="checkbox" checked={isBaby} onChange={(event) => setIsBaby(event.target.checked)} />
          Baby class (−50%)
        </label>
      </div>

      <div className="encyclopedia-formula-result">
        {tab === 'forging' && forgePercent != null && (
          <p>
            Éxito estimado: <strong>{formatSuccessPercent(forgePercent)}</strong>
            <span className="encyclopedia-catalog-muted"> · arma Lv {recipe.itemLv ?? '—'}</span>
          </p>
        )}
        {tab === 'alchemy' && pharmacy && (
          <>
            <p>
              Rango: <strong>{formatSuccessPercent(pharmacy.minPercent)}</strong>
              {' – '}
              <strong>{formatSuccessPercent(pharmacy.maxPercent)}</strong>
              <span className="encyclopedia-catalog-muted">
                {' '}· esperado {formatSuccessPercent(pharmacy.expectedPercent)}
              </span>
            </p>
            <p className="encyclopedia-catalog-muted">{pharmacy.modifierLabel}</p>
          </>
        )}
        {tab === 'cooking' && cooking && (
          cooking.locked100 ? (
            <p>
              Éxito: <strong>100%</strong>
              <span className="encyclopedia-catalog-muted"> · set legendario (≥15)</span>
            </p>
          ) : (
            <p>
              Rango: <strong>{formatSuccessPercent(cooking.minPercent)}</strong>
              {' – '}
              <strong>{formatSuccessPercent(cooking.maxPercent)}</strong>
              <span className="encyclopedia-catalog-muted">
                {' '}· esperado {formatSuccessPercent(cooking.expectedPercent)}
              </span>
            </p>
          )
        )}
      </div>
    </div>
  );
}

function RecipeCatalog({ tab }: { tab: RecipeTab }) {
  const config = TAB_CONFIG[tab];
  const [familyFilter, setFamilyFilter] = useState<string[]>(config.families);
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [results, setResults] = useState<RecipeSummary[]>([]);
  const [selected, setSelected] = useState<RecipeDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const limit = 20;

  useEffect(() => {
    setFamilyFilter(config.families);
    setQuery('');
    setDebounced('');
    setPage(1);
    setSelected(null);
  }, [tab, config.families]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    setPage(1);
  }, [debounced, familyFilter]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    apiClient
      .searchRecipes({
        family: familyFilter.join(','),
        q: debounced || undefined,
        page,
        limit
      })
      .then(async (response) => {
        if (cancelled) return;
        setResults(response.results);
        setTotal(response.total);
        const first = response.results[0];
        if (!first) {
          setSelected(null);
          return;
        }
        setDetailLoading(true);
        try {
          const detail = await apiClient.getRecipe(first.recipeId);
          if (!cancelled) setSelected(detail);
        } catch {
          if (!cancelled) setSelected(first as RecipeDetail);
        } finally {
          if (!cancelled) setDetailLoading(false);
        }
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message || 'No se pudieron cargar las recetas');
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
  }, [familyFilter, debounced, page]);

  const selectRecipe = (recipe: RecipeSummary) => {
    setDetailLoading(true);
    apiClient
      .getRecipe(recipe.recipeId)
      .then((detail) => setSelected(detail))
      .catch(() => setSelected(recipe as RecipeDetail))
      .finally(() => setDetailLoading(false));
  };

  const toggleFamily = (family: string) => {
    setFamilyFilter((prev) => {
      if (prev.includes(family)) {
        if (prev.length === 1) return prev;
        return prev.filter((f) => f !== family);
      }
      return [...prev, family];
    });
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="info-content encyclopedia-catalog">
      <h2>{config.title}</h2>
      <p className="custom-section-intro">{config.intro}</p>

      <div className="encyclopedia-catalog-controls">
        <label className="encyclopedia-catalog-search">
          <span>Buscar</span>
          <input
            type="search"
            value={query}
            placeholder="Resultado, material o skill…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        {config.families.length > 1 && (
          <div className="encyclopedia-family-filters">
            {config.families.map((family) => (
              <label key={family} className="encyclopedia-formula-check">
                <input
                  type="checkbox"
                  checked={familyFilter.includes(family)}
                  onChange={() => toggleFamily(family)}
                />
                {config.familyLabels[family] || family}
              </label>
            ))}
          </div>
        )}
        <p className="encyclopedia-catalog-meta">
          {loading ? 'Cargando…' : `${total.toLocaleString('es')} recetas`}
        </p>
      </div>

      {error && <p className="encyclopedia-catalog-error">{error}</p>}

      {!error && !loading && results.length === 0 && (
        <p className="encyclopedia-catalog-empty">No hay recetas con ese filtro.</p>
      )}

      {results.length > 0 && (
        <div className="encyclopedia-catalog-layout">
          <div className="custom-table-wrap">
            <table className="bounty-table encyclopedia-catalog-table">
              <thead>
                <tr>
                  <th>Resultado</th>
                  <th>Skill</th>
                  <th>Éxito</th>
                  <th>Mats</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => {
                  const active = selected?.recipeId === row.recipeId;
                  return (
                    <tr
                      key={row.recipeId}
                      className={active ? 'is-active' : undefined}
                      onClick={() => selectRecipe(row)}
                    >
                      <td>
                        {row.resultItemId != null ? (
                          <Link to={`/database?tab=items&q=${row.resultItemId}`}>
                            {row.resultName || row.resultAegisName || `#${row.resultItemId}`}
                          </Link>
                        ) : (
                          row.resultName || row.resultAegisName || '—'
                        )}
                        {row.resultAmount > 1 && (
                          <span className="encyclopedia-catalog-muted"> ×{row.resultAmount}</span>
                        )}
                      </td>
                      <td>
                        {row.requireSkillName || '—'}
                        {row.requireSkillLv != null && (
                          <span className="encyclopedia-catalog-muted"> Lv{row.requireSkillLv}</span>
                        )}
                      </td>
                      <td>
                        {successLabel(row)}
                        {row.successStatus === 'variable' && (
                          <span className="encyclopedia-tag">variable</span>
                        )}
                      </td>
                      <td>{row.materialCount ?? '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <aside className="encyclopedia-catalog-detail">
            {detailLoading && !selected && <p>Cargando detalle…</p>}
            {selected && (
              <>
                <h3>{selected.resultName || selected.resultAegisName || 'Receta'}</h3>
                <p className="encyclopedia-catalog-muted">
                  {selected.family}
                  {selected.itemLv != null ? ` · Lv ${selected.itemLv}` : ''}
                  {selected.requireSkillName
                    ? ` · ${selected.requireSkillName} Lv${selected.requireSkillLv ?? '?'}`
                    : ''}
                </p>

                <h4>Materiales</h4>
                {(!selected.materials || selected.materials.length === 0) && (
                  <p className="encyclopedia-catalog-muted">Sin materiales listados.</p>
                )}
                {selected.materials && selected.materials.length > 0 && (
                  <ul>
                    {selected.materials.map((mat, index) => (
                      <li key={`${selected.recipeId}-m-${mat.itemId}-${index}`}>
                        {mat.amount}×{' '}
                        {mat.itemId != null ? (
                          <Link to={`/database?tab=items&q=${mat.itemId}`}>
                            {mat.name || mat.nameAegis || `#${mat.itemId}`}
                          </Link>
                        ) : (
                          mat.name || mat.nameAegis || '?'
                        )}
                      </li>
                    ))}
                  </ul>
                )}

                <h4>Éxito</h4>
                {selected.successStatus === 'variable' ? (
                  <VariableSuccessPanel tab={tab} recipe={selected} />
                ) : (
                  <p>
                    {selected.successChancePercent != null
                      ? formatSuccessPercent(selected.successChancePercent)
                      : '—'}
                    {selected.successStatus && (
                      <span className="encyclopedia-catalog-muted"> · {selected.successStatus}</span>
                    )}
                  </p>
                )}
              </>
            )}
          </aside>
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

export function CookingCalculator() {
  return <RecipeCatalog tab="cooking" />;
}

export function AlchemyCalculator() {
  return <RecipeCatalog tab="alchemy" />;
}

export function ForgingCalculator() {
  return <RecipeCatalog tab="forging" />;
}

export default RecipeCatalog;
