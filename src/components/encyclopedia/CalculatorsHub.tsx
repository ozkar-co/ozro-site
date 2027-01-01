import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import FarmingCalculator from './FarmingCalculator';
import DropCalculator from './DropCalculator';
import ExpCalculator from './ExpCalculator';
import LevelingCalculator from './LevelingCalculator';
import MarketSimulator from './MarketSimulator';
import References from './References';
import CartCannonCalculator from './CartCannonCalculator';
import AcidDemonstrationCalculator from './AcidDemonstrationCalculator';
import BackStabCalculator from './BackStabCalculator';
import {
  AlchemyCalculator,
  CookingCalculator,
  ForgingCalculator,
} from './RecipeCatalog';
import '../../styles/Information.css';
import '../../styles/Encyclopedia.css';

export type CalculatorId =
  | 'cart-cannon'
  | 'acid-demonstration'
  | 'back-stab'
  | 'farming'
  | 'drops'
  | 'experience'
  | 'leveling'
  | 'simulator'
  | 'references'
  | 'cooking'
  | 'alchemy'
  | 'forging';

export type CalculatorCategoryTab =
  | 'calc-combat'
  | 'calc-hunting'
  | 'calc-progress'
  | 'calc-craft'
  | 'calc-economy';

type CalculatorEntry = {
  id: CalculatorId;
  title: string;
  summary: string;
  icon: string;
  body: ReactNode;
};

export type CalculatorCategory = {
  tabId: CalculatorCategoryTab;
  title: string;
  description: string;
  icon: string;
  tools: CalculatorEntry[];
};

export const CALCULATOR_CATEGORIES: CalculatorCategory[] = [
  {
    tabId: 'calc-combat',
    title: 'Combate',
    description: 'Daño de skills contra mobs, con elemento, stats y cartas.',
    icon: '/icons/hunt.png',
    tools: [
      {
        id: 'cart-cannon',
        title: 'Cart Cannon',
        summary:
          'Daño de Cart Cannon según nivel, Cart Remodeling, bala, stats y cartas. Top de oneshots y hits contra un mob.',
        icon: '/icons/hunt.png',
        body: <CartCannonCalculator />,
      },
      {
        id: 'acid-demonstration',
        title: 'Acid Demonstration',
        summary:
          'Daño de Acid Demonstration según nivel, elemento del arma, stats y modificadores. Top de oneshots y hits contra un mob.',
        icon: '/icons/hunt.png',
        body: <AcidDemonstrationCalculator />,
      },
      {
        id: 'back-stab',
        title: 'Back Stab',
        summary:
          'Daño de Back Stab según nivel, arma, elemento, stats y modificadores. Top de oneshots y hits contra un mob.',
        icon: '/icons/hunt.png',
        body: <BackStabCalculator />,
      },
    ],
  },
  {
    tabId: 'calc-hunting',
    title: 'Caza',
    description: 'Rutas, ganancias y probabilidad de drop.',
    icon: '/icons/drop.png',
    tools: [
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
    ],
  },
  {
    tabId: 'calc-progress',
    title: 'Progresión',
    description: 'Experiencia, leveleo y penalización por diferencia de nivel.',
    icon: '/icons/exp.png',
    tools: [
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
        id: 'references',
        title: 'Calculadora de penalización',
        summary: 'Penalización de experiencia según nivel y mapa.',
        icon: '/icons/exp.png',
        body: <References />,
      },
    ],
  },
  {
    tabId: 'calc-craft',
    title: 'Creación',
    description: 'Cocina, alquimia y forja.',
    icon: '/icons/drop.png',
    tools: [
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
    ],
  },
  {
    tabId: 'calc-economy',
    title: 'Economía',
    description: 'Precios y escenarios de compraventa.',
    icon: '/icons/cash.png',
    tools: [
      {
        id: 'simulator',
        title: 'Simulador de mercado',
        summary: 'Explora precios y escenarios de compraventa.',
        icon: '/icons/exp.png',
        body: <MarketSimulator />,
      },
    ],
  },
];

export function isCalculatorCategoryTab(value: string | null): value is CalculatorCategoryTab {
  return CALCULATOR_CATEGORIES.some((category) => category.tabId === value);
}

export function calculatorCategoryForTool(tool: string | null): CalculatorCategory | null {
  if (!tool) return null;
  return CALCULATOR_CATEGORIES.find((category) =>
    category.tools.some((entry) => entry.id === tool)
  ) ?? null;
}

export function resolveCalculatorTab(tab: string | null, tool: string | null): CalculatorCategoryTab | null {
  if (isCalculatorCategoryTab(tab)) return tab;
  if (tab === 'calculators') {
    return calculatorCategoryForTool(tool)?.tabId ?? CALCULATOR_CATEGORIES[0].tabId;
  }
  return null;
}

const CalculatorsHub = ({ categoryTab }: { categoryTab: CalculatorCategoryTab }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category =
    CALCULATOR_CATEGORIES.find((entry) => entry.tabId === categoryTab) ??
    CALCULATOR_CATEGORIES[0];
  const toolParam = searchParams.get('tool') as CalculatorId | null;
  const selected =
    category.tools.find((entry) => entry.id === toolParam) ?? null;

  const openTool = (id: CalculatorId) => {
    setSearchParams({ tab: category.tabId, tool: id }, { replace: true });
  };

  const closeTool = () => {
    setSearchParams({ tab: category.tabId }, { replace: true });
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
      <h2>{category.title}</h2>
      <p className="custom-section-intro">{category.description}</p>

      <div className="custom-npc-list">
        {category.tools.map((entry) => (
          <article className="custom-npc-card" key={entry.id}>
            <div className="custom-npc-card-head">
              <div className="custom-calc-card-icon">
                <img src={entry.icon} alt="" />
              </div>
              <div>
                <h4>{entry.title}</h4>
                <span className="custom-npc-role">{category.title}</span>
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
