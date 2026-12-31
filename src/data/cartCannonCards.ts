import type { ParsedCard } from '../api/skillCardMods';

/** Cartas con bonuses que afectan Cart Cannon. Lista fija del item_db. */
export const CART_CANNON_CARDS: ParsedCard[] = [
  {
    "id": 300551,
    "name": "A-ji & Geffen",
    "group": "race",
    "summary": "Raza Plant +10%",
    "conditional": false,
    "mods": {
      "race": {
        "Plant": 10
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4140,
    "name": "Abysmal Knight Card",
    "group": "class",
    "summary": "Clase Boss +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "Boss": 25
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300447,
    "name": "Aferde Card",
    "group": "ranged",
    "summary": "Distancia +6%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 6,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27197,
    "name": "Agnes Lugenburg Card",
    "group": "size",
    "summary": "Tamaño Small +15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Small": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4601,
    "name": "Amdarais Card",
    "group": "class",
    "summary": "Clase All +15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 15
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4062,
    "name": "Anacondaq Card",
    "group": "element",
    "summary": "Elemento Poison +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Poison": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27127,
    "name": "Ancient King Groza Card",
    "group": "race",
    "summary": "Raza All +10% · Raza DemiHuman +50% · Raza Dragon +50%",
    "conditional": false,
    "mods": {
      "race": {
        "All": 10,
        "DemiHuman": 50,
        "Dragon": 50
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300274,
    "name": "Anger of Thanatos Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 4443,
    "name": "Aqua Elemental Card",
    "group": "element",
    "summary": "Elemento Water +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Water": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4094,
    "name": "Archer Skeleton Card",
    "group": "ranged",
    "summary": "Distancia +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300177,
    "name": "Arena Arhi Card",
    "group": "size",
    "summary": "Tamaño All +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "All": 5
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300184,
    "name": "Arena Blut Hase Card",
    "group": "ranged",
    "summary": "Distancia +7% · ATK +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 7,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 300185,
    "name": "Arena Kuro Akuma Card",
    "group": "ranged",
    "summary": "Distancia +8%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 8,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300187,
    "name": "Arena Odoric Card",
    "group": "ranged",
    "summary": "Distancia +7%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 7,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300102,
    "name": "Bath Manager Card",
    "group": "skill",
    "summary": "Cart Cannon +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 10
    }
  },
  {
    "id": 4466,
    "name": "Beholder Master Card",
    "group": "ranged",
    "summary": "Distancia +3%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 3,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4627,
    "name": "Big Bell Card",
    "group": "race",
    "summary": "Raza Formless +10% · Raza Demon +10%",
    "conditional": false,
    "mods": {
      "race": {
        "Formless": 10,
        "Demon": 10
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4636,
    "name": "Bijou Card",
    "group": "class",
    "summary": "Clase All +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300017,
    "name": "Black Acidus Card",
    "group": "element",
    "summary": "Elemento Dark +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Dark": 25
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27256,
    "name": "Blut Haase Card",
    "group": "ranged",
    "summary": "Distancia +5% · ATK +3%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 5,
      "atkRate": 3,
      "skillAtk": 0
    }
  },
  {
    "id": 27126,
    "name": "Boitata Card",
    "group": "race",
    "summary": "Raza Brute +40% · Raza Player_Doram +40% · Raza Insect +40% · Elemento Wind +40% · Elemento Earth +40%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 40,
        "Player_Doram": 40,
        "Insect": 40
      },
      "size": {},
      "element": {
        "Wind": 40,
        "Earth": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300020,
    "name": "Bone Acidus Card",
    "group": "race",
    "summary": "Raza Brute +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300021,
    "name": "Bone Detardeurus Card",
    "group": "race",
    "summary": "Raza Undead +40% · Raza Dragon +40% · Elemento Ghost +40% · Elemento Undead +40%",
    "conditional": false,
    "mods": {
      "race": {
        "Undead": 40,
        "Dragon": 40
      },
      "size": {},
      "element": {
        "Ghost": 40,
        "Undead": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300019,
    "name": "Bone Ferus Card",
    "group": "race",
    "summary": "Raza Dragon +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Dragon": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300280,
    "name": "Broken Memory of Thanatos Card",
    "group": "race",
    "summary": "Raza Demon +40% · Raza DemiHuman +40%",
    "conditional": false,
    "mods": {
      "race": {
        "Demon": 40,
        "DemiHuman": 40
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300241,
    "name": "Brutal Murderer Card",
    "group": "size",
    "summary": "Tamaño Medium +40%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {
        "Medium": 40
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300441,
    "name": "Burning Night Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 4519,
    "name": "Butoijo Card",
    "group": "race",
    "summary": "Raza Angel +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Angel": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4426,
    "name": "Byorgue Card",
    "group": "class",
    "summary": "Clase All +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4063,
    "name": "Caramel Card",
    "group": "race",
    "summary": "Raza Insect +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Insect": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4447,
    "name": "Centipede Card",
    "group": "element",
    "summary": "Elemento Poison +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Poison": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27334,
    "name": "Chaos Baphomet Card",
    "group": "atk",
    "summary": "ATK +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 25,
      "skillAtk": 0
    }
  },
  {
    "id": 27339,
    "name": "Chaos Ghostring Card",
    "group": "size",
    "summary": "Tamaño Small +25% · Tamaño Large +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Small": 25,
        "Large": 25
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27355,
    "name": "Contaminated Raydric Archer Card",
    "group": "ranged",
    "summary": "Distancia +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27354,
    "name": "Contaminated Raydric Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 27361,
    "name": "Contaminated Wanderer Card",
    "group": "size",
    "summary": "Tamaño Large +30% · Tamaño Medium +30%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Large": 30,
        "Medium": 30
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4448,
    "name": "Cornus Card",
    "group": "element",
    "summary": "Elemento Holy +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Holy": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27329,
    "name": "Curse Eater King Card",
    "group": "element",
    "summary": "Elemento Fire +40%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Fire": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27387,
    "name": "Cursed Raydric Archer Card",
    "group": "race",
    "summary": "Raza Demon +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Demon": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27386,
    "name": "Cursed Raydric Card",
    "group": "race",
    "summary": "Raza Undead +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Undead": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 31021,
    "name": "Dancing Marionette Card",
    "group": "atk",
    "summary": "ATK +-3%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": -3,
      "skillAtk": 0
    }
  },
  {
    "id": 4449,
    "name": "Dark Shadow Card",
    "group": "element",
    "summary": "Elemento Dark +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Dark": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300444,
    "name": "Deadween Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 300142,
    "name": "Deep Sea Deviace Card",
    "group": "race",
    "summary": "Raza Fish +10% · Elemento Water +10%",
    "conditional": true,
    "mods": {
      "race": {
        "Fish": 10
      },
      "size": {},
      "element": {
        "Water": 10
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300151,
    "name": "Deep Sea Kraken Card",
    "group": "ranged",
    "summary": "Distancia +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 25,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300148,
    "name": "Deep Sea Strouf Card",
    "group": "element",
    "summary": "Elemento Water +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Water": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4082,
    "name": "Desert Wolf Card",
    "group": "size",
    "summary": "Tamaño Small +15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Small": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27321,
    "name": "Despair God Morocc Card",
    "group": "race",
    "summary": "ATK +10% · Raza DemiHuman +30% · Raza Player_Human +30% · Raza Angel +30%",
    "conditional": false,
    "mods": {
      "race": {
        "DemiHuman": 30,
        "Player_Human": 30,
        "Angel": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 4125,
    "name": "Deviace Card",
    "group": "race",
    "summary": "Raza DemiHuman +7% · Raza Player_Human +7% · Raza Brute +7% · Raza Player_Doram +7% · Raza Plant +7% · Raza Insect +7%",
    "conditional": false,
    "mods": {
      "race": {
        "DemiHuman": 7,
        "Player_Human": 7,
        "Brute": 7,
        "Player_Doram": 7,
        "Plant": 7,
        "Insect": 7
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300232,
    "name": "Diligent Andre Larva Card",
    "group": "race",
    "summary": "Raza Insect +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Insect": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300234,
    "name": "Diligent Piere Card",
    "group": "ignoreDef",
    "summary": "Ignora DEF Plant 15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {
        "Plant": 15
      },
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300231,
    "name": "Diligent Soldier Andre Card",
    "group": "size",
    "summary": "Tamaño Small +20% · Tamaño Medium +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Small": 20,
        "Medium": 20
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300244,
    "name": "Disguiser Card",
    "group": "ranged",
    "summary": "Distancia +3%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 3,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27312,
    "name": "Dolor Card",
    "group": "race",
    "summary": "Raza Demon +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Demon": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300250,
    "name": "Dolorian Card",
    "group": "race",
    "summary": "Raza Demon +20%",
    "conditional": true,
    "mods": {
      "race": {
        "Demon": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4444,
    "name": "Draco Card",
    "group": "element",
    "summary": "Elemento Earth +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Earth": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4069,
    "name": "Drainliar Card",
    "group": "element",
    "summary": "Elemento Water +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Water": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4118,
    "name": "Earth Petite Card",
    "group": "race",
    "summary": "Raza Dragon +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Dragon": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27175,
    "name": "Elite Scimitar Buffalo Bandit Card",
    "group": "size",
    "summary": "Tamaño Small +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Small": 10
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300270,
    "name": "Empathizer Card",
    "group": "ranged",
    "summary": "Distancia +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4583,
    "name": "Engkanto Card",
    "group": "element",
    "summary": "Elemento Poison +30% · Ignora DEF Plant 30%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Poison": 30
      },
      "mobClass": {},
      "ignoreDefRace": {
        "Plant": 30
      },
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4547,
    "name": "Enhanced Byorgue Card",
    "group": "class",
    "summary": "Clase All +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27009,
    "name": "Evil Eye of Amdarais Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 27265,
    "name": "Evil Fanatic Card",
    "group": "element",
    "summary": "Elemento Dark +30% · Elemento Undead +30% · Elemento Holy +-30% · Elemento Fire +-30%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Dark": 30,
        "Undead": 30,
        "Holy": -30,
        "Fire": -30
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27237,
    "name": "Face Worm Queen Card (jRO)",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 300471,
    "name": "Fallen Angel Slug Card",
    "group": "race",
    "summary": "Raza Demon +25% · Raza Brute +25% · Elemento Water +25% · Elemento Dark +25%",
    "conditional": false,
    "mods": {
      "race": {
        "Demon": 25,
        "Brute": 25
      },
      "size": {},
      "element": {
        "Water": 25,
        "Dark": 25
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27029,
    "name": "Fire Golem Card",
    "group": "element",
    "summary": "Elemento Fire +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Fire": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300213,
    "name": "Fire Spark Card",
    "group": "element",
    "summary": "Elemento Fire +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Fire": 10
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4080,
    "name": "Flora Card",
    "group": "race",
    "summary": "Raza Fish +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Fish": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27088,
    "name": "Furious Hero Card",
    "group": "atk",
    "summary": "ATK +2%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 2,
      "skillAtk": 0
    }
  },
  {
    "id": 300445,
    "name": "Gaia Pol Card",
    "group": "race",
    "summary": "Raza Plant +40% · Raza DemiHuman +40% · Elemento Neutral +40% · Elemento Earth +40%",
    "conditional": false,
    "mods": {
      "race": {
        "Plant": 40,
        "DemiHuman": 40
      },
      "size": {},
      "element": {
        "Neutral": 40,
        "Earth": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4423,
    "name": "Galion Card",
    "group": "element",
    "summary": "Elemento Water +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Water": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300240,
    "name": "Gan Ceann Card",
    "group": "size",
    "summary": "Tamaño Large +40%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {
        "Large": 40
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4681,
    "name": "Genetic Flamel Card",
    "group": "race",
    "summary": "Raza All +15%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27065,
    "name": "Genetic Flamel(MVP) Card",
    "group": "atk",
    "summary": "ATK +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 15,
      "skillAtk": 0
    }
  },
  {
    "id": 300242,
    "name": "Ghost Cube Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 300249,
    "name": "Giant Caput Card",
    "group": "race",
    "summary": "Raza Formless +20%",
    "conditional": true,
    "mods": {
      "race": {
        "Formless": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4408,
    "name": "Gloom Under Night Card",
    "group": "race",
    "summary": "Raza Angel +40% · Raza Demon +40% · Elemento Holy +40% · Elemento Dark +40%",
    "conditional": false,
    "mods": {
      "race": {
        "Angel": 40,
        "Demon": 40
      },
      "size": {},
      "element": {
        "Holy": 40,
        "Dark": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4060,
    "name": "Goblin Card",
    "group": "race",
    "summary": "Raza Brute +20% · Raza Player_Doram +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 20,
        "Player_Doram": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300297,
    "name": "Goblin King Card",
    "group": "race",
    "summary": "ATK +10% · Raza Brute +35%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 35
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 4155,
    "name": "Goblin Leader Card",
    "group": "race",
    "summary": "Raza Goblin +30%",
    "conditional": false,
    "mods": {
      "race": {
        "Goblin": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300457,
    "name": "Gray Icewind Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 300088,
    "name": "Greater Broken Gardener Beta Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 300082,
    "name": "Greater Research Assistant Bot Card",
    "group": "ranged",
    "summary": "Distancia +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27327,
    "name": "Grim Reaper Ankou Card",
    "group": "atk",
    "summary": "ATK +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 25,
      "skillAtk": 0
    }
  },
  {
    "id": 4674,
    "name": "Guillotine Cross Eremes Card",
    "group": "race",
    "summary": "Raza All +15%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27058,
    "name": "Guillotine Cross Eremes(MVP) Card",
    "group": "atk",
    "summary": "ATK +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 15,
      "skillAtk": 0
    }
  },
  {
    "id": 300443,
    "name": "Hardrock Titan Card",
    "group": "element",
    "summary": "ATK +5% · Elemento Earth +17%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Earth": 17
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 4035,
    "name": "Hydra Card",
    "group": "race",
    "summary": "Raza DemiHuman +20% · Raza Player_Human +20%",
    "conditional": false,
    "mods": {
      "race": {
        "DemiHuman": 20,
        "Player_Human": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 31024,
    "name": "Immortal Cursed Knight Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 300014,
    "name": "Ingrid Card",
    "group": "atk",
    "summary": "ATK +-15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": -15,
      "skillAtk": 0
    }
  },
  {
    "id": 27258,
    "name": "Ipodus Card",
    "group": "atk",
    "summary": "ATK +3%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 3,
      "skillAtk": 0
    }
  },
  {
    "id": 300007,
    "name": "Jeweled Ungoliant Card",
    "group": "race",
    "summary": "Raza Formless +40% · Raza Plant +40% · Elemento Fire +40% · Elemento Water +40%",
    "conditional": false,
    "mods": {
      "race": {
        "Formless": 40,
        "Plant": 40
      },
      "size": {},
      "element": {
        "Fire": 40,
        "Water": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300466,
    "name": "Jormungandr Sanctuary Cleaner Card",
    "group": "ranged",
    "summary": "Distancia +20%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 20,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300465,
    "name": "Jormungandr Sanctuary Guardian Card",
    "group": "ranged",
    "summary": "Distancia +10% · Elemento Water +25% · Elemento Wind +25% · Elemento Earth +25% · Elemento Fire +25%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Water": 25,
        "Wind": 25,
        "Earth": 25,
        "Fire": 25
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27198,
    "name": "Juergen Wigner Card",
    "group": "race",
    "summary": "Raza Brute +15% · Raza Player_Doram +15%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 15,
        "Player_Doram": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4065,
    "name": "Kaho Card",
    "group": "element",
    "summary": "Elemento Earth +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Earth": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27184,
    "name": "Knight Sakray Card",
    "group": "race",
    "summary": "Raza Demon +30% · Raza Undead +30%",
    "conditional": false,
    "mods": {
      "race": {
        "Demon": 30,
        "Undead": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4434,
    "name": "Knocker Card",
    "group": "race",
    "summary": "Raza Formless +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Formless": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4291,
    "name": "Kobold Leader Card",
    "group": "race",
    "summary": "Raza Kobold +30%",
    "conditional": false,
    "mods": {
      "race": {
        "Kobold": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4419,
    "name": "Ktullanux Card",
    "group": "element",
    "summary": "Elemento Fire +50%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Fire": 50
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27257,
    "name": "Kuro Akuma Card",
    "group": "ranged",
    "summary": "Distancia +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 5,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27031,
    "name": "Labyrinth Baphomet card",
    "group": "class",
    "summary": "Clase All +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27301,
    "name": "Labyrinth Doppelganger Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 27032,
    "name": "Labyrinth Dracula Card",
    "group": "class",
    "summary": "Clase All +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4184,
    "name": "Lava Golem Card",
    "group": "race",
    "summary": "Raza Golem +30%",
    "conditional": false,
    "mods": {
      "race": {
        "Golem": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300363,
    "name": "Limacina Card",
    "group": "ranged",
    "summary": "Distancia +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 5,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4445,
    "name": "Luciola Vespa Card",
    "group": "element",
    "summary": "Elemento Wind +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Wind": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4432,
    "name": "Magmaring Card",
    "group": "element",
    "summary": "Elemento Earth +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Earth": 10
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4030,
    "name": "Mandragora Card",
    "group": "element",
    "summary": "Elemento Wind +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Wind": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4202,
    "name": "Mao Guai Card",
    "group": "element",
    "summary": "Elemento Ghost +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Ghost": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27061,
    "name": "Mechanic Harword(MVP) Card",
    "group": "atk",
    "summary": "ATK +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 15,
      "skillAtk": 0
    }
  },
  {
    "id": 4677,
    "name": "Mechanic Howard Card",
    "group": "race",
    "summary": "Raza All +15%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27288,
    "name": "Miner Pitman Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 4126,
    "name": "Minorous Card",
    "group": "size",
    "summary": "Tamaño Large +15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Large": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4655,
    "name": "Nightmare Minotaur Card",
    "group": "race",
    "summary": "Raza Brute +10% · Raza Undead +10%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 10,
        "Undead": 10
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27260,
    "name": "Odoric Card",
    "group": "ranged",
    "summary": "Distancia +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 5,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4255,
    "name": "Orc Lady Card",
    "group": "race",
    "summary": "Raza Orc +30%",
    "conditional": false,
    "mods": {
      "race": {
        "Orc": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4085,
    "name": "Orc Skeleton Card",
    "group": "element",
    "summary": "Elemento Holy +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Holy": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4007,
    "name": "Pecopeco Egg Card",
    "group": "race",
    "summary": "Raza Formless +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Formless": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27107,
    "name": "Playing Pere Card",
    "group": "element",
    "summary": "Elemento Neutral +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Neutral": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300130,
    "name": "Poe Richard Card",
    "group": "race",
    "summary": "Raza Plant +15%",
    "conditional": false,
    "mods": {
      "race": {
        "Plant": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300001,
    "name": "Poisonous Card",
    "group": "element",
    "summary": "Elemento Poison +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Poison": 25
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4514,
    "name": "Pom Spider Card",
    "group": "race",
    "summary": "Raza Undead +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Undead": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300446,
    "name": "Punch Bug Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 300015,
    "name": "Purple Ferus Card",
    "group": "atk",
    "summary": "ATK +3%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 3,
      "skillAtk": 0
    }
  },
  {
    "id": 4507,
    "name": "Queen Scaraba Card",
    "group": "race",
    "summary": "Raza SCARABA +30%",
    "conditional": false,
    "mods": {
      "race": {
        "SCARABA": 30
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27319,
    "name": "R48-85-BESTIA Card",
    "group": "element",
    "summary": "Elemento Poison +40%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Poison": 40
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4436,
    "name": "Ragged Zombie Card",
    "group": "race",
    "summary": "Raza DemiHuman +1% · Raza Player_Human +1%",
    "conditional": false,
    "mods": {
      "race": {
        "DemiHuman": 1,
        "Player_Human": 1
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4407,
    "name": "Randgris Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 27060,
    "name": "Ranger Shecil(MVP) Card",
    "group": "ranged",
    "summary": "Distancia +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 15,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4602,
    "name": "Realized Amdarais Card",
    "group": "class",
    "summary": "Clase All +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 20
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300487,
    "name": "Rebellion Elena Volkova Card",
    "group": "size",
    "summary": "Tamaño Small +15% · Tamaño Large +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {
        "Small": 15,
        "Large": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300491,
    "name": "Rebellion Est Loveroy Card",
    "group": "ranged",
    "summary": "Distancia +10% · Tamaño Small +15% · Tamaño Large +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {
        "Small": 15,
        "Large": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300493,
    "name": "Rebellion Gony Card",
    "group": "ranged",
    "summary": "Distancia +10% · Raza Formless +15% · Raza DemiHuman +15% · Raza Player_Human +15%",
    "conditional": true,
    "mods": {
      "race": {
        "Formless": 15,
        "DemiHuman": 15,
        "Player_Human": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 10,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300489,
    "name": "Rebellion Lookie Card",
    "group": "race",
    "summary": "Raza Formless +15% · Raza DemiHuman +15% · Raza Player_Human +15%",
    "conditional": true,
    "mods": {
      "race": {
        "Formless": 15,
        "DemiHuman": 15,
        "Player_Human": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300607,
    "name": "Rebellion Ridsh Card",
    "group": "ranged",
    "summary": "Distancia +3%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 3,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300013,
    "name": "Reginleif Card",
    "group": "atk",
    "summary": "ATK +30%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 30,
      "skillAtk": 0
    }
  },
  {
    "id": 300263,
    "name": "Rekenber Guard Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 300264,
    "name": "Rekenber Senior Guard Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 27171,
    "name": "Revolver Buffalo Bandit Card",
    "group": "atk",
    "summary": "ATK +4%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 4,
      "skillAtk": 0
    }
  },
  {
    "id": 300170,
    "name": "Rotten Wood Card",
    "group": "race",
    "summary": "Raza Insect +10%",
    "conditional": false,
    "mods": {
      "race": {
        "Insect": 10
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4422,
    "name": "Roween Card",
    "group": "element",
    "summary": "Elemento Water +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Water": 10
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4680,
    "name": "Royal Guard Randel Card",
    "group": "race",
    "summary": "Raza All +10%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 10
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27064,
    "name": "Royal Guard Randel(MVP) Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 4679,
    "name": "Rune Knight Seyren Card",
    "group": "race",
    "summary": "Raza All +15%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27063,
    "name": "Rune Knight Seyren(MVP) Card",
    "group": "atk",
    "summary": "ATK +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 15,
      "skillAtk": 0
    }
  },
  {
    "id": 300474,
    "name": "Sanctuary Cleaning Chief Card",
    "group": "class",
    "summary": "Clase Boss +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "Boss": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4005,
    "name": "Santa Poring Card",
    "group": "element",
    "summary": "Elemento Dark +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Dark": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4068,
    "name": "Scorpion Card",
    "group": "race",
    "summary": "Raza Plant +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Plant": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4130,
    "name": "Scorpion King Card",
    "group": "element",
    "summary": "Elemento Undead +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Undead": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300195,
    "name": "Sealed Boitata Card",
    "group": "race",
    "summary": "Raza Insect +30% · Raza Brute +30% · Raza Player_Doram +30% · Elemento Earth +30% · Elemento Wind +30%",
    "conditional": true,
    "mods": {
      "race": {
        "Insect": 30,
        "Brute": 30,
        "Player_Doram": 30
      },
      "size": {},
      "element": {
        "Earth": 30,
        "Wind": 30
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27209,
    "name": "Sealed Queen Scaraba Card",
    "group": "race",
    "summary": "Raza SCARABA +40%",
    "conditional": true,
    "mods": {
      "race": {
        "SCARABA": 40
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300203,
    "name": "Sealed Rigid Muspellskoll Card",
    "group": "class",
    "summary": "Clase Normal +-30%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "Normal": -30
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4682,
    "name": "Shadow Chaser Gertie Card",
    "group": "race",
    "summary": "Raza All +5%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27066,
    "name": "Shadow Chaser Gertie(MVP) Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 300018,
    "name": "Silver Acidus Card",
    "group": "element",
    "summary": "Elemento Holy +25%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Holy": 25
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4092,
    "name": "Skel Worker Card",
    "group": "size",
    "summary": "Tamaño Medium +15%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Medium": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300468,
    "name": "Snow Rabbit Slug Card",
    "group": "ranged",
    "summary": "Distancia +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 15,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300473,
    "name": "Snowstorm Angel Card",
    "group": "class",
    "summary": "Clase Boss +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "Boss": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4111,
    "name": "Strouf Card",
    "group": "race",
    "summary": "Raza Demon +20%",
    "conditional": false,
    "mods": {
      "race": {
        "Demon": 20
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4672,
    "name": "Sura Chen Card",
    "group": "race",
    "summary": "Raza All +10%",
    "conditional": true,
    "mods": {
      "race": {
        "All": 10
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27056,
    "name": "Sura Chen(MVP) Card",
    "group": "atk",
    "summary": "ATK +10%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 10,
      "skillAtk": 0
    }
  },
  {
    "id": 27020,
    "name": "T W O Card",
    "group": "class",
    "summary": "Clase All +10%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 10
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27089,
    "name": "T W O Card",
    "group": "ignoreDef",
    "summary": "Ignora DEF All 50%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {
        "All": 50
      },
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4639,
    "name": "Taffy Card",
    "group": "class",
    "summary": "Clase All +1%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {
        "All": 1
      },
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4442,
    "name": "Tatacho Card",
    "group": "element",
    "summary": "Elemento Neutral +5%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Neutral": 5
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300449,
    "name": "Timbers Card",
    "group": "ranged",
    "summary": "Distancia +6%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 6,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4305,
    "name": "Turtle General Card",
    "group": "atk",
    "summary": "ATK +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 20,
      "skillAtk": 0
    }
  },
  {
    "id": 300377,
    "name": "Ultra Limacina Card",
    "group": "atk",
    "summary": "ATK +5%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 5,
      "skillAtk": 0
    }
  },
  {
    "id": 4049,
    "name": "Vadon Card",
    "group": "element",
    "summary": "Elemento Fire +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {},
      "element": {
        "Fire": 20
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27313,
    "name": "Variant Dolor Card",
    "group": "size",
    "summary": "Tamaño Large +15%",
    "conditional": true,
    "mods": {
      "race": {},
      "size": {
        "Large": 15
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27317,
    "name": "Variant Twin Caput Card",
    "group": "race",
    "summary": "Raza Formless +5%",
    "conditional": false,
    "mods": {
      "race": {
        "Formless": 5
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27314,
    "name": "Venenum Card",
    "group": "race",
    "summary": "Raza Brute +15% · Raza Player_Doram +15%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 15,
        "Player_Doram": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 27143,
    "name": "Venom Kimera Card",
    "group": "race",
    "summary": "Raza Brute +50% · Raza Insect +50% · Elemento Earth +50% · Elemento Poison +50%",
    "conditional": false,
    "mods": {
      "race": {
        "Brute": 50,
        "Insect": 50
      },
      "size": {},
      "element": {
        "Earth": 50,
        "Poison": 50
      },
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4608,
    "name": "White Knight Card",
    "group": "size",
    "summary": "Tamaño Medium +20% · Tamaño Large +20%",
    "conditional": false,
    "mods": {
      "race": {},
      "size": {
        "Medium": 20,
        "Large": 20
      },
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 300128,
    "name": "Wolf Lugenburg Card",
    "group": "race",
    "summary": "Raza Insect +15%",
    "conditional": false,
    "mods": {
      "race": {
        "Insect": 15
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  },
  {
    "id": 4435,
    "name": "Zombie Slaughter Card",
    "group": "race",
    "summary": "Raza DemiHuman +1% · Raza Player_Human +1%",
    "conditional": false,
    "mods": {
      "race": {
        "DemiHuman": 1,
        "Player_Human": 1
      },
      "size": {},
      "element": {},
      "mobClass": {},
      "ignoreDefRace": {},
      "longAtkRate": 0,
      "atkRate": 0,
      "skillAtk": 0
    }
  }
];
