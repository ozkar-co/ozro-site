import { useSearchParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import InfoSidebar from './InfoSidebar';
import BountyBoards from './BountyBoards';
import CustomNpcs from './encyclopedia/CustomNpcs';
import CustomQuests from './encyclopedia/CustomQuests';
import StoryQuests from './encyclopedia/StoryQuests';
import CalculatorsHub, {
  CALCULATOR_CATEGORIES,
  resolveCalculatorTab,
} from './encyclopedia/CalculatorsHub';
import JunoMonsterSociety from './encyclopedia/JunoMonsterSociety';
import EdenGroup from './encyclopedia/EdenGroup';
import EncyclopediaPlaceholder from './encyclopedia/EncyclopediaPlaceholder';
import WorldMap from './encyclopedia/WorldMap';
import TransportMap from './encyclopedia/TransportMap';
import { CardCombos, EquipmentSets } from './encyclopedia/ComboCatalog';
import EnchantCatalog from './encyclopedia/EnchantCatalog';
import SocketCatalog from './encyclopedia/SocketCatalog';
import CrimsonWeapons from './encyclopedia/CrimsonWeapons';
import HatQuests from './encyclopedia/HatQuests';
import RenoQuest from './encyclopedia/RenoQuest';
import EndlessTower from './encyclopedia/EndlessTower';
import type { InfoSection } from './Information';
import { episodes } from '../data/episodes';
import '../styles/Encyclopedia.css';

const sections: InfoSection[] = [
  {
    id: 'npcs',
    title: 'NPCs personalizados',
    icon: '/icons/npc.png',
    category: 'Contenido OzRo',
  },
  {
    id: 'quests',
    title: 'Quests personalizadas',
    icon: '/icons/hunt.png',
    category: 'Contenido OzRo',
  },
  {
    id: 'hat-quests',
    title: 'Quests de sombreros',
    icon: '/icons/hunt.png',
    iconItemId: 5076,
    category: 'Quests',
  },
  {
    id: 'reno-quest',
    title: 'Reno',
    icon: '/icons/hunt.png',
    iconItemId: 18764,
    category: 'Quests',
  },
  {
    id: 'bounty',
    title: 'Bounty Boards',
    icon: '/icons/bounty.png',
    iconItemId: 2272,
    category: 'Misiones y caza',
  },
  {
    id: 'repeatables',
    title: 'Quests repetibles',
    icon: '/icons/hunt.png',
    category: 'Misiones y caza',
  },
  {
    id: 'juno-society',
    title: 'Sociedad de Monstruos',
    icon: '/icons/hunt.png',
    category: 'Misiones y caza',
  },
  {
    id: 'eden',
    title: 'Grupo Eden',
    icon: '/icons/bounty.png',
    iconItemId: 22508,
    category: 'Misiones y caza',
  },
  {
    id: 'endless',
    title: 'Torre Infinita',
    icon: '/icons/hunt.png',
    iconItemId: 6000,
    category: 'Misiones y caza',
  },
  {
    id: 'crimson',
    title: 'Armas Crimson',
    icon: '/icons/unique.png',
    iconItemId: 28705,
    category: 'Mundo y referencia',
  },
  {
    id: 'episodes',
    title: 'Episodios',
    icon: '/icons/feature.png',
    category: 'Mundo y referencia',
  },
  {
    id: 'worldmap',
    title: 'Mapa del mundo',
    icon: '/icons/feature.png',
    iconItemId: 28354,
    category: 'Mundo y referencia',
  },
  {
    id: 'transport',
    title: 'Transporte',
    icon: '/icons/feature.png',
    category: 'Mundo y referencia',
  },
  {
    id: 'card-combos',
    title: 'Combos de cartas',
    icon: '/icons/unique.png',
    category: 'Mundo y referencia',
  },
  {
    id: 'equipment-sets',
    title: 'Sets de equipos',
    icon: '/icons/unique.png',
    category: 'Mundo y referencia',
  },
  {
    id: 'enchants',
    title: 'Enchants',
    icon: '/icons/buff.png',
    category: 'Mundo y referencia',
  },
  {
    id: 'socket-enchants',
    title: 'Socket enchants',
    icon: '/icons/buff.png',
    category: 'Mundo y referencia',
  },
  {
    id: 'creation-quests',
    title: 'Otras quests de creación',
    icon: '/icons/hunt.png',
    category: 'Mundo y referencia',
  },
  ...CALCULATOR_CATEGORIES.map((category) => ({
    id: category.tabId,
    title: category.title,
    icon: category.icon,
    category: 'Herramientas',
  })),
];

const PLACEHOLDERS: Record<string, { title: string; summary: string; references?: string[] }> = {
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
  const toolParam = searchParams.get('tool');
  const calculatorTab = resolveCalculatorTab(tabParam, toolParam);
  const selectedSection = calculatorTab
    ? calculatorTab
    : sections.some((section) => section.id === tabParam)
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
              Lore de OzRo, mapas, combos y herramientas del servidor.
            </p>
          </section>

          <div className="encyclopedia-layout">
            <InfoSidebar
              sections={sections}
              selectedSection={selectedSection}
              onSectionChange={(sectionId) =>
                setSearchParams({ tab: sectionId }, { replace: true })
              }
            />

            <div className="encyclopedia-main">
              {selectedSection === 'npcs' && <CustomNpcs />}
              {selectedSection === 'quests' && <StoryQuests />}
              {selectedSection === 'bounty' && (
                <div className="info-content">
                  <BountyBoards embedded />
                </div>
              )}
              {selectedSection === 'repeatables' && <CustomQuests />}
              {selectedSection === 'juno-society' && <JunoMonsterSociety />}
              {selectedSection === 'eden' && <EdenGroup />}
              {selectedSection === 'endless' && <EndlessTower />}
              {selectedSection === 'crimson' && <CrimsonWeapons />}
              {calculatorTab && <CalculatorsHub categoryTab={calculatorTab} />}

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
              {selectedSection === 'enchants' && <EnchantCatalog />}
              {selectedSection === 'socket-enchants' && <SocketCatalog />}
              {selectedSection === 'hat-quests' && <HatQuests />}
              {selectedSection === 'reno-quest' && <RenoQuest />}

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
