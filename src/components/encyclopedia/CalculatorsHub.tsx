import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import FarmingCalculator from './FarmingCalculator';
import DropCalculator from './DropCalculator';
import ExpCalculator from './ExpCalculator';
import LevelingCalculator from './LevelingCalculator';
import MarketSimulator from './MarketSimulator';
import References from './References';
import {
  AlchemyCalculator,
  CookingCalculator,
  ForgingCalculator,
} from './RecipeCatalog';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

type CalculatorId =
  | 'farming'
  | 'drops'
  | 'experience'
  | 'leveling'
  | 'simulator'
  | 'references'
  | 'cooking'
  | 'alchemy'
  | 'forging';

type CalculatorEntry = {
  id: CalculatorId;
  title: string;
  summary: string;
  icon: string;
  body: ReactNode;
};

const CALCULATORS: CalculatorEntry[] = [
  {
    id: 'farming',
    title: 'Calculadora de farmeo',
    summary: 'Estima ganancias y rutas según drops y tiempo de caza.',
    icon: '/icons/drop.png',
    body: <FarmingCalculator />,
  },
  {
    id: 'drops',
    title: 'Calculadora de drops',
    summary: 'Probabilidades y expectativas de drop según rates del servidor.',
    icon: '/icons/hunt.png',
    body: <DropCalculator />,
  },
  {
    id: 'experience',
    title: 'Calculadora de experiencia',
    summary: 'EXP base y job: para subir, acumulado y faltante al máximo.',
    icon: '/icons/exp.png',
    body: <ExpCalculator />,
  },
  {
    id: 'leveling',
    title: 'Calculadora de leveleo',
    summary:
      'Pon tu nivel. Recorre bounty de todas las ciudades, repetibles, Sociedad de Monstruos y el tablón Eden, y muestra las 3 misiones de cada tipo que más porcentaje de barra dan ahora.',
    icon: '/icons/hunt.png',
    body: <LevelingCalculator />,
  },
  {
    id: 'simulator',
    title: 'Simulador de mercado',
    summary: 'Explora precios y escenarios de compraventa.',
    icon: '/icons/exp.png',
    body: <MarketSimulator />,
  },
  {
    id: 'references',
    title: 'Calculadora de penalización',
    summary: 'Penalización de experiencia según nivel y mapa.',
    icon: '/icons/exp.png',
    body: <References />,
  },
  {
    id: 'cooking',
    title: 'Calculadora de cocina',
    summary: 'Recetas de cocina, materiales y resultados esperados.',
    icon: '/icons/drop.png',
    body: <CookingCalculator />,
  },
  {
    id: 'alchemy',
    title: 'Calculadora de alquimia',
    summary: 'Fórmulas de Pharmacy y costos de elaboración.',
    icon: '/icons/drop.png',
    body: <AlchemyCalculator />,
  },
  {
    id: 'forging',
    title: 'Calculadora de forja',
    summary: 'Armas y costos de forja según fórmulas del servidor.',
    icon: '/icons/drop.png',
    body: <ForgingCalculator />,
  },
];

const CalculatorsHub = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const toolParam = searchParams.get('tool') as CalculatorId | null;
  const selected =
    CALCULATORS.find((entry) => entry.id === toolParam) ?? null;

  const openTool = (id: CalculatorId) => {
    setSearchParams({ tab: 'calculators', tool: id }, { replace: true });
  };

  const closeTool = () => {
    setSearchParams({ tab: 'calculators' }, { replace: true });
  };

  if (selected) {
    return (
      <div className="info-content custom-npcs custom-calc-view">
        <div className="custom-calc-view-header">
          <h2>{selected.title}</h2>
          <button
            type="button"
            className="custom-npc-details custom-calc-back"
            onClick={closeTool}
          >
            Volver
          </button>
        </div>
        <p className="custom-section-intro">{selected.summary}</p>
        <div className="custom-calc-view-body">{selected.body}</div>
      </div>
    );
  }

  return (
    <div className="info-content custom-npcs">
      <h2>Calculadoras</h2>
      <p className="custom-section-intro">
        Herramientas de OzRo para farmeo, experiencia, leveleo, craft, mercado y
        penalización.
      </p>

      <div className="custom-npc-list">
        {CALCULATORS.map((entry) => (
          <article className="custom-npc-card" key={entry.id}>
            <div className="custom-npc-card-head">
              <div className="custom-calc-card-icon">
                <img src={entry.icon} alt="" />
              </div>
              <div>
                <h4>{entry.title}</h4>
                <span className="custom-npc-role">Utilidad</span>
              </div>
            </div>
            <p className="custom-npc-summary">{entry.summary}</p>
            <button
              type="button"
              className="custom-npc-details"
              onClick={() => openTool(entry.id)}
            >
              Abrir
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default CalculatorsHub;
