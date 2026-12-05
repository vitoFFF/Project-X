#!/usr/bin/env python3
# π × ARCHITECT — Category-Dynamic Luxury Website + 3D Digital Twin Server

from __future__ import annotations

import datetime as dt
import json
import re
import shutil
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

try:
    from extract_ventures import JSLiteralParser, extract_js_literal_slice, read_utf8_file
except Exception:
    JSLiteralParser = None  # type: ignore

N8N_BASE_URL = "https://smartview3.app.n8n.cloud"
N8N_BUILD_URL = f"{N8N_BASE_URL}/webhook/architect/build"
ROOT = Path(__file__).resolve().parent
SHELL_PATH = ROOT / "demo_shell.html"
MOJIBAKE_RE = re.compile(r"(\uFFFD|áƒ|Ã[\u0080-\u00BF]|Ð[\u0080-\u00BF])")

CAT_ARCHETYPES = {
    "agtech": "spatial-atlas",
    "astro": "orbital-terminal",
    "ai": "swarm-nexus",
    "vision": "tactical-cv",
    "robotics": "cad-horology",
    "science": "science-monograph",
    "apps": "product-stage",
    "neuro": "neuro-oscilloscope",
}

CAT_STYLE_HINTS = {
    "agtech": "spatial-atlas | Sculpt 3D agricultural terrain(), vine/crop rows, solar LoRa beacon() masts, curved flow() telemetry & survey drone.",
    "astro": (
        "orbital-terminal | Deep-space orbital command aesthetic (stageFloor='orbital'). "
        "Sculpt rotating celestial bodies/asteroids/satellites, golden ecliptic orbitRing() arcs, laser NIR spectroscopy beams, "
        "Earth/Lagrange reference beacons, and drawOverlay() orbital uncertainty or spectral plot."
    ),
    "ai": "swarm-nexus | Sculpt floating modular agent cores with label(), orbital nexus rings, high-speed flow() conduits & verifier monolith.",
    "vision": "tactical-cv | Sculpt calibrated frustum() camera arrays, bounding-box bbox() tracked targets, spatial zone grid & drawOverlay() confidence curve.",
    "robotics": "cad-horology | Sculpt precision pedestal(), cycloidal orbitRing() gears, articulated joints & explodeRegister() CAD separation.",
    "science": "science-monograph | Sculpt mathematical phase-space attractors, harmonic epicycles, undulating manifolds & drawOverlay() phase portrait.",
    "apps": "product-stage | Sculpt sleek luxury platform architecture, regional/network hub beacon() nodes, live routing flow() arcs & glass telemetry screens.",
    "neuro": "neuro-oscilloscope | Sculpt 3D cortical lattice, oscillating concentric EEG wave rings, electrode beacons & drawOverlay() EEG waveform.",
}

NEO_BROKER_HINT = (
    "orbital-terminal | FLAGSHIP BLOOMBERG ASTEROID TERMINAL (#74 NEO BROKER): Use stageFloor='orbital'. "
    "Sculpt a glowing solar ecliptic system with Earth orbitRing(), 3-5 rotating irregular M-Type (metallic gold/platinum) and C-Type (icy cyan) "
    "asteroids, a potentially hazardous PHA asteroid with a red/amber Lyapunov uncertainty cone, a Lambert Delta-V transfer arc using conduit()+flow(), "
    "and a scanning NIR spectroscopy laser beam. Controls: param1=Time Horizon (Years 10..100), param2=Target Class (All / M-Type / PHA), "
    "param3=Toggle Delta-V Transfer Arc. drawOverlay() must render a live 100-Yr Lyapunov Divergence & Spectral Assay plot."
)


def load_app_dossier_map() -> dict[str, dict[str, Any]]:
    app_js = ROOT / "app.js"
    if not app_js.is_file() or JSLiteralParser is None:
        return {}
    try:
        js_text = read_utf8_file(app_js)
        raw_projects = JSLiteralParser(extract_js_literal_slice(js_text, "allProjects", "[", "]")).parse()
        return {str(p.get("id", "")).strip(): p for p in raw_projects if isinstance(p, dict)}
    except Exception:
        return {}


def build_dossier_payload(venture: dict[str, Any], raw_proj: dict[str, Any] | None) -> tuple[dict[str, str], dict[str, Any]]:
    ds = (raw_proj or {}).get("dossier") or {}
    tagline = (raw_proj or {}).get("tagline") or {}

    def pick_lang(lang_key: str) -> str:
        chunks: list[str] = []
        if tagline.get(lang_key):
            chunks.append(str(tagline[lang_key]))
        for key, lbl in (
            ("hook", "Hook"),
            ("buyer", "Target Buyer"),
            ("ticket", "Commercial Ticket"),
            ("moat", "Moat"),
            ("mech", "Mechanism"),
            ("edge", "Unfair Edge"),
            ("guard", "Guardrail"),
        ):
            val = ds.get(key, {})
            if isinstance(val, dict) and val.get(lang_key):
                chunks.append(f"{lbl}: {val[lang_key]}")
        return "\n".join(chunks)

    clean = venture.get("detail_clean") or {"ge": "", "en": ""}
    if not str(clean.get("en", "")).strip() and ds:
        clean = {"ge": pick_lang("ge"), "en": pick_lang("en")}

    dossier_out = {
        "id": venture.get("id", ""),
        "cat": venture.get("cat", ""),
        "status": venture.get("status_label", {}),
        "category": venture.get("category_meta", {}),
        "title": venture.get("title", {}),
        "summary": venture.get("summary", {}),
        "detailHtml": venture.get("detail_html", {}),
        "buyer": ds.get("buyer", {}),
        "ticket": ds.get("ticket", {}),
        "moat": ds.get("moat", {}),
        "hook": ds.get("hook", {}),
        "mech": ds.get("mech", {}),
        "edge": ds.get("edge", {}),
        "guard": ds.get("guard", {}),
    }
    return clean, dossier_out


def post_n8n(payload: dict[str, Any], timeout: int = 112) -> dict[str, Any]:
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        N8N_BUILD_URL,
        data=data,
        headers={"Content-Type": "application/json; charset=utf-8", "Accept": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"n8n HTTP {e.code}: {e.read().decode('utf-8', errors='replace')[:400]}") from e
    except urllib.error.URLError as e:
        raise RuntimeError(f"n8n connection error: {e.reason}") from e


def assemble_html(venture: dict[str, Any], scene_module: dict[str, Any], dossier_out: dict[str, Any]) -> str:
    if not SHELL_PATH.is_file():
        raise FileNotFoundError("demo_shell.html not found in project root")
    shell = SHELL_PATH.read_text(encoding="utf-8")

    cat = str(venture.get("cat", "apps")).lower().strip()
    archetype = str(scene_module.get("archetype") or "").strip()
    if cat == "astro" or not archetype:
        archetype = CAT_ARCHETYPES.get(cat, "product-stage")

    stage_floor = str(scene_module.get("stageFloor") or "").strip()
    if cat == "astro" and stage_floor in ("", "radar", "minimal"):
        stage_floor = "orbital"

    payload_obj = {
        "archetype": archetype,
        "stageFloor": stage_floor,
        "tickerLines": scene_module.get("tickerLines") or [],
        "controls": scene_module.get("controls") or [],
        "i18n": scene_module["i18n"],
        "sliders": scene_module.get("sliders") or [],
        "cameraPresets": scene_module.get("cameraPresets") or [],
        "tags": venture.get("tags", []),
        "website": scene_module.get("website") or {},
        "dossier": dossier_out,
    }
    payload_json = json.dumps(payload_obj, ensure_ascii=False).replace("</", "<\\/")
    scene_code = str(scene_module["sceneCode"]).strip().replace("</script", "<\\/script")

    accent = str(venture.get("accent_hex") or "#d4a024")
    if cat == "astro" and accent.lower() == "#d4a024":
        accent = "#818cf8"

    html = shell.replace("__PAGE_TITLE__", f"#{venture['id']} — {venture['title']['en']} | π × ARCHITECT")
    html = html.replace("__ACCENT_HEX__", accent)
    html = html.replace("__VENTURE_BADGE__", f"#{venture['id']} // {venture['category_meta']['en'].upper()}")
    html = html.replace("__SCENE_PAYLOAD_JSON__", payload_json)
    html = html.replace("/*__SCENE_BUILD_JS__*/", scene_code)
    return html


def backup_file(rel_path: str) -> str | None:
    target = ROOT / rel_path
    if not target.is_file():
        return None
    stamp = dt.datetime.now().strftime("%Y%m%d_%H%M%S")
    bak = ROOT / "Demo_backup" / f"{rel_path}.{stamp}.bak"
    bak.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(target, bak)
    return str(bak.relative_to(ROOT)).replace("\\", "/")


def mark_demo_live(manifest_path: Path, project_id: str, html_len: int) -> None:
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        for v in manifest.get("ventures", []):
            if str(v.get("id")) == project_id:
                v["demo_exists"] = True
                v["demo_size_bytes"] = html_len
                break
        if isinstance(manifest.get("meta"), dict):
            manifest["meta"]["existing_demos"] = sum(1 for v in manifest["ventures"] if v.get("demo_exists"))
            manifest["meta"]["missing_demos"] = sum(1 for v in manifest["ventures"] if not v.get("demo_exists"))
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    except Exception:
        pass

    app_js = ROOT / "app.js"
    if app_js.is_file():
        try:
            with app_js.open("r", encoding="utf-8", newline="") as f:
                js_text = f.read()
            pat = re.compile(rf'("id"\s*:\s*"{re.escape(project_id)}"(?:(?!"id"\s*:)[\s\S])*?"demoLive"\s*:\s*)false')
            new_js, count = pat.subn(r"\1true", js_text, count=1)
            if count:
                with app_js.open("w", encoding="utf-8", newline="") as f:
                    f.write(new_js)
        except Exception:
            pass


class ArchitectHandler(SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Architect-Pin")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        self.send_response(HTTPStatus.NO_CONTENT)
        self.end_headers()

    def send_json(self, code: int, data: dict[str, Any]) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_POST(self) -> None:
        if self.path.split("?")[0] != "/__architect/generate":
            self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Unknown endpoint"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
            project_id = str(body.get("project_id", "")).strip()
            if project_id.isdigit() and len(project_id) == 1:
                project_id = "0" + project_id

            manifest_path = ROOT / "ventures.json"
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            venture = next((v for v in manifest["ventures"] if str(v["id"]) == project_id), None)
            if not venture:
                self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": f"Venture #{project_id} not found"})
                return

            app_map = load_app_dossier_map()
            enriched_clean, dossier_out = build_dossier_payload(venture, app_map.get(project_id))
            venture_for_n8n = dict(venture)
            venture_for_n8n["detail_clean"] = enriched_clean

            cat = str(venture.get("cat", "apps")).lower().strip()
            style_hint = str(body.get("style_hint") or "auto")
            if style_hint == "auto":
                style_hint = NEO_BROKER_HINT if project_id == "74" else CAT_STYLE_HINTS.get(cat, "auto")

            print(f"[#{project_id}] ({cat}) Building Category-Dynamic 3D Scene + Website via n8n Cloud...")

            with ThreadPoolExecutor(max_workers=2) as pool:
                f_scene = pool.submit(post_n8n, {"venture": venture_for_n8n, "style_hint": style_hint, "mode": "scene"}, 112)
                f_web = pool.submit(post_n8n, {"venture": venture_for_n8n, "style_hint": style_hint, "mode": "website"}, 112)
                res_scene = f_scene.result()
                try:
                    res_web = f_web.result()
                except Exception as web_exc:
                    print(f"[#{project_id}] Website call skipped ({web_exc}); using dossier fallback.", file=sys.stderr)
                    res_web = {}

            if not res_scene.get("ok") or not res_scene.get("qa_passed") or not res_scene.get("scene_module"):
                raise RuntimeError(res_scene.get("error") or f"QA failed: {res_scene.get('qa_errors')}")

            scene_module = res_scene["scene_module"]
            has_website = False
            if res_web.get("ok") and res_web.get("website"):
                scene_module["website"] = res_web["website"]
                has_website = True
            elif scene_module.get("website"):
                has_website = True

            html_out = assemble_html(venture, scene_module, dossier_out)
            if MOJIBAKE_RE.search(html_out):
                raise RuntimeError("Mojibake detected in assembled HTML")

            backup_rel = backup_file(venture["demo_path"])
            demo_abs = ROOT / venture["demo_path"]
            demo_abs.parent.mkdir(parents=True, exist_ok=True)
            demo_abs.write_text(html_out, encoding="utf-8")
            mark_demo_live(manifest_path, project_id, len(html_out))

            print(f"[#{project_id}] ✔ Saved {venture['demo_path']} ({len(html_out)} chars, website={has_website}, QA=True)")
            self.send_json(
                HTTPStatus.OK,
                {
                    "ok": True,
                    "id": project_id,
                    "demo_path": venture["demo_path"],
                    "backup_path": backup_rel,
                    "qa_passed": True,
                    "qa_errors": [],
                    "qa_stats": {
                        "chars": len(html_out),
                        "scene_chars": res_scene.get("qa_stats", {}).get("chars", 0),
                        "has_website": has_website,
                    },
                },
            )
        except Exception as exc:
            print(f"[ERROR] {exc}", file=sys.stderr)
            self.send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"ok": False, "error": str(exc)})


def main() -> None:
    port = 8080
    handler = partial(ArchitectHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"✔ π × ARCHITECT (Category-Dynamic Site + 3D Twin) running at http://localhost:{port}")
    print(f"✔ Webhook: {N8N_BUILD_URL}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()