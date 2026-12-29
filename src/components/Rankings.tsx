import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import EndlessRanking from './EndlessRanking';
import '../styles/Rankings.css';
import { apiClient, type RankingsMvpDetailResponse } from '../api/client';

// Tipos de datos
interface Account {
  account_id: number;
  logincount: number;
  total_cards_distinct: string;
  total_diamonds: string;
  total_mvp_cards: string;
  total_boss_cards: string;
  total_zeny: string;
  userid: string;
}

interface Character {
  account_id: number;
  base_exp: number;
  base_level: number;
  class?: number;
  fame: number;
  job_exp: string;
  name: string;
  userid: string;
}

interface MvpCharacter {
  char_id: number;
  account_id: number;
  userid: string;
  name: string;
  class: number;
  kills: number;
  assistances: number;
}

interface RankingData {
  accounts: Account[];
  characters: Character[];
  mvps: MvpCharacter[];
  cardCatalogTotal: number;
}

const CLASSES = {
  0: "Novice",
  1: "Swordman",
  2: "Mage",
  3: "Archer",
  4: "Acolyte",
  5: "Merchant",
  6: "Thief",

  7: "Knight",
  8: "Priest",
  9: "Wizard",
  10: "Blacksmith",
  11: "Hunter",
  12: "Assassin",
  13: "Knight2",
  14: "Crusader",
  15: "Monk",
  16: "Sage",
  17: "Rogue",
  18: "Alchemist",
  19: "Bard",
  20: "Dancer",
  21: "Crusader2",
  22: "Wedding",
  23: "SuperNovice",
  24: "Gunslinger",
  25: "Ninja",
  26: "Xmas",
  27: "Summer",

  4001: "High_Novice",
  4002: "High_Swordman",
  4003: "High_Mage",
  4004: "High_Archer",
  4005: "High_Acolyte",
  4006: "High_Merchant",
  4007: "High_Thief",
  4008: "Lord_Knight",
  4009: "High_Priest",
  4010: "High_Wizard",
  4011: "Whitesmith",
  4012: "Sniper",
  4013: "Assassin_Cross",
  4014: "Lord_Knight2",
  4015: "Paladin",
  4016: "Champion",
  4017: "Professor",
  4018: "Stalker",
  4019: "Creator",
  4020: "Clown",
  4021: "Gypsy",
  4022: "Paladin2",

  4023: "Baby",
  4024: "Baby_Swordman",
  4025: "Baby_Mage",
  4026: "Baby_Archer",
  4027: "Baby_Acolyte",
  4028: "Baby_Merchant",
  4029: "Baby_Thief",
  4030: "Baby_Knight",
  4031: "Baby_Priest",
  4032: "Baby_Wizard",
  4033: "Baby_Blacksmith",
  4034: "Baby_Hunter",
  4035: "Baby_Assassin",
  4036: "Baby_Knight2",
  4037: "Baby_Crusader",
  4038: "Baby_Monk",
  4039: "Baby_Sage",
  4040: "Baby_Rogue",

  4041: "Baby_Alchemist",
  4042: "Baby_Bard",
  4043: "Baby_Dancer",
  4044: "Baby_Crusader2",
  4045: "Super_Baby",

  4046: "Taekwon",
  4047: "Star_Gladiator",
  4048: "Star_Gladiator2",
  4049: "Soul_Linker",

  4050: "Gangsi",
  4051: "Death_Knight",
  4052: "Dark_Collector",

  4054: "Rune_Knight",
  4055: "Warlock",
  4056: "Ranger",
  4057: "Arch_Bishop",
  4058: "Mechanic",
  4059: "Guillotine_Cross",

  4060: "Rune_Knight_Trascended",
  4061: "Warlock_Trascended",
  4062: "Ranger_Trascended",
  4063: "Arch_Bishop_Trascended",
  4064: "Mechanic_Trascended",

  4065: "Guillotine_Cross_Trascended",
  4066: "Royal_Guard",
  4067: "Sorcerer",
  4068: "Minstrel",
  4069: "Wanderer",
  4070: "Sura",
  4071: "Genetic",
  4072: "Shadow_Chaser",

  4073: "Royal_Guard_Trascended",
  4074: "Sorcerer_Trascended",
  4075: "Minstrel_Trascended",
  4076: "Wanderer_Trascended",
  4077: "Sura_Trascended",
  4078: "Genetic_Trascended",
  4079: "Shadow_Chaser_Trascended",

  4080: "Rune_Knight2",
  4081: "Rune_Knight_T2",
  4082: "Royal_Guard2",
  4083: "Royal_Guard_T2",
  4084: "Ranger2",
  4085: "Ranger_T2",
  4086: "Mechanic2",
  4087: "Mechanic_T2",

  4096: "Baby_Rune",
  4097: "Baby_Warlock",
  4098: "Baby_Ranger",
  4099: "Baby_Bishop",
  4100: "Baby_Mechanic",
  4101: "Baby_Cross",
  4102: "Baby_Guard",
  4103: "Baby_Sorcerer",
  4104: "Baby_Minstrel",
  4105: "Baby_Wanderer",
  4106: "Baby_Sura",
  4107: "Baby_Genetic",
  4108: "Baby_Chaser",

  4109: "Baby_Rune2",
  4110: "Baby_Guard2",
  4111: "Baby_Ranger2",
  4112: "Baby_Mechanic2",

  4190: "Super_Novice_E",
  4191: "Super_Baby_E",

  4211: "Kagerou",
  4212: "Oboro",
  4215: "Rebellion"
}

const RANKING_TABS = [
  { id: 'zeny', label: 'Zeny' },
  { id: 'cards', label: 'Cartas' },
  { id: 'login', label: 'Conexiones' },
  { id: 'fame', label: 'Fama' },
  { id: 'exp', label: 'Experiencia' },
  { id: 'mvp', label: 'MVPs' },
  { id: 'endless', label: 'Endless' }
] as const;

type RankingTab = (typeof RANKING_TABS)[number]['id'];

const Rankings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab: RankingTab = RANKING_TABS.some((tab) => tab.id === tabParam)
    ? tabParam as RankingTab
    : 'zeny';
  const [rankingData, setRankingData] = useState<RankingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [mvpDetailChar, setMvpDetailChar] = useState<MvpCharacter | null>(null);
  const [mvpDetail, setMvpDetail] = useState<RankingsMvpDetailResponse | null>(null);
  const [mvpDetailLoading, setMvpDetailLoading] = useState(false);
  const [mvpDetailError, setMvpDetailError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRankings = async () => {
      try {
        const [accountsRes, charactersRes, mvpsRes] = await Promise.all([
          apiClient.rankingsAccounts(),
          apiClient.rankingsCharacters(),
          apiClient.rankingsMvps()
        ]);
        
        setRankingData({
          accounts: accountsRes.rankings,
          characters: charactersRes.rankings,
          mvps: mvpsRes.rankings,
          cardCatalogTotal: accountsRes.cardCatalogTotal
        });
      } catch (error) {
        console.error('Error fetching rankings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRankings();
  }, []);

  const calculateTotalZeny = (account: Account) => {
    return parseInt(account.total_zeny) + (parseInt(account.total_diamonds) * 500000000);
  };

  const toTitleCase = (str: string) => {
    return str.toLowerCase().split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };


  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const formatClassName = (classId: number) => {
    const className = Object.entries(CLASSES).find(([id]) => parseInt(id) === classId)?.[1] || `Clase ${classId}`;
    return className.replace(/_/g, ' ').replace(/\d+/g, '').trim();
  };

  const renderZenyRanking = () => {
    if (!rankingData?.accounts) return null;
    const sortedAccounts = [...rankingData.accounts]
      .filter(account => !['admin', 'gamemaster'].includes(account.userid.toLowerCase()))
      .sort((a, b) => calculateTotalZeny(b) - calculateTotalZeny(a))
      .slice(0, 10)
      .filter(account => calculateTotalZeny(account) > 0);

    return (
      <div className="ranking-list">
        <h3>Zeny Total</h3>
        {sortedAccounts.map((account, index) => (
          <div key={account.account_id} className="ranking-item">
            <span className="rank">{index + 1}</span>
            <span className="name">{toTitleCase(account.userid)}</span>
            <span className="value">{formatNumber(calculateTotalZeny(account))} z</span>
            <span className="diamonds">{account.total_diamonds} diamantes</span>
          </div>
        ))}
      </div>
    );
  };

  const renderCardsRanking = () => {
    if (!rankingData?.accounts) return null;
    const totalCatalog = rankingData.cardCatalogTotal;
    const sortedAccounts = [...rankingData.accounts]
      .filter(account => !['admin', 'gamemaster'].includes(account.userid.toLowerCase()))
      .sort((a, b) => parseInt(b.total_cards_distinct) - parseInt(a.total_cards_distinct))
      .slice(0, 10)
      .filter(account => parseInt(account.total_cards_distinct) > 0);

    return (
      <div className="ranking-list">
        <h3>Cartas</h3>
        {sortedAccounts.map((account, index) => (
          <div key={account.account_id} className="ranking-item">
            <span className="rank">{index + 1}</span>
            <span className="name">{toTitleCase(account.userid)}</span>
            <span className="class">{account.total_cards_distinct} de {totalCatalog} cartas</span>
            <span className="class">{account.total_boss_cards} Boss · {account.total_mvp_cards} MVP</span>
            <Link
              to={`/cards/${account.account_id}`}
              className="ranking-book-link"
              aria-label={`Abrir libro de cartas de ${account.userid}`}
            >
              Libro
            </Link>
          </div>
        ))}
      </div>
    );
  };

  const renderLoginRanking = () => {
    if (!rankingData?.accounts) return null;
    const sortedAccounts = [...rankingData.accounts]
      .filter(account => !['admin', 'gamemaster'].includes(account.userid.toLowerCase()))
      .sort((a, b) => b.logincount - a.logincount)
      .slice(0, 10)
      .filter(account => account.logincount > 0);

    return (
      <div className="ranking-list">
        <h3>Conteo de Logins</h3>
        {sortedAccounts.map((account, index) => (
          <div key={account.account_id} className="ranking-item">
            <span className="rank">{index + 1}</span>
            <span className="name">{toTitleCase(account.userid)}</span>
            <span className="value">{formatNumber(account.logincount)} veces</span>
          </div>
        ))}
      </div>
    );
  };

  const renderFameRanking = () => {
    // get characters with fame > 0
    const characters = rankingData?.characters.filter(char => char.fame > 0).sort((a, b) => b.fame - a.fame) || [];
    // separate by class
    const byClass = characters.reduce((acc, char) => {
      const className = formatClassName(char.class || -1);
      acc[className] = [...(acc[className] || []), char];
      return acc;
    }, {} as Record<string, Character[]>);
    // sort by fame
    const sortedCharacters = Object.entries(byClass).map(([className, characters]) => {
      return {
        className,
        characters: characters.sort((a, b) => b.fame - a.fame)
      };
    });
    // render by class
    return sortedCharacters.map(({ className, characters }) => {
      if (characters.length === 0) return null;

      return (
        <div key={className} className="ranking-list">
          <h3>Fama como {className}</h3>
          {characters.map((char, index) => (

            <div key={char.name} className="ranking-item">
              <span className="rank">{index + 1}</span>

              <span className="name">{toTitleCase(char.name)} ({toTitleCase(char.userid)})</span>
              <span className="value">{formatNumber(char.fame)} Puntos</span>
            </div>
          ))}
        </div>
      );
    });
  };

  const renderBaseExpRanking = () => {
    if (!rankingData?.characters) return null;
    const sortedCharacters = [...rankingData.characters]
      .filter(char => !['admin', 'gamemaster'].includes(char.userid.toLowerCase()))
      .sort((a, b) => b.base_exp - a.base_exp)
      .slice(0, 10)
      .filter(char => char.base_exp > 0);

    return (
      <div className="ranking-list">
        <h3>Experiencia y Nivel</h3>
        {sortedCharacters.map((char, index) => (
          <div key={char.name} className="ranking-item">
            <span className="rank">{index + 1}</span>
            <span className="name">{toTitleCase(char.name)} ({toTitleCase(char.userid)})</span>
            <span className="class">{formatClassName(char.class || -1)}</span>
            <span className="level">Nivel {char.base_level}</span>
            <span className="value">{formatNumber(char.base_exp)}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderMvpRanking = () => {
    if (!rankingData?.mvps) return null;
    const sortedCharacters = rankingData.mvps
      .filter(char => !['admin', 'gamemaster'].includes(char.userid.toLowerCase()))
      .filter(char => char.kills > 0 || char.assistances > 0)
      .slice(0, 10);

    const openMvpDetail = async (char: MvpCharacter) => {
      setMvpDetailChar(char);
      setMvpDetail(null);
      setMvpDetailError(null);
      setMvpDetailLoading(true);
      try {
        setMvpDetail(await apiClient.rankingsMvpDetail(char.char_id));
      } catch (error) {
        setMvpDetailError(error instanceof Error ? error.message : 'Error al cargar el registro');
      } finally {
        setMvpDetailLoading(false);
      }
    };

    return (
      <div className="ranking-list">
        <h3>MVPs cazados</h3>
        {sortedCharacters.map((char, index) => (
          <div
            key={char.char_id}
            className="ranking-item is-clickable"
            role="button"
            tabIndex={0}
            onClick={() => openMvpDetail(char)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openMvpDetail(char);
              }
            }}
          >
            <span className="rank">{index + 1}</span>
            <span className="name">{toTitleCase(char.name)} ({toTitleCase(char.userid)})</span>
            <span className="class">{formatClassName(char.class || -1)}</span>
            <span className="value">{formatNumber(char.kills)} golpes</span>
            <span className="class">{formatNumber(char.assistances)} asistencias</span>
          </div>
        ))}
      </div>
    );
  };

  const closeMvpDetail = () => {
    setMvpDetailChar(null);
    setMvpDetail(null);
    setMvpDetailError(null);
    setMvpDetailLoading(false);
  };

  return (
    <div className="rankings">
      <Header />
      <div className="rankings-container">
        <div className="rankings-nav">
          {RANKING_TABS.map((tab) => (
            <button
              key={tab.id}
              className={activeTab === tab.id ? 'active' : ''}
              onClick={() => setSearchParams({ tab: tab.id }, { replace: true })}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rankings-content">
          {loading ? (
            <div className="loading">Cargando rankings...</div>
          ) : (
            <>
              {activeTab === 'zeny' && renderZenyRanking()}
              {activeTab === 'cards' && renderCardsRanking()}
              {activeTab === 'login' && renderLoginRanking()}
              {activeTab === 'fame' && renderFameRanking()}
              {activeTab === 'exp' && renderBaseExpRanking()}
              {activeTab === 'mvp' && renderMvpRanking()}
              {activeTab === 'endless' && <EndlessRanking formatClassName={formatClassName} />}
            </>
          )}
        </div>
      </div>
      <Footer />

      {mvpDetailChar && (
        <div className="mvp-detail-backdrop" onClick={closeMvpDetail}>
          <div
            className="mvp-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Registro de MVPs de ${toTitleCase(mvpDetailChar.name)}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="mvp-detail-close"
              onClick={closeMvpDetail}
              aria-label="Cerrar"
            >
              ×
            </button>
            <h3>{toTitleCase(mvpDetailChar.name)}</h3>
            <p className="mvp-detail-subtitle">Registro de MVPs cazados</p>

            {mvpDetailLoading && <div className="mvp-detail-state">Cargando registro...</div>}
            {mvpDetailError && <div className="mvp-detail-state">{mvpDetailError}</div>}

            {!mvpDetailLoading && !mvpDetailError && mvpDetail && mvpDetail.entries.length === 0 && (
              <div className="mvp-detail-state">Sin registros de MVPs.</div>
            )}

            {!mvpDetailLoading && !mvpDetailError && mvpDetail && mvpDetail.entries.length > 0 && (
              <div className="mvp-detail-list">
                {mvpDetail.entries.map((entry) => (
                  <div key={entry.mobId} className="mvp-detail-item">
                    <span className="mvp-detail-name">{entry.name}</span>
                    <span className="mvp-detail-value">{formatNumber(entry.kills)} golpes</span>
                    <span className="mvp-detail-supp">{formatNumber(entry.assistances)} asistencias</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Rankings; 