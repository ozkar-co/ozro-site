#!/usr/bin/env python3
"""Regenerate src/data/endlessTower.ts from rAthena npc/instances/EndlessTower.txt.

Usage:
  python3 tools/extract_endless_tower.py --rathena /path/to/rathena
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "endlessTower.ts"

SPAWN = re.compile(r'(?:area)?monster .*?,"([^"]+)",(\d+),(\d+)')
CASE = re.compile(r"^case (\d+):$")

# Beelzebub spawns in its fly form and metamorphoses into the MVP form.
TRANSFORMS = {1873: 1874}


def load_mobs(paths: list[Path]) -> dict[int, dict]:
    mobs: dict[int, dict] = {}
    for path in paths:
        mob = None
        for line in path.read_text(encoding="utf-8").splitlines():
            m = re.match(r"  - Id: (\d+)", line)
            if m:
                mob = mobs.setdefault(int(m[1]), {"mvp": False})
                continue
            if mob is None:
                continue
            m = re.match(r"    Name: (.+)", line)
            if m:
                mob["name"] = m[1].strip().strip("\"'")
            m = re.match(r"      Mvp: (true|false)", line)
            if m:
                mob["mvp"] = m[1] == "true"
            m = re.match(r"    MvpExp: (\d+)", line)
            if m and int(m[1]) > 0:
                mob["mvp"] = True
    return mobs


def block(text: str, start: str, end: str) -> str:
    i = text.index(start)
    return text[i : text.index(end, i + len(start))]


def spawns(chunk: str, skip_cases: bool = False) -> list[tuple[str, int, int]]:
    out = []
    for line in chunk.splitlines():
        s = line.strip()
        if s.startswith("//") or (skip_cases and s.startswith("case ")):
            continue
        m = SPAWN.search(s)
        if m:
            out.append((m[1], int(m[2]), int(m[3])))
    return out


def merge(entries: list[tuple[str, int, int]], mobs: dict, in_game_name: bool = False) -> list[dict]:
    merged: dict[int, dict] = {}
    for name, mob_id, count in entries:
        shown = TRANSFORMS.get(mob_id, mob_id)
        info = mobs[shown]
        if shown in merged:
            merged[shown]["count"] += count
            continue
        entry = {"id": shown, "name": name if in_game_name else info["name"], "count": count}
        if in_game_name and name != info["name"]:
            entry["species"] = info["name"]
        if info["mvp"]:
            entry["mvp"] = True
        merged[shown] = entry
    return sorted(merged.values(), key=lambda e: not e.get("mvp", False))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--rathena", required=True, type=Path)
    args = parser.parse_args()
    root: Path = args.rathena

    text = (root / "npc/instances/EndlessTower.txt").read_text(encoding="latin-1")
    mobs = load_mobs([root / "db/re/mob_db.yml", root / "db/import/mob_db.yml"])

    body = block(text, "F_Tower_Monster\t{", "function\tscript\tF_Tower_Warp")
    cases: dict[int, list[str]] = {}
    current = None
    for line in body.splitlines():
        m = CASE.match(line.strip())
        if m:
            current = int(m[1])
            cases[current] = []
        elif current is not None:
            cases[current].append(line)

    if sorted(cases) != list(range(1, 100)):
        raise SystemExit("Expected floors 1-99 in F_Tower_Monster")

    floors = []
    for floor in range(1, 100):
        chunk = "\n".join(cases[floor])
        loop = re.search(r"\.@i<=(\d+)", chunk)
        if loop:
            options = merge_options(spawns(chunk), mobs)
            floors.append({"floor": floor, "mobs": [], "random": {"picks": int(loop[1]), "options": options}})
        else:
            entries = spawns(chunk)
            if not entries:
                raise SystemExit(f"No spawns found for floor {floor}")
            floors.append({"floor": floor, "mobs": merge(entries, mobs)})

    boss = spawns(block(text, "#102FShadowDust1\t", "#102FShadowDust\t"))
    adds = block(text, "#102FShadowDust\t", "#Manager Mode5")
    switches = re.findall(r"switch\(rand\(1,3\)\) \{(.*?)\n\t\}", adds, re.S)
    if not switches:
        raise SystemExit("No random spawns found for floor 100")
    floors.append({
        "floor": 100,
        "mobs": merge(boss + spawns(adds, skip_cases=True), mobs),
        "random": {"picks": len(switches), "options": merge(spawns(switches[0]), mobs)},
    })

    throne = spawns(block(text, "Tyrant's Throne#\t", "#1st Beeper\t"))
    if not throne:
        raise SystemExit("No spawns found in Tyrant's Throne#")
    waves = [{"mobs": merge(throne, mobs, in_game_name=True)}]
    for cur, nxt in (("1st", "#2nd Beeper\t"), ("2nd", "#3rd Beeper\t"), ("3rd", "#4th Beeper\t"), ("4th", "Lost Soul#102\t")):
        wave = spawns(block(text, f"#{cur} Beeper\t", nxt))
        if not wave:
            raise SystemExit(f"No spawns found in #{cur} Beeper")
        waves.append({"mobs": merge(wave, mobs, in_game_name=True)})

    lines = [
        "// Generated by tools/extract_endless_tower.py",
        "",
        "export interface EndlessMob {",
        "  id: number;",
        "  name: string;",
        "  count: number;",
        "  species?: string;",
        "  mvp?: boolean;",
        "}",
        "",
        "export interface EndlessFloor {",
        "  floor: number;",
        "  mobs: EndlessMob[];",
        "  /** `picks` draws, each one choosing one of `options` (repeats allowed). */",
        "  random?: { picks: number; options: EndlessMob[] };",
        "}",
        "",
        "export const endlessFloors: EndlessFloor[] = [",
    ]
    lines += [f"  {json.dumps(f, ensure_ascii=False)}," for f in floors]
    lines += ["];", "", "export const endlessFinalWaves: { mobs: EndlessMob[] }[] = ["]
    lines += [f"  {json.dumps(w, ensure_ascii=False)}," for w in waves]
    lines += ["];", ""]
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT}")


def merge_options(entries: list[tuple[str, int, int]], mobs: dict) -> list[dict]:
    return [merge([e], mobs)[0] for e in entries]


if __name__ == "__main__":
    main()
