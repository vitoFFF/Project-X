from pathlib import Path
import re

file_path = Path(r"c:\Users\vito\Desktop\Personal Website\Demo\AgTech\06-vine-mind-chkhaveri-vineyard.html")
text = file_path.read_text(encoding="utf-8")

# Join the broken multiline string literal back into a single line
fixed_text, count = re.subn(
    r'"#include <begin_vertex>\\n\s+vec4 _gPos',
    lambda _: '"#include <begin_vertex>\\nvec4 _gPos',
    text,
)

if count > 0:
    file_path.write_text(fixed_text, encoding="utf-8")
    print(f"Success: Fixed {count} occurrence(s) in {file_path.name}")
else:
    print("Pattern not found — the file may already be fixed or formatted differently.")