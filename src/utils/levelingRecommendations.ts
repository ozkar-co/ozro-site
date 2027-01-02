import { mapDetailHref } from '../api/databaseMappers';
import { bountyBoards } from '../data/bounties';
import { edenBrackets, edenHeadquarters, type EdenMissionKind } from '../data/edenGroup';
import { junoExaminers } from '../data/junoMonsterSociety';
import type { ExpTrack } from '../data/playerExpTables';
import { repeatableQuests } from '../data/repeatables';
import {
  formatLevelRange,
  formatQuestPercent,
  questLevelPercent,
} from './questLevelPercent';

export const RECOMMENDATIONS_PER_TYPE = 3;

export type HuntTypeId = 'bounty' | 'repeatable' | 'juno' | 'eden';

export interface HuntCandidate {
  id: string;
  type: HuntTypeId;
  title: string;
  place: string;
  detail: string;
  rangeLabel: string;
  baseExp: number;
  jobExp: number;
  percent: number;
  mapHref?: string;
}

export interface HuntRecommendationGroup {
  type: HuntTypeId;
  label: string;
  catalogHref: string;
  catalogLabel: string;
  available: number;
  picks: HuntCandidate[];
  /** Missions left out that show the same % as the last pick. */
  tiedWithLast: number;
}

const EDEN_KIND_LABEL: Record<EdenMissionKind, string> = {
  hunt: 'Caza',
  collect: 'Recolección',
  delivery: 'Entrega',
  other: 'Otra',
};

const EDEN_KIND_ORDER: Record<EdenMissionKind, number> = {
  hunt: 0,
  collect: 1,
  delivery: 2,
  other: 3,
};

type RankedCandidate = HuntCandidate & {
  kindOrder: number;
};

function compareCandidates(a: RankedCandidate, b: RankedCandidate): number {
  if (b.percent !== a.percent) return b.percent - a.percent;
  if (b.baseExp !== a.baseExp) return b.baseExp - a.baseExp;
  if (a.kindOrder !== b.kindOrder) return a.kindOrder - b.kindOrder;
  return a.title.localeCompare(b.title, 'es');
}

function rankGroup(
  type: HuntTypeId,
  label: string,
  catalogHref: string,
  catalogLabel: string,
  candidates: RankedCandidate[],
  limit: number,
): HuntRecommendationGroup {
  const ranked = [...candidates].sort(compareCandidates);
  const picks = ranked.slice(0, limit);
  const last = picks[picks.length - 1];
  const tiedWithLast = last
    ? ranked
        .slice(limit)
        .filter(
          (entry) =>
            formatQuestPercent(entry.percent) === formatQuestPercent(last.percent),
        ).length
    : 0;

  return {
    type,
    label,
    catalogHref,
    catalogLabel,
    available: ranked.length,
    picks,
    tiedWithLast,
  };
}

function candidatePercent(
  baseExp: number,
  level: number,
  minLevel: number,
  maxLevel: number | null,
  track: ExpTrack,
): number | null {
  return questLevelPercent({
    expReward: baseExp,
    level,
    minLevel,
    maxLevel,
    track,
  });
}

function bountyCandidates(level: number, track: ExpTrack): RankedCandidate[] {
  const rows: RankedCandidate[] = [];
  for (const city of bountyBoards) {
    for (const board of city.boards) {
      const maxLevel = board.maxLevel > 0 ? board.maxLevel : null;
      for (const monster of board.monsters) {
        const percent = candidatePercent(
          monster.baseExp,
          level,
          board.minLevel,
          maxLevel,
          track,
        );
        if (percent == null) continue;
        rows.push({
          id: `bounty-${monster.questId}`,
          type: 'bounty',
          title: monster.name,
          place: city.city,
          detail: '150 kills',
          rangeLabel: formatLevelRange(board.minLevel, maxLevel),
          baseExp: monster.baseExp,
          jobExp: monster.jobExp,
          percent,
          kindOrder: 0,
        });
      }
    }
  }
  return rows;
}

function repeatableCandidates(level: number, track: ExpTrack): RankedCandidate[] {
  const rows: RankedCandidate[] = [];
  for (const quest of repeatableQuests) {
    const percent = candidatePercent(
      quest.baseExp,
      level,
      quest.minLevel,
      quest.maxLevel,
      track,
    );
    if (percent == null) continue;
    rows.push({
      id: `repeatable-${quest.npcId}-${quest.monster}`,
      type: 'repeatable',
      title: quest.monster,
      place: `${quest.npc} · ${quest.map}`,
      detail: quest.collect
        ? `${quest.collect.count} ${quest.collect.name} o 50 kills · ${quest.npc}`
        : `50 kills · ${quest.npc}`,
      rangeLabel: formatLevelRange(quest.minLevel, quest.maxLevel),
      baseExp: quest.baseExp,
      jobExp: quest.jobExp,
      percent,
      mapHref: mapDetailHref(quest.map, { x: quest.x, y: quest.y }, quest.npcId),
      kindOrder: 0,
    });
  }
  return rows;
}

function junoCandidates(level: number, track: ExpTrack): RankedCandidate[] {
  const rows: RankedCandidate[] = [];
  for (const examiner of junoExaminers) {
    const percent = candidatePercent(
      examiner.baseExp,
      level,
      examiner.minLevel,
      null,
      track,
    );
    if (percent == null) continue;
    const targets =
      examiner.mobs.length > 0
        ? examiner.mobs.join(', ')
        : 'cualquier monstruo del mapa';
    rows.push({
      id: `juno-${examiner.examiner}-${examiner.map}`,
      type: 'juno',
      title: examiner.examiner,
      place: `${examiner.zone} · ${examiner.map}`,
      detail: `${examiner.killCount} kills · ${targets}`,
      rangeLabel: formatLevelRange(examiner.minLevel, null),
      baseExp: examiner.baseExp,
      jobExp: examiner.jobExp,
      percent,
      mapHref: mapDetailHref(examiner.map, { x: examiner.x, y: examiner.y }),
      kindOrder: 0,
    });
  }
  return rows;
}

function edenCandidates(level: number, track: ExpTrack): RankedCandidate[] {
  const bracket = edenBrackets.find(
    (entry) => level >= entry.minLevel && level <= entry.maxLevel,
  );
  if (!bracket) return [];

  const rows: RankedCandidate[] = [];
  for (const mission of bracket.missions) {
    const percent = candidatePercent(
      mission.baseExp,
      level,
      bracket.minLevel,
      bracket.maxLevel,
      track,
    );
    if (percent == null) continue;
    rows.push({
      id: `eden-${mission.questId}`,
      type: 'eden',
      title: mission.title,
      place: mission.zone ?? edenHeadquarters.name,
      detail: `${EDEN_KIND_LABEL[mission.kind]} · ${mission.objective}`,
      rangeLabel: formatLevelRange(bracket.minLevel, bracket.maxLevel),
      baseExp: mission.baseExp,
      jobExp: mission.jobExp,
      percent,
      mapHref: mapDetailHref(bracket.map, { x: bracket.x, y: bracket.y }),
      kindOrder: EDEN_KIND_ORDER[mission.kind],
    });
  }
  return rows;
}

/** Top missions of each hunt system available at `level`, ranked by % of the current bar. */
export function recommendHuntMissions(
  level: number,
  track: ExpTrack,
  limit = RECOMMENDATIONS_PER_TYPE,
): HuntRecommendationGroup[] {
  return [
    rankGroup(
      'bounty',
      'Bounty Boards',
      '/encyclopedia?tab=bounty',
      'Ver todos los tablones',
      bountyCandidates(level, track),
      limit,
    ),
    rankGroup(
      'repeatable',
      'Quests repetibles',
      '/encyclopedia?tab=repeatables',
      'Ver repetibles',
      repeatableCandidates(level, track),
      limit,
    ),
    rankGroup(
      'juno',
      'Sociedad de Monstruos',
      '/encyclopedia?tab=juno-society',
      'Ver examinadores',
      junoCandidates(level, track),
      limit,
    ),
    rankGroup(
      'eden',
      'Grupo Eden',
      '/encyclopedia?tab=eden',
      'Ver tablón Eden',
      edenCandidates(level, track),
      limit,
    ),
  ];
}
