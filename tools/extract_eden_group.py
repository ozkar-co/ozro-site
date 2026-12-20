#!/usr/bin/env python3
"""Regenerate src/data/edenGroup.ts from rAthena Eden scripts + quest_db.yml.

Usage:
  python3 tools/extract_eden_group.py \\
    --eden-dir /path/to/rathena/npc/re/quests/eden \\
    --quest-db /path/to/rathena/db/re/quest_db.yml
"""

from __future__ import annotations

import argparse
import re
from dataclasses import dataclass, field
from pathlib import Path


def pretty_mob(const: str) -> str:
    return const.replace("_", " ").title().replace("Pecopeco", "Peco Peco")


@dataclass
class QuestInfo:
    title: str = ""
    targets: list[tuple[str, int]] = field(default_factory=list)


@dataclass
class Mission:
    quest_id: int
    title: str
    kind: str
    objective: str
    base_exp: int
    job_exp: int
    zone: str = ""
    targets: list[tuple[str, int]] = field(default_factory=list)


@dataclass
class Bracket:
    id: str
    label: str
    min_level: int
    max_level: int
    board: str
    officer: str
    x: int
    y: int
    missions: list[Mission] = field(default_factory=list)


def parse_quest_db(path: Path) -> dict[int, QuestInfo]:
    text = path.read_text(encoding="utf-8")
    quests: dict[int, QuestInfo] = {}
    current: int | None = None
    in_targets = False
    pending_mob: str | None = None

    for raw in text.splitlines():
        line = raw.rstrip()
        m_id = re.match(r"^  - Id: (\d+)\s*$", line)
        if m_id:
            current = int(m_id.group(1))
            quests[current] = QuestInfo()
            in_targets = False
            pending_mob = None
            continue
        if current is None:
            continue
        m_title = re.match(r'^    Title: "?([^"]+)"?\s*$', line)
        if m_title:
            quests[current].title = m_title.group(1).strip()
            continue
        if line.strip() == "Targets:":
            in_targets = True
            continue
        if in_targets:
            m_mob = re.match(r"^      - Mob: (\S+)\s*$", line)
            if m_mob:
                pending_mob = m_mob.group(1)
                continue
            m_count = re.match(r"^        Count: (\d+)\s*$", line)
            if m_count and pending_mob:
                quests[current].targets.append((pending_mob, int(m_count.group(1))))
                pending_mob = None
                continue
            if line.startswith("  - Id:") or (
                line.startswith("    ") and not line.startswith("      ")
            ):
                in_targets = False
                pending_mob = None
    return quests


def strip_codes(s: str) -> str:
    return re.sub(r"\^[0-9a-fA-F]{6}", "", s).strip()


def objective_from_quest(info: QuestInfo | None) -> tuple[str, str, list[tuple[str, int]]]:
    if not info or not info.targets:
        return "other", info.title if info and info.title else "", []
    parts = [f"{count} {pretty_mob(mob)}" for mob, count in info.targets]
    return "hunt", " · ".join(parts), info.targets


def read_latin(path: Path) -> str:
    return path.read_text(encoding="latin-1")


def npc_xy(text: str, name_prefix: str) -> tuple[int, int]:
    m = re.search(
        rf"^moc_para01,(\d+),(\d+),\d+\tscript\t{re.escape(name_prefix)}",
        text,
        re.M,
    )
    if not m:
        m = re.search(r"^moc_para01,(\d+),(\d+),\d+\tscript\t", text, re.M)
    return (int(m.group(1)), int(m.group(2))) if m else (0, 0)


def mission_title(spanish: str | None, info: QuestInfo | None) -> str:
    if spanish:
        return strip_codes(spanish)
    if info and info.targets:
        mob = pretty_mob(info.targets[0][0])
        return f"Caza de {mob}"
    if info and info.title:
        return info.title
    return "Misión Eden"


def parse_11_25(text: str, quests: dict[int, QuestInfo]) -> list[Mission]:
    out: list[Mission] = []
    for m in re.finditer(
        r'case\s+(\d+):\s*callsub\s+L_Quest,\1,"([^"]+)",(\d+)',
        text,
    ):
        # Spike uses case QUESTID: callsub L_Quest,.@i,"Title",EXP
        pass
    for m in re.finditer(
        r'case\s+(\d+):\s*callsub\s+L_Quest,\.?@?i?,"([^"]+)",(\d+)',
        text,
    ):
        qid, title, exp = int(m.group(1)), m.group(2), int(m.group(3))
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        out.append(
            Mission(qid, title, kind, objective or title, exp, 0, targets=targets)
        )
    # Fallback explicit parse for Spike block
    if not out:
        for m in re.finditer(
            r'case\s+(\d+):\s*callsub\s+L_Quest,\.?@i,"([^"]+)",(\d+)',
            text,
        ):
            qid, title, exp = int(m.group(1)), m.group(2), int(m.group(3))
            info = quests.get(qid)
            kind, objective, targets = objective_from_quest(info)
            out.append(
                Mission(qid, title, kind, objective or title, exp, 0, targets=targets)
            )
    return out


def parse_26_40(text: str, quests: dict[int, QuestInfo]) -> list[Mission]:
    # Board accept: callsub L_Quest,ID,minLv,"Title",...
    board: dict[int, str] = {}
    for m in re.finditer(
        r'callsub\s+L_Quest,(\d+),\d+,"([^"]+)"',
        text,
    ):
        board[int(m.group(1))] = m.group(2)

    rewards: dict[int, tuple[int, int]] = {}
    # Sponiac hunting: callsub L_Quest,ID,"Title",BExp,JExp,...
    for m in re.finditer(
        r'callsub\s+L_Quest,(\d+),"([^"]+)",(\d+),(\d+),',
        text,
    ):
        qid = int(m.group(1))
        board.setdefault(qid, m.group(2))
        rewards[qid] = (int(m.group(3)), int(m.group(4)))

    # Delivery / collect: checkquest(ID) ... getexp A,B (nearest after)
    for m in re.finditer(
        r"checkquest\((\d+)\)[\s\S]{0,800}?getexp\s+(\d+)\s*,\s*(\d+)",
        text,
    ):
        qid = int(m.group(1))
        rewards.setdefault(qid, (int(m.group(2)), int(m.group(3))))

    # Dashia collect: getexp A,B; erasequest ID
    for m in re.finditer(
        r"getexp\s+(\d+)\s*,\s*(\d+);\s*\n\s*erasequest\s+(\d+);",
        text,
    ):
        rewards[int(m.group(3))] = (int(m.group(1)), int(m.group(2)))

    out: list[Mission] = []
    for qid, title in board.items():
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        if not targets and "Cazar" in title:
            kind = "hunt"
        elif title.startswith("Entregar"):
            kind = "delivery"
        elif title.startswith("Recolectar"):
            kind = "collect"
        base, job = rewards.get(qid, (0, 0))
        out.append(
            Mission(
                qid,
                title,
                kind,
                objective or title,
                base,
                job,
                targets=targets,
            )
        )
    return out


def parse_41_55(text: str, quests: dict[int, QuestInfo]) -> list[Mission]:
    msel = re.search(r"switch\(select\(([^)]+)\)\)", text)
    select_titles = select_options(msel.group(1)) if msel else []

    exp_m = re.search(r"setarray\s+\.@Exp\[0\],([0-9,]+);", text)
    exps = [int(x) for x in exp_m.group(1).split(",")] if exp_m else []

    out: list[Mission] = []
    for i, qid in enumerate(range(12072, 12088)):
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        title = select_titles[i] if i < len(select_titles) else mission_title(None, info)
        base = exps[i] if i < len(exps) else 0
        out.append(
            Mission(qid, title, kind, objective or title, base, 0, targets=targets)
        )
    return out


def select_options(select_arg: str) -> list[str]:
    """rAthena select("A:B:C") — one string, colon-separated options."""
    inner = select_arg.strip()
    if inner.startswith('"') and inner.endswith('"'):
        inner = inner[1:-1]
    # Rare multi-quote form: "A","B"
    if '","' in select_arg or '", "' in select_arg:
        return re.findall(r'"([^"]+)"', select_arg)
    return [p for p in inner.split(":") if p]


def parse_56_70(text: str, quests: dict[int, QuestInfo]) -> list[Mission]:
    chunks = re.split(r"switch\(select\(", text)
    pairs: list[tuple[str, tuple[str, str, str, str]]] = []
    for chunk in chunks[1:]:
        sel_end = chunk.find("))")
        if sel_end < 0:
            continue
        options = select_options(chunk[:sel_end])
        body = chunk[sel_end + 2 : sel_end + 2 + 1200]
        callsubs = re.findall(
            r"callsub\s+(L_HuntingQuest|L_Quest),(\d+),(\d+),(\d+)",
            body,
        )
        if options and options[0].startswith("Misiones"):
            continue  # outer menu
        for i, cs in enumerate(callsubs):
            title = options[i] if i < len(options) else ""
            pairs.append((title, cs))

    out: list[Mission] = []
    for title, cs in pairs:
        kind_fn, qid_s, base_s, job_s = cs
        qid, base, job = int(qid_s), int(base_s), int(job_s)
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        if kind_fn == "L_Quest" and not targets:
            kind = "collect"
        if not title:
            title = mission_title(None, info)
        out.append(
            Mission(qid, title, kind, objective or title, base, job, targets=targets)
        )
    return out


def parse_71_85(text: str, quests: dict[int, QuestInfo]) -> list[Mission]:
    zones: dict[int, str] = {}
    # Zone from case groups — approximate via surrounding select headers
    zone_map = {
        range(10107, 10110): "Mazmorra de la Esfinge",
        range(10110, 10114): "Glast Heim",
        range(10114, 10118): "Zona de Juno",
        range(10118, 10121): "Torre del Reloj",
        range(10121, 10124): "Ciudades locales",
    }
    for m in re.finditer(
        r'case\s+(\d+):\s*set\s+\.@name\$,"([^"]+)";\s*set\s+\.@exp,(\d+)',
        text,
    ):
        qid, title, exp = int(m.group(1)), m.group(2), int(m.group(3))
        zone = ""
        for rng, z in zone_map.items():
            if qid in rng:
                zone = z
                break
        if qid in (5055, 5056, 5057):
            zone = "Ciudades locales"
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        if qid == 5057:
            kind = "collect"
            objective = objective or "30 Festival Mask"
        zones[qid] = zone
        yield_or = Mission(
            qid, title, kind, objective or title, exp, 0, zone=zone, targets=targets
        )
        # collect into list below
        zones  # noqa — keep mypy quiet
    out: list[Mission] = []
    for m in re.finditer(
        r'case\s+(\d+):\s*set\s+\.@name\$,"([^"]+)";\s*set\s+\.@exp,(\d+)',
        text,
    ):
        qid, title, exp = int(m.group(1)), m.group(2), int(m.group(3))
        zone = ""
        for rng, z in (
            (range(10107, 10110), "Mazmorra de la Esfinge"),
            (range(10110, 10114), "Glast Heim"),
            (range(10114, 10118), "Zona de Juno"),
            (range(10118, 10121), "Torre del Reloj"),
            (range(10121, 10124), "Ciudades locales"),
        ):
            if qid in rng:
                zone = z
                break
        if qid in (5055, 5056, 5057):
            zone = "Ciudades locales"
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        if qid == 5057:
            kind = "collect"
            if not objective:
                objective = "30 Festival Mask"
        out.append(
            Mission(qid, title, kind, objective or title, exp, 0, zone=zone, targets=targets)
        )
    return out


def parse_board_86_99(
    text: str, quests: dict[int, QuestInfo], first_id: int, last_id: int
) -> list[Mission]:
    names_m = re.search(r"setarray\s+\.@names\$\[0\],\s*((?:.|\n)*?);", text)
    exp_m = re.search(r"setarray\s+\.@exp\[0\],\s*((?:.|\n)*?);", text)
    names = re.findall(r'"([^"]+)"', names_m.group(1)) if names_m else []
    exps = [int(x) for x in re.findall(r"\d+", exp_m.group(1))] if exp_m else []
    out: list[Mission] = []
    for i, qid in enumerate(range(first_id, last_id + 1)):
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        mob_name = names[i] if i < len(names) else (
            pretty_mob(targets[0][0]) if targets else f"#{qid}"
        )
        title = f"Caza de {mob_name}"
        base = exps[i] if i < len(exps) else 0
        out.append(
            Mission(qid, title, kind, objective or title, base, 0, targets=targets)
        )
    return out


def parse_high_level(
    text: str, quests: dict[int, QuestInfo], officer: str
) -> list[Mission]:
    """Extract hunting missions from S_Quest reward forms and S_Erasequest catalogs."""
    rewards: dict[int, tuple[int, int]] = {}
    titles: dict[int, str] = {}

    # 5-arg reward (Eden 100–110): callsub S_Quest,hunt,cd,base,jobLow,jobHigh
    # Encyclopedia shows the Job EXP paid once JobLevel is 6 or higher.
    for m in re.finditer(
        r"callsub\s+S_Quest,(\d+),(\d+),(\d+),(\d+),(\d+)",
        text,
    ):
        a, b, base, _job_low, job_high = (int(m.group(i)) for i in range(1, 6))
        hunt_id = a if a in quests and quests[a].targets else b
        if hunt_id not in quests or not quests[hunt_id].targets:
            hunt_id = a
        rewards[hunt_id] = (base, job_high)

    # 4-arg reward: callsub S_Quest,huntOrReport,other,base,job
    for m in re.finditer(
        r"callsub\s+S_Quest,(\d+),(\d+),(\d+),(\d+)(?!\s*,\s*\d+)",
        text,
    ):
        a, b, base, job = (int(m.group(i)) for i in range(1, 5))
        # Completion usually erases hunt quest `a` and sets cooldown `b`.
        hunt_id = a if a in quests and quests[a].targets else b
        if hunt_id not in quests or not quests[hunt_id].targets:
            hunt_id = a
        rewards.setdefault(hunt_id, (base, job))

    # 3-arg form (Melody-Jack): callsub S_Quest,hunt,cd,1 → fixed EXP in S_Quest body
    fixed = re.search(
        r"S_Quest:[\s\S]{0,200}?getexp\s+(\d+)\s*,\s*(\d+);",
        text,
    )
    fixed_exp = (
        (int(fixed.group(1)), int(fixed.group(2))) if fixed else (900000, 200000)
    )
    for m in re.finditer(r"callsub\s+S_Quest,(\d+),(\d+),1\s*;", text):
        hunt_id = int(m.group(1))
        rewards.setdefault(hunt_id, fixed_exp)

    # Titles from S_Erasequest catalogs: ID,"Name"
    for m in re.finditer(r"callsub\s+S_Erasequest2?,\s*((?:.|\n)*?);", text):
        for qid_s, name in re.findall(r'(\d+),"([^"]+)"', m.group(1)):
            titles[int(qid_s)] = strip_codes(name).strip()

    # Leaf select options near hunting quests (Caza de X / English mob names)
    for m in re.finditer(
        r'switch\(\s*select\(\s*((?:"[^"]+"\s*,?\s*)+)\)\s*\)',
        text,
    ):
        opts = re.findall(r'"([^"]+)"', m.group(1))
        if not opts:
            continue
        # skip pure menu parents
        if all(
            o.lower().startswith(("pedido", "relacionado", "búsqueda", "buscar", "otros"))
            or "relacionado" in o.lower()
            for o in opts
        ):
            continue

    # Prefer Spanish "Caza de X" when present; else catalog / quest_db
    caza_titles = re.findall(r'"(Caza de [^"]+)"', text)

    out: list[Mission] = []
    caza_i = 0
    for qid, (base, job) in sorted(rewards.items()):
        info = quests.get(qid)
        kind, objective, targets = objective_from_quest(info)
        title = titles.get(qid)
        if not title and caza_i < len(caza_titles):
            # Only consume Caza titles when this looks like a hunt
            if targets:
                title = caza_titles[caza_i]
                caza_i += 1
        if not title:
            title = mission_title(None, info)
        # Normalize English catalog names to "Caza de …" when hunt
        if kind == "hunt" and title and not title.lower().startswith("caza"):
            if targets:
                title = f"Caza de {pretty_mob(targets[0][0])}"
            elif not title.lower().startswith(("búsqueda", "busqueda")):
                title = f"Caza de {title}"
        # "Caza de …" strings in the script are not always in quest-id order.
        # If the chosen title names a different monster, trust the hunt target.
        if kind == "hunt" and targets and title:
            mob = pretty_mob(targets[0][0])
            if mob.lower() not in title.lower():
                title = f"Caza de {mob}"
        if kind != "hunt" and not targets and title and not title.lower().startswith(
            ("búsqueda", "busqueda", "caza", "pedido")
        ):
            title = f"Búsqueda en {title}"
            kind = "other"
        out.append(
            Mission(
                qid,
                title,
                kind,
                objective or title,
                base,
                job,
                targets=targets,
            )
        )
    _ = officer
    return out


def emit_ts(brackets: list[Bracket], out_path: Path) -> None:
    lines: list[str] = []
    lines.append("export interface EdenMissionTarget {")
    lines.append("  mob: string;")
    lines.append("  count: number;")
    lines.append("}")
    lines.append("")
    lines.append("export type EdenMissionKind = 'hunt' | 'collect' | 'delivery' | 'other';")
    lines.append("")
    lines.append("export interface EdenMission {")
    lines.append("  questId: number;")
    lines.append("  title: string;")
    lines.append("  kind: EdenMissionKind;")
    lines.append("  objective: string;")
    lines.append("  baseExp: number;")
    lines.append("  jobExp: number;")
    lines.append("  zone?: string;")
    lines.append("  targets: EdenMissionTarget[];")
    lines.append("}")
    lines.append("")
    lines.append("export interface EdenBracket {")
    lines.append("  id: string;")
    lines.append("  label: string;")
    lines.append("  minLevel: number;")
    lines.append("  maxLevel: number;")
    lines.append("  board: string;")
    lines.append("  officer: string;")
    lines.append("  map: 'moc_para01';")
    lines.append("  x: number;")
    lines.append("  y: number;")
    lines.append("  missions: EdenMission[];")
    lines.append("}")
    lines.append("")
    lines.append("/** Sede del Grupo Eden (Paradise Group HQ). */")
    lines.append("export const edenHeadquarters = {")
    lines.append("  map: 'moc_para01' as const,")
    lines.append("  name: 'Sede del Grupo Eden',")
    lines.append("  markItem: 'Marca del Grupo Eden',")
    lines.append("  joinNpc: 'Lime Evenor',")
    lines.append(
        "  note: 'Las misiones de tablón requieren la Marca del Grupo Eden. Una misión a la vez en rangos bajos; en rangos altos hay cooldown tras entregar.',"
    )
    lines.append("};")
    lines.append("")
    lines.append("export const edenBrackets: EdenBracket[] = [")

    def esc(s: str) -> str:
        return s.replace("\\", "\\\\").replace("'", "\\'")

    for b in brackets:
        lines.append("  {")
        lines.append(f"    id: '{b.id}',")
        lines.append(f"    label: '{esc(b.label)}',")
        lines.append(f"    minLevel: {b.min_level},")
        lines.append(f"    maxLevel: {b.max_level},")
        lines.append(f"    board: '{esc(b.board)}',")
        lines.append(f"    officer: '{esc(b.officer)}',")
        lines.append("    map: 'moc_para01',")
        lines.append(f"    x: {b.x},")
        lines.append(f"    y: {b.y},")
        lines.append("    missions: [")
        for m in b.missions:
            targets = ", ".join(
                f"{{ mob: '{esc(pretty_mob(mob))}', count: {count} }}"
                for mob, count in m.targets
            )
            lines.append("      {")
            lines.append(f"        questId: {m.quest_id},")
            lines.append(f"        title: '{esc(m.title)}',")
            lines.append(f"        kind: '{m.kind}',")
            lines.append(f"        objective: '{esc(m.objective)}',")
            lines.append(f"        baseExp: {m.base_exp},")
            lines.append(f"        jobExp: {m.job_exp},")
            if m.zone:
                lines.append(f"        zone: '{esc(m.zone)}',")
            lines.append(f"        targets: [{targets}],")
            lines.append("      },")
        lines.append("    ],")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--eden-dir", type=Path, required=True)
    ap.add_argument("--quest-db", type=Path, required=True)
    ap.add_argument(
        "--out",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "src/data/edenGroup.ts",
    )
    args = ap.parse_args()
    quests = parse_quest_db(args.quest_db)
    eden = args.eden_dir

    brackets: list[Bracket] = []

    t = read_latin(eden / "11-25.txt")
    x, y = npc_xy(t, "Misión [11 - 25]")
    brackets.append(
        Bracket(
            "11-25",
            "Nivel 11–25",
            11,
            25,
            "Misión [11–25]",
            "Spike",
            x,
            y,
            parse_11_25(t, quests),
        )
    )

    t = read_latin(eden / "26-40.txt")
    x, y = npc_xy(t, "Misión [26 - 40]")
    brackets.append(
        Bracket(
            "26-40",
            "Nivel 26–40",
            26,
            40,
            "Misión [26–40]",
            "Sponiac / clientes",
            x,
            y,
            parse_26_40(t, quests),
        )
    )

    t = read_latin(eden / "41-55.txt")
    x, y = npc_xy(t, "Misión [41 - 55]")
    brackets.append(
        Bracket(
            "41-55",
            "Nivel 41–55",
            41,
            55,
            "Misión [41–55]",
            "Tablón",
            x,
            y,
            parse_41_55(t, quests),
        )
    )

    t = read_latin(eden / "56-70.txt")
    x, y = npc_xy(t, "Misión [56 - 70]")
    brackets.append(
        Bracket(
            "56-70",
            "Nivel 56–70",
            56,
            70,
            "Misión [56–70]",
            "Tablón",
            x,
            y,
            parse_56_70(t, quests),
        )
    )

    t = read_latin(eden / "71-85.txt")
    x, y = npc_xy(t, "Misión [71 - 85]")
    brackets.append(
        Bracket(
            "71-85",
            "Nivel 71–85",
            71,
            85,
            "Misión [71–85]",
            "Tablón",
            x,
            y,
            parse_71_85(t, quests),
        )
    )

    t = read_latin(eden / "86-90.txt")
    x, y = npc_xy(t, "Tablero 86-90")
    brackets.append(
        Bracket(
            "86-90",
            "Nivel 86–90",
            86,
            90,
            "Tablero 86–90",
            "Tablón",
            x,
            y,
            parse_board_86_99(t, quests, 4167, 4180),
        )
    )

    t = read_latin(eden / "91-99.txt")
    x, y = npc_xy(t, "Tablero 91-99")
    brackets.append(
        Bracket(
            "91-99",
            "Nivel 91–99",
            91,
            99,
            "Tablero 91–99",
            "Tablón",
            x,
            y,
            parse_board_86_99(t, quests, 4181, 4196),
        )
    )

    t = read_latin(eden / "eden_100_111.txt")
    x, y = npc_xy(t, "Gelkah#1")
    brackets.append(
        Bracket(
            "100-110",
            "Nivel 100–110",
            100,
            110,
            "Gelkah",
            "Gelkah / Rohtert",
            x,
            y,
            parse_high_level(t, quests, "Gelkah"),
        )
    )

    t = read_latin(eden / "eden_111_120.txt")
    x, y = npc_xy(t, "Mingmin#1")
    brackets.append(
        Bracket(
            "111-120",
            "Nivel 111–120",
            111,
            120,
            "Mingmin",
            "Mingmin",
            x,
            y,
            parse_high_level(t, quests, "Mingmin"),
        )
    )

    t = read_latin(eden / "eden_121_130.txt")
    x, y = npc_xy(t, "Melody-Jack#1")
    if x == 0:
        x, y = npc_xy(t, "Aigu#1")
    brackets.append(
        Bracket(
            "121-130",
            "Nivel 121–130",
            121,
            130,
            "Melody-Jack / Aigu",
            "Melody-Jack / Aigu",
            x,
            y,
            parse_high_level(t, quests, "Melody-Jack"),
        )
    )

    t = read_latin(eden / "eden_131_140.txt")
    x, y = npc_xy(t, "Ragi#1")
    brackets.append(
        Bracket(
            "131-140",
            "Nivel 131–140",
            131,
            140,
            "Ragi",
            "Ragi",
            x,
            y,
            parse_high_level(t, quests, "Ragi"),
        )
    )

    for b in brackets:
        print(f"{b.id}: {len(b.missions)} missions @ ({b.x},{b.y})")

    emit_ts(brackets, args.out)
    print(f"Wrote {args.out}")


if __name__ == "__main__":
    main()
