import { useSearchParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import InfoSidebar from './InfoSidebar';
import BountyBoards from './BountyBoards';
import CustomNpcs from './encyclopedia/CustomNpcs';
import CustomQuests from './encyclopedia/CustomQuests';
import EncyclopediaPlaceholder from './encyclopedia/EncyclopediaPlaceholder';
import FarmingCalculator from './encyclopedia/FarmingCalculator';
import DropCalculator from './encyclopedia/DropCalculator';
import MarketSimulator from './encyclopedia/MarketSimulator';
import WorldMap from './encyclopedia/WorldMap';
import TransportMap from './encyclopedia/TransportMap';
import References from './encyclopedia/References';
import { CardCombos, EquipmentSets } from './encyclopedia/ComboCatalog';
import {
  AlchemyCalculator,
  CookingCalculator,
  ForgingCalculator
} from './encyclopedia/RecipeCatalog';
import type { InfoSection } from './Information';
import { episodes } from '../data/episodes';
import '../styles/Encyclopedia.css';

const sections: InfoSection[] = [
  {
    id: 'npcs',
    title: 'NPCs personalizados',
    icon: '/icons/npc.png',
    category: 'Contenido personalizado',
  },
  {
    id: 'bounty',
    title: 'Bounty Boards',
    icon: '/icons/bounty.png',
    iconItemId: 2272,
    category: 'Contenido personalizado',
  },
  {
    id: 'repeatables',
    title: 'Quests repetibles',
    icon: '/icons/hunt.png',
    category: 'Contenido personalizado',
  },
  {
    id: 'episodes',
    title: 'Episodios',
    icon: '/icons/feature.png',
    category: 'General',
  },
  {
    id: 'worldmap',
    title: 'Mapa del mundo',
    icon: '/icons/feature.png',
    iconItemId: 28354,
    category: 'General',
  },
  {
    id: 'transport',
    title: 'Transporte',
    icon: '/icons/feature.png',
    category: 'General',
  },
  {
    id: 'card-combos',
    title: 'Combos de cartas',
    icon: '/icons/unique.png',
    category: 'General',
  },
  {
    id: 'equipment-sets',
    title: 'Sets de equipos',
    icon: '/icons/unique.png',
    category: 'General',
  },
  {
    id: 'enchants',
    title: 'Enchants',
    icon: '/icons/buff.png',
    category: 'General',
  },
  {
    id: 'socket-enchants',
    title: 'Socket enchants',
    icon: '/icons/buff.png',
    category: 'General',
  },
  {
    id: 'hat-quests',
    title: 'Quests de sombreros',
    icon: '/icons/hunt.png',
    category: 'General',
  },
  {
    id: 'creation-quests',
    title: 'Otras quests de creación',
    icon: '/icons/hunt.png',
    category: 'General',
  },
  {
    id: 'farming',
    title: 'Calculadora de farmeo',
    icon: '/icons/drop.png',
    category: 'Utilidades',
  },
  {
    id: 'drops',
    title: 'Calculadora de drops',
    icon: '/icons/hunt.png',
    category: 'Utilidades',
  },
  {
    id: 'simulator',
    title: 'Simulador de mercado',
    icon: '/icons/exp.png',
    category: 'Utilidades',
  },
  {
    id: 'references',
    title: 'Calculadora de penalización',
    icon: '/icons/exp.png',
    category: 'Utilidades',
  },
  {
    id: 'cooking',
    title: 'Calculadora de cocina',
    icon: '/icons/drop.png',
    category: 'Utilidades',
  },
  {
    id: 'alchemy',
    title: 'Calculadora de alquimia',
    icon: '/icons/drop.png',
    category: 'Utilidades',
  },
  {
    id: 'forging',
    title: 'Calculadora de forja',
    icon: '/icons/drop.png',
    category: 'Utilidades',
  },
];

const PLACEHOLDERS: Record<string, { title: string; summary: string; references?: string[] }> = {
  enchants: {
    title: 'Enchants',
    summary:
      'Simulador completo pendiente. Catálogo thin deferido: datos en ozro_enchantments* sin UI cableada todavía.',
    references: [
      'ozro-data: ozro_enchantments / enchant_targets / enchant_options / …',
      'rathena/docs/ozro-market/historia/brief-02/master_dataset.md',
      'PENDING thin-catalog / full enchant simulator',
    ],
  },
  'socket-enchants': {
    title: 'Socket enchants',
    summary:
      'Catálogo thin deferido. Cobertura de socket/enchant en dataset aún sin vista en la enciclopedia.',
    references: [
      'ozro-data/README.md · DATA.md (socket / enchant coverage)',
      'PENDING thin-catalog deferred',
    ],
  },
  'hat-quests': {
    title: 'Quests de sombreros',
    summary:
      'PENDING extractor: hace falta atribución quest→reward (headgear) en ozro-data antes de cablear la guía.',
    references: [
      'Pendiente de extractor / atribución quest→reward en ozro-data',
      'Database tab Quests + NPCs (enlaces cuando haya datos)',
    ],
  },
  'creation-quests': {
    title: 'Otras quests de creación',
    summary:
      'PENDING extractor: quests de crafting/creación fuera de sombreros aún no están modeladas como catálogo propio.',
    references: [
      'ozro-data recipes / boxes / acquisition_outputs',
      'rathena/docs/.../recipes_variable_formulas.md',
      'PENDING extractor',
    ],
  },
};

const Encyclopedia = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const selectedSection = sections.some((section) => section.id === tabParam)
    ? (tabParam as string)
    : sections[0].id;

  const placeholder = PLACEHOLDERS[selectedSection];

  return (
    <div className="encyclopedia">
      <Header />
      <main className="encyclopedia-content">
        <div className="encyclopedia-inner">
          <section className="encyclopedia-hero">
            <h1>Enciclopedia</h1>
            <p>
              Guía de Rune-Midgard: lore personalizado, mapas, combos y utilidades del servidor.
            </p>
          </section>

          <div className="encyclopedia-layout">
            <InfoSidebar
              sections={sections}
              selectedSection={selectedSection}
              onSectionChange={(sectionId) => setSearchParams({ tab: sectionId }, { replace: true })}
            />

            <div className="encyclopedia-main">
              {selectedSection === 'npcs' && <CustomNpcs />}
              {selectedSection === 'bounty' && (
                <div className="info-content">
                  <BountyBoards embedded />
                </div>
              )}
              {selectedSection === 'repeatables' && <CustomQuests />}

              {selectedSection === 'episodes' && (
                <section className="encyclopedia-episodes">
                  <div className="episodes-head">
                    <h2>Episodios</h2>
                    <p>
                      Línea principal hasta Episode 17.1, en orden de lanzamiento.
                      Los enlaces van a iRO Wiki; se irán reemplazando por páginas
                      propias.
                    </p>
                  </div>
                  <ol className="episode-list">
                    {episodes.map((episode) => (
                      <li
                        className="episode-item"
                        key={`${episode.id}-${episode.date}-${episode.title}`}
                      >
                        <span className="episode-date">{episode.date}</span>
                        <a
                          className="episode-title"
                          href={episode.wiki}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {episode.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {selectedSection === 'worldmap' && <WorldMap />}
              {selectedSection === 'transport' && <TransportMap />}
              {selectedSection === 'card-combos' && <CardCombos />}
              {selectedSection === 'equipment-sets' && <EquipmentSets />}
              {selectedSection === 'farming' && <FarmingCalculator />}
              {selectedSection === 'drops' && <DropCalculator />}
              {selectedSection === 'simulator' && <MarketSimulator />}
              {selectedSection === 'references' && <References />}
              {selectedSection === 'cooking' && <CookingCalculator />}
              {selectedSection === 'alchemy' && <AlchemyCalculator />}
              {selectedSection === 'forging' && <ForgingCalculator />}

              {placeholder && (
                <EncyclopediaPlaceholder
                  title={placeholder.title}
                  summary={placeholder.summary}
                  references={placeholder.references}
                />
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Encyclopedia;
