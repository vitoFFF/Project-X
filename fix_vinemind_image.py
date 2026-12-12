import json
import re
import sys
import tempfile
from collections import Counter
from pathlib import Path
from urllib.parse import quote

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg"}
BAD_EXTS = (".html", ".htm", ".md", ".json", ".js", ".css")
IMG_KEYS = (
    "img", "image", "src", "photo", "thumb", "thumbnail",
    "cover", "panel", "poster", "picture", "media", "bg",
    "cardImg", "mediaImg",
)
REGEX_PREV_CHARS = set("=(:,[!&|?{};~^+-*%<>\n")
REGEX_PREV_WORDS = {
    "return", "case", "throw", "typeof", "void",
    "delete", "in", "of", "else", "yield", "await",
}
SKIP_VARS = {
    "document", "window", "location", "Object", "Array",
    "String", "Number", "Math", "JSON", "console", "Date",
}


def find_project_root():
    here = Path(__file__).resolve().parent if "__file__" in globals() else Path.cwd()
    for p in (here, Path.cwd(), Path(r"C:\Users\vito\Desktop\Personal Website")):
        if (p / "app.js").is_file():
            return p
    raise FileNotFoundError(
        "Could not find 'app.js'. Place and run this script inside "
        r"C:\Users\vito\Desktop\Personal Website"
    )


def pick_vine_image(root):
    vine_dir = root / "Demo" / "AgTech" / "VineGarden"
    if not vine_dir.is_dir():
        raise FileNotFoundError(f"Folder not found: {vine_dir}")

    files = [
        p for p in sorted(vine_dir.iterdir())
        if p.is_file() and not p.name.startswith((".", "~$")) and p.suffix.lower() in IMAGE_EXTS
    ]
    if not files:
        files = [
            p for p in sorted(vine_dir.rglob("*"))
            if p.is_file() and not p.name.startswith((".", "~$")) and p.suffix.lower() in IMAGE_EXTS
        ]
    if not files:
        raise FileNotFoundError(f"No image files found inside: {vine_dir}")

    if len(files) == 1:
        return files[0]

    print("Multiple images found in VineGarden:")
    for idx, f in enumerate(files, 1):
        print(f"  [{idx}] {f.relative_to(vine_dir)}")
    try:
        ans = input(f"Select image [1-{len(files)}] (Enter = 1): ").strip()
    except EOFError:
        ans = ""
    if not ans:
        return files[0]
    i = int(ans)
    if 1 <= i <= len(files):
        return files[i - 1]
    raise ValueError("Invalid image number selected.")


def analyze_js(text):
    """Single-pass JS scanner to skip comments/strings/regexes and match braces safely."""
    comments = []
    containers = []
    pair_end = {}
    stack = []
    n = len(text)
    i = 0
    prev_sig = ""
    last_word = ""
    in_word = False

    def skip_template_text(idx):
        while idx < n:
            c = text[idx]
            if c == "\\":
                idx += 2
                continue
            if c == "$" and idx + 1 < n and text[idx + 1] == "{":
                return idx + 2, True
            if c == "`":
                return idx + 1, False
            idx += 1
        return n, False

    while i < n:
        ch = text[i]

        if ch == "/" and i + 1 < n and text[i + 1] in ("/", "*"):
            if text[i + 1] == "/":
                end = text.find("\n", i + 2)
                end = n if end == -1 else end + 1
            else:
                end = text.find("*/", i + 2)
                end = n if end == -1 else end + 2
            comments.append((i, end))
            in_word = False
            i = end
            continue

        if ch == "/" and (prev_sig in REGEX_PREV_CHARS or prev_sig == "" or last_word in REGEX_PREV_WORDS):
            j = i + 1
            in_cls = False
            ok = False
            while j < n:
                rc = text[j]
                if rc in ("\n", "\r"):
                    break
                if rc == "\\":
                    j += 2
                    continue
                if rc == "[":
                    in_cls = True
                elif rc == "]" and in_cls:
                    in_cls = False
                elif rc == "/" and not in_cls:
                    j += 1
                    while j < n and text[j].isalpha():
                        j += 1
                    ok = True
                    break
                j += 1
            if ok:
                prev_sig = "/"
                last_word = ""
                in_word = False
                i = j
                continue

        if ch in ("'", '"'):
            q = ch
            i += 1
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == q:
                    i += 1
                    break
                i += 1
            prev_sig = q
            last_word = ""
            in_word = False
            continue

        if ch == "`":
            i, entered = skip_template_text(i + 1)
            if entered:
                stack.append(("${", i - 2))
                prev_sig = "{"
            else:
                prev_sig = "`"
            last_word = ""
            in_word = False
            continue

        if ch in ("{", "["):
            stack.append((ch, i))
            prev_sig = ch
            last_word = ""
            in_word = False
        elif ch == "}":
            if stack and stack[-1][0] == "${":
                _, s = stack.pop()
                pair_end[s] = i + 1
                i, entered = skip_template_text(i + 1)
                if entered:
                    stack.append(("${", i - 2))
                    prev_sig = "{"
                else:
                    prev_sig = "`"
                last_word = ""
                in_word = False
                continue
            elif stack and stack[-1][0] == "{":
                _, s = stack.pop()
                pair_end[s] = i + 1
                containers.append(("{", s, i + 1))
            prev_sig = "}"
            last_word = ""
            in_word = False
        elif ch == "]":
            if stack and stack[-1][0] == "[":
                _, s = stack.pop()
                pair_end[s] = i + 1
                containers.append(("[", s, i + 1))
            prev_sig = "]"
            last_word = ""
            in_word = False
        elif not ch.isspace():
            prev_sig = ch
            if ch.isalnum() or ch in ("_", "$"):
                last_word = (last_word + ch) if in_word else ch
                in_word = True
            else:
                last_word = ""
                in_word = False
        else:
            in_word = False
            if ch == "\n":
                last_word = ""

        i += 1

    return comments, containers, pair_end


def in_comments(pos, comments):
    return any(s <= pos < e for s, e in comments)


def parse_string_at(text, idx):
    if idx >= len(text) or text[idx] not in ("'", '"', "`"):
        return None
    q = text[idx]
    i = idx + 1
    while i < len(text):
        if text[i] == "\\":
            i += 2
            continue
        if q == "`" and text[i] == "$" and i + 1 < len(text) and text[i + 1] == "{":
            return None
        if text[i] == q:
            return idx, i + 1, text[idx + 1 : i]
        i += 1
    return None


def is_image_value(val):
    v = val.strip().lower()
    if not v or any(v.split("?")[0].endswith(ext) for ext in BAD_EXTS):
        return False
    if "unsplash.com" in v or v.startswith("data:image/"):
        return True
    base = v.split("?")[0].split("#")[0]
    if base.endswith(tuple(IMAGE_EXTS)):
        return True
    if v.startswith(("http://", "https://")) and not base.endswith(BAD_EXTS):
        return True
    return False


def is_unsplash_arg(val):
    v = val.strip()
    return bool(re.match(r"^(?:photo-)?1[3-9]\d{11}-[0-9a-fA-F]{6,}$", v)) or is_image_value(v)


def find_image_expr_in_snippet(snippet, allow_unnamed=True):
    key_pat = (
        r'(?:(?<![\w$])(?:' + "|".join(IMG_KEYS) + r')(?![\w$])'
        r'|(["\'])(?:' + "|".join(IMG_KEYS) + r')\1)\s*:\s*'
    )
    for m in re.finditer(key_pat, snippet):
        vs = m.end()
        s_res = parse_string_at(snippet, vs)
        if s_res:
            ss, se, raw = s_res
            base = raw.strip().lower().split("?")[0]
            if not base.endswith(BAD_EXTS) and "GURIA" not in raw.upper():
                return ss, se, snippet[ss:se]
        c_res = re.match(r'([a-zA-Z_$][\w$]*)\s*\(\s*([\'"])([^\'"\\\n]+)\2\s*\)', snippet[vs:])
        if c_res and not c_res.group(3).lower().endswith(BAD_EXTS):
            return vs, vs + c_res.end(), c_res.group(0)

    if not allow_unnamed:
        return None

    for m in re.finditer(r'([a-zA-Z_$][\w$]*)\s*\(\s*([\'"])([^\'"\\\n]+)\2\s*\)', snippet):
        if is_unsplash_arg(m.group(3)):
            return m.start(), m.end(), m.group(0)

    i = 0
    while i < len(snippet):
        if snippet[i] in ("'", '"', "`"):
            s_res = parse_string_at(snippet, i)
            if s_res:
                ss, se, raw = s_res
                if is_image_value(raw):
                    return ss, se, snippet[ss:se]
                i = se
                continue
        i += 1
    return None


def patch_app_js(text, web_src):
    replacement_json = json.dumps(web_src)
    comments, containers, pair_end = analyze_js(text)

    # Strategy 1: Immediate #06 entry enclosing "GURIA MICROCLIMATE"
    for m in re.finditer(r"GURIA\s+MICROCLIMATE", text, re.IGNORECASE):
        if in_comments(m.start(), comments):
            continue
        for _, cs, ce in containers:
            if cs <= m.start() < ce and (ce - cs) <= 750:
                sub = text[cs:ce]
                if len(re.findall(r'["\']\d{2}["\']\s*:', sub)) > 1:
                    continue
                hit = find_image_expr_in_snippet(sub, allow_unnamed=True)
                if hit:
                    rs, re_, old_expr = hit
                    if old_expr == replacement_json:
                        return text, old_expr, replacement_json, False
                    new_text = text[: cs + rs] + replacement_json + text[cs + re_ :]
                    return new_text, old_expr, replacement_json, True

    # Strategy 2: Project "06" / slug key in a media map
    for m in re.finditer(r'(["\'])(?:06|06-vine-mind-chkhaveri-vineyard)\1\s*:', text):
        if in_comments(m.start(), comments):
            continue
        vs = m.end()
        while vs < len(text) and text[vs].isspace():
            vs += 1
        enclosing = next(((cs, ce) for _, cs, ce in containers if cs <= m.start() < ce), (0, len(text)))
        ctx_slice = text[enclosing[0] : enclosing[1]]

        if vs < len(text) and text[vs] in ("{", "[") and vs in pair_end:
            ve = pair_end[vs]
            if (ve - vs) <= 750:
                hit = find_image_expr_in_snippet(text[vs:ve], allow_unnamed=True)
                if hit:
                    rs, re_, old_expr = hit
                    if old_expr == replacement_json:
                        return text, old_expr, replacement_json, False
                    return text[: vs + rs] + replacement_json + text[vs + re_ :], old_expr, replacement_json, True

        s_res = parse_string_at(text, vs)
        if s_res:
            ss, se, raw = s_res
            if is_image_value(raw) or (is_unsplash_arg(raw) and "unsplash" in ctx_slice.lower()):
                old_expr = text[ss:se]
                if old_expr == replacement_json:
                    return text, old_expr, replacement_json, False
                return text[:ss] + replacement_json + text[se:], old_expr, replacement_json, True

        c_res = re.match(r'([a-zA-Z_$][\w$]*)\s*\(\s*([\'"])([^\'"\\\n]+)\2\s*\)', text[vs:])
        if c_res:
            fn_name, arg = c_res.group(1), c_res.group(3)
            if is_unsplash_arg(arg) or "unsplash" in ctx_slice.lower() or re.search(
                rf"\b{re.escape(fn_name)}\b[^;{{]*unsplash", text
            ):
                old_expr = c_res.group(0)
                return text[:vs] + replacement_json + text[vs + c_res.end() :], old_expr, replacement_json, True

    # Strategy 3: Explicit image property inside the #06 VINE MIND project object
    for m in re.finditer(r'(?:["\']?)id(?:["\']?)\s*:\s*(["\'])06\1', text):
        if in_comments(m.start(), comments):
            continue
        for kind, cs, ce in containers:
            if kind == "{" and cs <= m.start() < ce and (ce - cs) <= 25000:
                sub = text[cs:ce]
                if "VINE MIND" in sub or "06-vine-mind" in sub:
                    hit = find_image_expr_in_snippet(sub, allow_unnamed=False)
                    if hit:
                        rs, re_, old_expr = hit
                        if old_expr == replacement_json:
                            return text, old_expr, replacement_json, False
                        return text[: cs + rs] + replacement_json + text[cs + re_ :], old_expr, replacement_json, True
                break

    # Strategy 4: Targeted id === '06' override inside .card-media <img src="...">
    for m in re.finditer(r"card-media", text):
        if in_comments(m.start(), comments):
            continue
        func_span = next(
            ((cs, ce) for kind, cs, ce in containers if kind == "{" and cs <= m.start() < ce and 80 <= (ce - cs) <= 15000),
            None,
        )
        if not func_span:
            continue
        fs, fe = func_span
        window = text[m.end() : min(fe, m.end() + 450)]
        src_m = re.search(r'\bsrc\s*=\s*(["\'])\$\{', window)
        if not src_m:
            continue
        brace_idx = m.end() + src_m.end() - 2  # position of '$' in '${'
        if brace_idx not in pair_end:
            continue
        expr_start = m.end() + src_m.end()
        expr_end = pair_end[brace_idx] - 1
        expr = text[expr_start:expr_end].strip()

        prev_m = re.match(
            r'^\(String\([^)]+\)\s*===\s*(["\'])06\1(?:\s*\|\|\s*[^)]+)?\)\s*\?\s*(["\'])([^"\']+)\2\s*:',
            expr,
        )
        if prev_m:
            old_path = prev_m.group(3)
            if old_path == web_src:
                return text, old_path, web_src, False
            new_expr = expr[: prev_m.start(3)] + web_src + expr[prev_m.end(3) :]
            return text[:expr_start] + new_expr + text[expr_end:], old_path, web_src, True

        scope_before = text[fs : m.start()]
        vars_found = [
            v for v in re.findall(r"\b([a-zA-Z_$][\w$]*)\.(?:id|cat|slug|tagline|title|demo_path)\b", scope_before)
            if v not in SKIP_VARS
        ]
        if not vars_found:
            continue
        var = Counter(vars_found).most_common(1)[0][0]
        q = "'" if src_m.group(1) == '"' else '"'
        new_expr = f"(String({var}.id) === {q}06{q} || {var}.id === 6) ? {q}{web_src}{q} : ({expr})"
        return text[:expr_start] + new_expr + text[expr_end:], expr, new_expr, True

    raise RuntimeError(
        "Could not safely locate project #06's card image in app.js.\n"
        "No files were modified."
    )


def main():
    root = find_project_root()
    app_js = root / "app.js"
    img_path = pick_vine_image(root)

    rel_parts = img_path.relative_to(root).parts
    web_src = "/".join(quote(part, safe="-._~") for part in rel_parts)

    with open(app_js, "r", encoding="utf-8", newline="") as f:
        original = f.read()

    updated, old_val, new_val, changed = patch_app_js(original, web_src)

    print(f"Project root : {root}")
    print(f"Image found  : {img_path}")
    print(f"Web path set : {web_src}")

    if not changed:
        print("Status       : Already up to date (nothing modified).")
        return

    backup = Path(tempfile.gettempdir()) / "pi_architect_app_js_backup.js"
    with open(backup, "w", encoding="utf-8", newline="") as f:
        f.write(original)

    with open(app_js, "w", encoding="utf-8", newline="") as f:
        f.write(updated)

    print(f"Backup saved : {backup}")
    print(f"Replaced     : {old_val}")
    print(f"With         : {new_val}")
    print("Done! Reload your site (Ctrl+F5 if cached by Service Worker).")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        sys.exit(1)