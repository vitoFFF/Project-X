#!/usr/bin/env python3
"""
π × ARCHITECT — Clean UTF-8 Venture Extractor & Project Scaffolder
Parses `allProjects`, `categoryMeta`, `categoryOrder`, and design tokens from
app.js / script.js / styles.css / index.html with strict UTF-8 & zero mojibake.
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import html
import json
import re
import sys
from pathlib import Path
from typing import Any

# Ensure clean Georgian UTF-8 output even on Windows CMD / PowerShell
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

MKHEDRULI_RE = re.compile(r"[\u10D0-\u10FF]")
MOJIBAKE_RE = re.compile(r"(\uFFFD|áƒ|Ã[\u0080-\u00BF]|Ð[\u0080-\u00BF])")


def has_mojibake(text: str) -> bool:
    return bool(MOJIBAKE_RE.search(text))


def repair_mojibake_if_needed(text: str) -> str:
    """Safely repairs Latin-1/CP1252 double-encoded UTF-8 only when clear mojibake exists."""
    if not text or not has_mojibake(text):
        return text
    for enc in ("latin1", "cp1252"):
        try:
            candidate = text.encode(enc).decode("utf-8")
            if len(MKHEDRULI_RE.findall(candidate)) > len(MKHEDRULI_RE.findall(text)) and not has_mojibake(candidate):
                return candidate
        except (UnicodeEncodeError, UnicodeDecodeError):
            pass
    return text


def read_utf8_file(path: Path) -> str:
    raw = path.read_bytes()
    for enc in ("utf-8-sig", "utf-8"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            pass
    # Fallback recovery if file was accidentally saved as cp1252/latin1
    for enc in ("cp1252", "latin1"):
        try:
            return repair_mojibake_if_needed(raw.decode(enc))
        except UnicodeDecodeError:
            pass
    raise UnicodeDecodeError("utf-8", raw, 0, 1, f"Could not decode {path} cleanly as UTF-8")


def detect_js_source(root: Path, explicit_js: str | None) -> Path:
    if explicit_js:
        p = Path(explicit_js)
        candidate = p if p.is_absolute() else (root / p)
        if not candidate.is_file():
            raise FileNotFoundError(f"Specified JS file not found: {candidate}")
        return candidate

    index_file = root / "index.html"
    if index_file.is_file():
        index_html = read_utf8_file(index_file)
        for src in re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', index_html, flags=re.IGNORECASE):
            if src.startswith(("http://", "https://", "//")):
                continue
            cand = (root / src).resolve()
            if cand.is_file() and "allProjects" in read_utf8_file(cand):
                return cand

    for name in ("app.js", "script.js"):
        cand = root / name
        if cand.is_file() and "allProjects" in read_utf8_file(cand):
            return cand

    for cand in sorted(root.glob("*.js")):
        if "allProjects" in read_utf8_file(cand):
            return cand

    raise FileNotFoundError(f"Could not find a JS file containing `allProjects` in {root}")


def extract_js_literal_slice(js_text: str, var_name: str, open_ch: str, close_ch: str) -> str:
    pattern = re.compile(rf"\b(?:const|let|var)\s+{re.escape(var_name)}\s*=\s*")
    m = pattern.search(js_text)
    if not m:
        raise ValueError(f"Variable `{var_name}` not found in JS source.")

    i = m.end()
    n = len(js_text)

    def skip_ws_comments(idx: int) -> int:
        while idx < n:
            ch = js_text[idx]
            if ch.isspace():
                idx += 1
            elif js_text.startswith("//", idx):
                nl = js_text.find("\n", idx)
                idx = n if nl == -1 else nl + 1
            elif js_text.startswith("/*", idx):
                end_c = js_text.find("*/", idx + 2)
                if end_c == -1:
                    raise ValueError("Unterminated block comment in JS")
                idx = end_c + 2
            else:
                break
        return idx

    i = skip_ws_comments(i)
    if i >= n or js_text[i] != open_ch:
        raise ValueError(f"Expected `{open_ch}` after `{var_name} =`")

    start = i
    depth = 0
    while i < n:
        ch = js_text[i]
        if ch in ("'", '"', "`"):
            quote = ch
            i += 1
            while i < n:
                c = js_text[i]
                if c == "\\":
                    i += 2
                elif c == quote:
                    i += 1
                    break
                else:
                    i += 1
            continue
        if js_text.startswith("//", i):
            nl = js_text.find("\n", i)
            i = n if nl == -1 else nl + 1
            continue
        if js_text.startswith("/*", i):
            end_c = js_text.find("*/", i + 2)
            i = n if end_c == -1 else end_c + 2
            continue
        if ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return js_text[start : i + 1]
        i += 1

    raise ValueError(f"Unclosed `{open_ch}...{close_ch}` for `{var_name}`")


class JSLiteralParser:
    """Recursive-descent parser for JS object/array literals (unquoted keys, backticks, comments)."""

    def __init__(self, src: str):
        self.src = src
        self.n = len(src)
        self.i = 0

    def skip_ws(self) -> None:
        while self.i < self.n:
            ch = self.src[self.i]
            if ch.isspace():
                self.i += 1
            elif self.src.startswith("//", self.i):
                nl = self.src.find("\n", self.i)
                self.i = self.n if nl == -1 else nl + 1
            elif self.src.startswith("/*", self.i):
                end_c = self.src.find("*/", self.i + 2)
                if end_c == -1:
                    raise ValueError("Unterminated block comment")
                self.i = end_c + 2
            else:
                break

    def parse(self) -> Any:
        self.skip_ws()
        val = self.parse_value()
        self.skip_ws()
        return val

    def parse_value(self) -> Any:
        self.skip_ws()
        if self.i >= self.n:
            raise ValueError("Unexpected end of JS literal")
        ch = self.src[self.i]
        if ch == "{":
            return self.parse_object()
        if ch == "[":
            return self.parse_array()
        if ch in ("'", '"', "`"):
            return self.parse_string()
        if ch in "-0123456789":
            return self.parse_number()
        ident = self.parse_identifier()
        if ident == "true":
            return True
        if ident == "false":
            return False
        if ident in ("null", "undefined"):
            return None
        raise ValueError(f"Unexpected token `{ident}` at offset {self.i}")

    def parse_object(self) -> dict[str, Any]:
        assert self.src[self.i] == "{"
        self.i += 1
        obj: dict[str, Any] = {}
        while True:
            self.skip_ws()
            if self.i < self.n and self.src[self.i] == "}":
                self.i += 1
                return obj
            if self.src[self.i] in ("'", '"', "`"):
                key = self.parse_string()
            else:
                key = self.parse_identifier()
            self.skip_ws()
            if self.i >= self.n or self.src[self.i] != ":":
                raise ValueError(f"Expected `:` after key `{key}` at offset {self.i}")
            self.i += 1
            obj[key] = self.parse_value()
            self.skip_ws()
            if self.i < self.n and self.src[self.i] == ",":
                self.i += 1
            elif self.i < self.n and self.src[self.i] == "}":
                self.i += 1
                return obj
            else:
                raise ValueError(f"Expected `,` or `}}` in object at offset {self.i}")

    def parse_array(self) -> list[Any]:
        assert self.src[self.i] == "["
        self.i += 1
        arr: list[Any] = []
        while True:
            self.skip_ws()
            if self.i < self.n and self.src[self.i] == "]":
                self.i += 1
                return arr
            arr.append(self.parse_value())
            self.skip_ws()
            if self.i < self.n and self.src[self.i] == ",":
                self.i += 1
            elif self.i < self.n and self.src[self.i] == "]":
                self.i += 1
                return arr
            else:
                raise ValueError(f"Expected `,` or `]` in array at offset {self.i}")

    def parse_string(self) -> str:
        quote = self.src[self.i]
        self.i += 1
        out: list[str] = []
        escapes = {
            "n": "\n",
            "r": "\r",
            "t": "\t",
            "b": "\b",
            "f": "\f",
            "\\": "\\",
            "'": "'",
            '"': '"',
            "`": "`",
            "/": "/",
        }
        while self.i < self.n:
            ch = self.src[self.i]
            if ch == quote:
                self.i += 1
                return repair_mojibake_if_needed("".join(out))
            if ch == "\\":
                self.i += 1
                if self.i >= self.n:
                    break
                esc = self.src[self.i]
                self.i += 1
                if esc in escapes:
                    out.append(escapes[esc])
                elif esc == "x" and self.i + 2 <= self.n:
                    out.append(chr(int(self.src[self.i : self.i + 2], 16)))
                    self.i += 2
                elif esc == "u":
                    if self.i < self.n and self.src[self.i] == "{":
                        end_b = self.src.find("}", self.i + 1)
                        code_hex = self.src[self.i + 1 : end_b]
                        out.append(chr(int(code_hex, 16)))
                        self.i = end_b + 1
                    elif self.i + 4 <= self.n:
                        code = int(self.src[self.i : self.i + 4], 16)
                        self.i += 4
                        # Handle UTF-16 surrogate pair
                        if 0xD800 <= code <= 0xDBFF and self.src[self.i : self.i + 2] == "\\u":
                            low = int(self.src[self.i + 2 : self.i + 6], 16)
                            self.i += 6
                            cp = 0x10000 + ((code - 0xD800) << 10) + (low - 0xDC00)
                            out.append(chr(cp))
                        else:
                            out.append(chr(code))
                elif esc == "\r":
                    if self.i < self.n and self.src[self.i] == "\n":
                        self.i += 1
                elif esc == "\n":
                    pass
                else:
                    out.append(esc)
            else:
                if ch == "\r" and self.i + 1 < self.n and self.src[self.i + 1] == "\n":
                    out.append("\n")
                    self.i += 2
                else:
                    out.append(ch)
                    self.i += 1
        raise ValueError("Unterminated string literal in JS")

    def parse_number(self) -> int | float:
        m = re.match(r"-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?", self.src[self.i :])
        if not m:
            raise ValueError(f"Invalid number at offset {self.i}")
        raw = m.group(0)
        self.i += len(raw)
        return float(raw) if ("." in raw or "e" in raw or "E" in raw) else int(raw)

    def parse_identifier(self) -> str:
        m = re.match(r"[A-Za-z_$][A-Za-z0-9_$]*", self.src[self.i :])
        if not m:
            raise ValueError(f"Invalid identifier at offset {self.i}: {self.src[self.i : self.i + 20]!r}")
        self.i += len(m.group(0))
        return m.group(0)


def clean_html_to_text(raw_html: str) -> str:
    if not raw_html:
        return ""
    txt = re.sub(r"<br\s*/?>", "\n", raw_html, flags=re.IGNORECASE)
    txt = re.sub(r"</(?:p|div|li|h[1-6])>", "\n", txt, flags=re.IGNORECASE)
    txt = re.sub(r"<[^>]+>", "", txt)
    txt = html.unescape(txt)
    lines = [line.rstrip() for line in txt.splitlines()]
    collapsed = re.sub(r"\n{3,}", "\n\n", "\n".join(lines))
    return collapsed.strip()


def extract_design_dna(root: Path) -> dict[str, Any]:
    styles_path = root / "styles.css"
    css_text = read_utf8_file(styles_path) if styles_path.is_file() else ""
    tokens = {}
    for var_name in ("gold", "gold-bright", "gold-mid", "emerald", "blue", "cyan", "orange", "violet", "pink", "teal"):
        m = re.search(rf"--{re.escape(var_name)}\s*:\s*([^;]+);", css_text)
        if m:
            tokens[var_name] = m.group(1).strip()

    return {
        "brand": "π × ARCHITECT",
        "obsidian_demo_bg": "#07080c",
        "obsidian_site_bg": "#06080e",
        "glass_surface": "linear-gradient(158deg, rgba(20, 27, 46, 0.88), rgba(9, 13, 24, 0.94))",
        "glass_blur": "blur(18px) saturate(145%)",
        "border_hairline": "rgba(255, 255, 255, 0.09)",
        "border_accent": "rgba(212, 160, 36, 0.36)",
        "fonts": {
            "google_css2": "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+Georgian:wght@300;400;500;600;700;800&family=Noto+Serif+Georgian:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
            "sans": "'Noto Sans Georgian', 'Plus Jakarta Sans', sans-serif",
            "display": "'Noto Serif Georgian', 'Cinzel', Georgia, serif",
            "mono": "'JetBrains Mono', 'Noto Sans Georgian', monospace",
        },
        "colors": tokens or {
            "gold": "#d4a024",
            "gold-bright": "#f3c65f",
            "emerald": "#10b981",
            "blue": "#38bdf8",
            "cyan": "#22d3ee",
            "orange": "#fb923c",
            "violet": "#a78bfa",
            "pink": "#f472b6",
            "teal": "#2dd4bf",
        },
        "category_accent_map": {
            "2027": "#fbbf24",
            "agtech": "#10b981",
            "astro": "#818cf8",
            "ai": "#38bdf8",
            "vision": "#22d3ee",
            "robotics": "#fb923c",
            "science": "#a78bfa",
            "apps": "#f472b6",
            "neuro": "#2dd4bf",
        },
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract π × ARCHITECT ventures with clean UTF-8.")
    parser.add_argument("--root", default=".", help="Project root folder (default: current directory)")
    parser.add_argument("--js", default=None, help="Optional explicit path to app.js / script.js")
    parser.add_argument("--out", default="ventures.json", help="Output JSON filename (default: ventures.json)")
    parser.add_argument("--no-mkdirs", action="store_true", help="Do not create missing Demo/... and prompts/ folders")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    js_path = detect_js_source(root, args.js)
    js_text = read_utf8_file(js_path)

    raw_projects = JSLiteralParser(extract_js_literal_slice(js_text, "allProjects", "[", "]")).parse()
    category_meta = JSLiteralParser(extract_js_literal_slice(js_text, "categoryMeta", "{", "}")).parse()
    category_order = JSLiteralParser(extract_js_literal_slice(js_text, "categoryOrder", "[", "]")).parse()

    design_dna = extract_design_dna(root)
    prompts_dir = root / "prompts"
    if not args.no_mkdirs:
        prompts_dir.mkdir(parents=True, exist_ok=True)

    ventures: list[dict[str, Any]] = []
    georgian_valid_count = 0
    mojibake_hits = 0

    for item in raw_projects:
        vid = str(item["id"]).strip()
        cat = str(item["cat"]).strip()
        demo_rel = str(item["demo"]).strip().replace("\\", "/")
        demo_abs = root / demo_rel

        if not args.no_mkdirs:
            demo_abs.parent.mkdir(parents=True, exist_ok=True)

        demo_exists = demo_abs.is_file()
        demo_size = demo_abs.stat().st_size if demo_exists else 0

        title_ge = item["n"]["ge"].strip()
        title_en = item["n"]["en"].strip()
        summary_ge = item["d"]["ge"].strip()
        summary_en = item["d"]["en"].strip()

        detail = item.get("detail", {"ge": "", "en": ""})
        detail_html_ge = detail["ge"].strip()
        detail_html_en = detail["en"].strip()
        detail_clean_ge = clean_html_to_text(detail_html_ge)
        detail_clean_en = clean_html_to_text(detail_html_en)
        if not detail_clean_en and isinstance(item.get("dossier"), dict):
            ds = item["dossier"]
            tl = item.get("tagline") or {}
            def _join_ds(lk: str) -> str:
                parts = [tl[lk]] if tl.get(lk) else []
                for k, lbl in (("hook", "Hook"), ("buyer", "Buyer"), ("ticket", "Ticket"), ("moat", "Moat"), ("mech", "Mechanism"), ("edge", "Edge"), ("guard", "Guardrail")):
                    if isinstance(ds.get(k), dict) and ds[k].get(lk):
                        parts.append(f"{lbl}: {ds[k][lk]}")
                return "\n".join(parts)
            detail_clean_ge = detail_clean_ge or _join_ds("ge")
            detail_clean_en = detail_clean_en or _join_ds("en")

        status_label = item.get("statusLabel", {"ge": "", "en": ""})
        status_ge = status_label["ge"].strip()
        status_en = status_label["en"].strip()

        combined_ge = f"{title_ge} {summary_ge} {detail_clean_ge}"
        if MKHEDRULI_RE.search(combined_ge):
            georgian_valid_count += 1
        if any(has_mojibake(s) for s in (title_ge, summary_ge, detail_clean_ge, title_en, summary_en, detail_clean_en)):
            mojibake_hits += 1

        slug = Path(demo_rel).stem
        cat_info = category_meta.get(cat, {"icon": "◇", "ge": cat, "en": cat})
        accent_hex = design_dna["category_accent_map"].get(cat, "#d4a024")

        ventures.append(
            {
                "id": vid,
                "slug": slug,
                "cat": cat,
                "category_meta": cat_info,
                "accent_hex": accent_hex,
                "status": item["s"],
                "flagship": bool(item.get("flagship", False)),
                "echelon": item.get("echelon", ""),
                "tagline": item.get("tagline", {"ge": "", "en": ""}),
                "highlights": item.get("highlights", {"ge": [], "en": []}),
                "dossier": item.get("dossier", {}),
                "status_label": {"ge": status_ge, "en": status_en},
                "title": {"ge": title_ge, "en": title_en},
                "summary": {"ge": summary_ge, "en": summary_en},
                "detail_html": {"ge": detail_html_ge, "en": detail_html_en},
                "detail_clean": {"ge": detail_clean_ge, "en": detail_clean_en},
                "tags": [str(tag) for tag in item.get("t", [])],
                "demo_path": demo_rel,
                "demo_folder": str(Path(demo_rel).parent).replace("\\", "/"),
                "demo_filename": Path(demo_rel).name,
                "demo_exists": demo_exists,
                "demo_size_bytes": demo_size,
                "prompt_path": f"prompts/{slug}.prompt.md",
                "prompt_filename": f"{slug}.prompt.md",
            }
        )

    payload = {
        "meta": {
            "generated_at": dt.datetime.now(dt.timezone.utc).isoformat(),
            "source_file": str(js_path.relative_to(root)).replace("\\", "/"),
            "project_root": str(root).replace("\\", "/"),
            "count": len(ventures),
            "encoding": "UTF-8",
            "georgian_valid_count": georgian_valid_count,
            "mojibake_hits": mojibake_hits,
            "existing_demos": sum(1 for v in ventures if v["demo_exists"]),
            "missing_demos": sum(1 for v in ventures if not v["demo_exists"]),
        },
        "category_order": category_order,
        "categories": category_meta,
        "design_dna": design_dna,
        "ventures": ventures,
    }

    out_path = root / args.out
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    flat_path = root / "ventures_flat.json"
    flat_path.write_text(json.dumps(ventures, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    csv_path = root / "ventures_manifest.csv"
    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["id", "cat", "status", "title_ge", "title_en", "demo_path", "demo_exists", "tags"])
        for v in ventures:
            writer.writerow(
                [
                    v["id"],
                    v["cat"],
                    v["status"],
                    v["title"]["ge"],
                    v["title"]["en"],
                    v["demo_path"],
                    v["demo_exists"],
                    " | ".join(v["tags"]),
                ]
            )

    print(f"✔ Source parsed:   {js_path.name}")
    print(f"✔ Ventures parsed: {len(ventures)} (Georgian Mkhedruli valid: {georgian_valid_count}/{len(ventures)}, mojibake: {mojibake_hits})")
    print(f"✔ Demo status:     {payload['meta']['existing_demos']} existing / {payload['meta']['missing_demos']} missing")
    print(f"✔ Output written:  {out_path.name}, {flat_path.name}, {csv_path.name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())