#!/usr/bin/env python3
"""Regenerate src/data/playerExpTables.ts from rAthena db/re/job_exp.yml.

Usage:
  python3 tools/extract_player_exp_tables.py /path/to/rathena/db/re/job_exp.yml
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

FOURTH_JOB_MARKERS = {
    "Dragon_Knight",
    "Meister",
    "Shadow_Cross",
    "Arch_Mage",
    "Cardinal",
    "Windhawk",
    "Imperial_Guard",
    "Biolo",
    "Abyss_Chaser",
    "Elemental_Master",
    "Inquisitor",
    "Troubadour",
    "Trouvere",
    "Sky_Emperor",
    "Soul_Ascetic",
    "Shinkiro",
    "Shiranui",
    "Night_Watch",
    "Hyper_Novice",
    "Spirit_Handler",
    "Sky_Emperor2",
}

BASE_META = [
    ("base_99", "1ª / 2ª clase", "Novice"),
    ("base_99_trans", "Trascendente", "Novice_High"),
    ("base_175", "3ª clase", "Rune_Knight"),
    ("base_200_doram", "Doram", "Summoner"),
]

JOB_META = [
    ("job_novice", "Novice", "Novice"),
    ("job_novice_high", "Novice High", "Novice_High"),
    ("job_1st", "1ª clase", "Swordman"),
    ("job_1st_high", "High 1ª clase", "Swordman_High"),
    ("job_2nd", "2ª clase", "Knight"),
    ("job_2nd_trans", "2ª trascendente", "Lord_Knight"),
    ("job_3rd", "3ª clase", "Rune_Knight"),
    ("job_gs_ninja", "Gunslinger / Ninja", "Gunslinger"),
    ("job_star", "Star Gladiator", "Star_Gladiator"),
    ("job_super_novice", "Super Novice", "Super_Novice"),
    ("job_expanded_70", "Super Novice E / Kagerou / Oboro / Rebellion", "Kagerou"),
    ("job_doram", "Doram", "Summoner"),
]


def parse_blocks(yml: str) -> list[dict]:
    starts = [m.start() for m in re.finditer(r"^  - Jobs:", yml, re.M)]
    starts.append(len(yml))
    blocks: list[dict] = []
    for i in range(len(starts) - 1):
        block = yml[starts[i] : starts[i + 1]]
        jobs = re.findall(r"^      ([A-Za-z0-9_]+): true", block, re.M)
        jobset = set(jobs)
        mb = re.search(r"MaxBaseLevel:\s*(\d+)", block)
        mj = re.search(r"MaxJobLevel:\s*(\d+)", block)

        def section_map(key: str) -> dict[int, int] | None:
            if f"{key}:" not in block:
                return None
            rest = block[block.index(f"{key}:") :]
            stop = re.search(r"\n    (?!-\s|Level:|Exp:)([A-Za-z]+):", rest)
            chunk = rest if not stop else rest[: stop.start()]
            pairs = re.findall(r"Level:\s*(\d+)\s*\n\s*Exp:\s*(\d+)", chunk)
            return {int(level): int(exp) for level, exp in pairs}

        blocks.append(
            {
                "jobset": jobset,
                "max_base": int(mb.group(1)) if mb else None,
                "max_job": int(mj.group(1)) if mj else None,
                "base_map": section_map("BaseExp"),
                "job_map": section_map("JobExp"),
            }
        )
    return blocks


def to_array(exp_map: dict[int, int], max_level: int) -> list[int]:
    out = [0] * (max_level + 1)
    for level in range(1, max_level):
        if level not in exp_map:
            raise SystemExit(f"missing level {level} for max {max_level}")
        out[level] = exp_map[level]
    return out


def fmt_arr(arr: list[int]) -> str:
    parts = [str(value) for value in arr]
    lines = []
    for i in range(0, len(parts), 12):
        lines.append("    " + ", ".join(parts[i : i + 12]) + ",")
    return "\n".join(lines)


def emit_track(track: dict) -> str:
    return (
        "  {\n"
        f"    id: '{track['id']}',\n"
        f"    label: {json.dumps(track['label'], ensure_ascii=False)},\n"
        f"    kind: '{track['kind']}',\n"
        f"    maxLevel: {track['maxLevel']},\n"
        "    // index = level; toNext[L] = EXP to go from L to L+1 (L < maxLevel)\n"
        f"    toNext: [\n{fmt_arr(track['toNext'])}\n"
        "    ],\n"
        "  }"
    )


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    yml_path = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    if yml_path is None:
        candidate = root.parent / "rathena" / "db" / "re" / "job_exp.yml"
        yml_path = candidate if candidate.is_file() else None
    if yml_path is None or not yml_path.is_file():
        raise SystemExit("usage: extract_player_exp_tables.py <job_exp.yml>")

    blocks = parse_blocks(yml_path.read_text())
    base_out: list[dict] = []
    for track_id, label, marker in BASE_META:
        hit = next((b for b in blocks if b["base_map"] and marker in b["jobset"]), None)
        if not hit:
            raise SystemExit(f"missing base track {track_id}")
        max_level = hit["max_base"]
        base_out.append(
            {
                "id": track_id,
                "label": label,
                "kind": "base",
                "maxLevel": max_level,
                "toNext": to_array(hit["base_map"], max_level),
            }
        )

    job_out: list[dict] = []
    for track_id, label, marker in JOB_META:
        hit = next((b for b in blocks if b["job_map"] and marker in b["jobset"]), None)
        if not hit:
            raise SystemExit(f"missing job track {track_id}")
        if hit["jobset"] & FOURTH_JOB_MARKERS and "Dragon_Knight" in hit["jobset"]:
            raise SystemExit(f"4th job matched for {track_id}")
        max_level = hit["max_job"]
        job_out.append(
            {
                "id": track_id,
                "label": label,
                "kind": "job",
                "maxLevel": max_level,
                "toNext": to_array(hit["job_map"], max_level),
            }
        )

    header = """/** Player base/job level-up tables from rAthena db/re/job_exp.yml (Renewal).
 * OzRo: no 4th-job tracks. Values are to-next EXP per level (not cumulative).
 * Regenerate: python3 tools/extract_player_exp_tables.py <path/to/job_exp.yml>
 */

export type ExpTrackKind = 'base' | 'job';

export type ExpTrack = {
  id: string;
  label: string;
  kind: ExpTrackKind;
  maxLevel: number;
  /** Index = level. toNext[L] = EXP needed at level L to reach L+1. Unused at maxLevel. */
  toNext: number[];
};

"""

    helpers = """
export function getExpTrack(kind: ExpTrackKind, id: string): ExpTrack | undefined {
  const list = kind === 'base' ? baseExpTracks : jobExpTracks;
  return list.find((track) => track.id === id);
}

/** Cumulative EXP earned to sit at `level` with `barExp` already on the current bar. */
export function cumulativeExp(track: ExpTrack, level: number, barExp = 0): number {
  const lv = Math.min(Math.max(1, Math.floor(level)), track.maxLevel);
  let sum = 0;
  for (let i = 1; i < lv; i += 1) sum += track.toNext[i] ?? 0;
  if (lv < track.maxLevel) sum += Math.max(0, barExp);
  return sum;
}

export function totalExpToMax(track: ExpTrack): number {
  let sum = 0;
  for (let i = 1; i < track.maxLevel; i += 1) sum += track.toNext[i] ?? 0;
  return sum;
}

export function remainingExpToMax(track: ExpTrack, level: number, barExp = 0): number {
  return Math.max(0, totalExpToMax(track) - cumulativeExp(track, level, barExp));
}

export function toNextExp(track: ExpTrack, level: number): number {
  if (level < 1 || level >= track.maxLevel) return 0;
  return track.toNext[level] ?? 0;
}
"""

    content = header
    content += "export const baseExpTracks: ExpTrack[] = [\n"
    content += ",\n".join(emit_track(track) for track in base_out)
    content += "\n];\n\n"
    content += "export const jobExpTracks: ExpTrack[] = [\n"
    content += ",\n".join(emit_track(track) for track in job_out)
    content += "\n];\n"
    content += helpers

    out_path = root / "src" / "data" / "playerExpTables.ts"
    out_path.write_text(content)
    print(f"wrote {out_path}")


if __name__ == "__main__":
    main()
