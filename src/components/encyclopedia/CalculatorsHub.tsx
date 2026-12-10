import { useEffect, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import FarmingCalculator from './FarmingCalculator';
import DropCalculator from './DropCalculator';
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

const CalculatorModal = ({
  entry,
  onClose,
}: {
  entry: CalculatorEntry;
  onClose: () => void;
}) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="custom-npc-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="custom-npc-modal custom-calc-modal"
        role="dialog"
        aria-modal="true"
        aria-label={entry.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="custom-npc-modal-close"
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>
        <div className="custom-npc-modal-hero">
          <div className="custom-npc-modal-heading">
            <span className="custom-npc-role">Herramienta</span>
            <h4>{entry.title}</h4>
            <p>{entry.summary}</p>
          </div>
        </div>
        <div className="custom-calc-modal-body">{entry.body}</div>
      </div>
    </div>
  );
};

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

  return (
    <div className="info-content custom-npcs">
      <h2>Calculadoras</h2>
      <p className="custom-section-intro">
        Herramientas de OzRo para farmeo, craft, mercado y penalización. Abrí cada
        una en el panel de detalle.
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

      {selected && <CalculatorModal entry={selected} onClose={closeTool} />}
    </div>
  );
};

export default CalculatorsHub;
