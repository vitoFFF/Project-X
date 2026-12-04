#!/usr/bin/env python3
# π × ARCHITECT — Parallel 2-Part Luxury Website + 3D Digital Twin Server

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

N8N_BASE_URL = "https://smartview3.app.n8n.cloud"
N8N_BUILD_URL = f"{N8N_BASE_URL}/webhook/architect/build"
ROOT = Path(__file__).resolve().parent
SHELL_PATH = ROOT / "demo_shell.html"
MOJIBAKE_RE = re.compile(r"(\uFFFD|áƒ|Ã[\u0080-\u00BF]|Ð[\u0080-\u00BF])")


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


def assemble_html(venture: dict[str, Any], scene_module: dict[str, Any]) -> str:
    if not SHELL_PATH.is_file():
        raise FileNotFoundError("demo_shell.html not found in project root")
    shell = SHELL_PATH.read_text(encoding="utf-8")

    payload_obj = {
        "archetype": scene_module.get("archetype") or "",
        "stageFloor": scene_module.get("stageFloor") or "",
        "tickerLines": scene_module.get("tickerLines") or [],
        "controls": scene_module.get("controls") or [],
        "i18n": scene_module["i18n"],
        "sliders": scene_module.get("sliders") or [],
        "cameraPresets": scene_module.get("cameraPresets") or [],
        "tags": venture.get("tags", []),
        "website": scene_module.get("website") or {},
        "dossier": {
            "id": venture.get("id", ""),
            "cat": venture.get("cat", ""),
            "status": venture.get("status_label", {}),
            "category": venture.get("category_meta", {}),
            "title": venture.get("title", {}),
            "summary": venture.get("summary", {}),
            "detailHtml": venture.get("detail_html", {}),
        },
    }
    payload_json = json.dumps(payload_obj, ensure_ascii=False).replace("</", "<\\/")
    scene_code = str(scene_module["sceneCode"]).strip().replace("</script", "<\\/script")

    html = shell.replace("__PAGE_TITLE__", f"#{venture['id']} — {venture['title']['en']} | π × ARCHITECT")
    html = html.replace("__ACCENT_HEX__", str(venture.get("accent_hex") or "#d4a024"))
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


class ArchitectHandler(SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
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

            manifest = json.loads((ROOT / "ventures.json").read_text(encoding="utf-8"))
            venture = next((v for v in manifest["ventures"] if str(v["id"]) == project_id), None)
            if not venture:
                self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": f"Venture #{project_id} not found"})
                return

            style_hint = str(body.get("style_hint") or "auto")
            print(f"[#{project_id}] Building 3D Scene + Editorial Website in parallel via n8n Cloud...")

            with ThreadPoolExecutor(max_workers=2) as pool:
                f_scene = pool.submit(
                    post_n8n,
                    {"venture": venture, "style_hint": style_hint, "mode": "scene"},
                    112,
                )
                f_web = pool.submit(
                    post_n8n,
                    {"venture": venture, "style_hint": style_hint, "mode": "website"},
                    112,
                )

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

            html_out = assemble_html(venture, scene_module)
            if MOJIBAKE_RE.search(html_out):
                raise RuntimeError("Mojibake detected in assembled HTML")

            backup_rel = backup_file(venture["demo_path"])
            demo_abs = ROOT / venture["demo_path"]
            demo_abs.parent.mkdir(parents=True, exist_ok=True)
            demo_abs.write_text(html_out, encoding="utf-8")

            print(
                f"[#{project_id}] ✔ Saved {venture['demo_path']} "
                f"({len(html_out)} chars, website={has_website}, QA=True)"
            )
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
    print(f"✔ π × ARCHITECT (Parallel Luxury Site + 3D Twin) running at http://localhost:{port}")
    print(f"✔ Webhook: {N8N_BUILD_URL}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()