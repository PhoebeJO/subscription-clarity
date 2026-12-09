"""Copy the analysis engine and 條款庫 from ../index.html into engine.js.

Run after changing index.html (e.g. after the weekly terms check):
    python build_engine.py
"""
import pathlib
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

here = pathlib.Path(__file__).resolve().parent
src = (here.parent / "index.html").read_text(encoding="utf-8")

start = src.index("const FP=")
end = src.index("const LS=")
core = src[start:end]
qa = "\n".join(
    line for line in src.splitlines() if line.startswith(("const INT=", "const QUICK="))
)
if "const INT=" not in qa or "const QUICK=" not in qa:
    raise SystemExit("INT/QUICK not found in index.html")

names = "LIB,PRESETS,FIELDS,CL,CY,PERM,INT,QUICK,analyze,watch,risk,level,verdict"
out = (
    "// 由 build_engine.py 從 ../index.html 自動產生，請勿直接修改。\n"
    "var SC=(()=>{\n" + core + qa + f"\nreturn{{{names}}};\n}})();\n"
)
(here / "engine.js").write_text(out, encoding="utf-8")
m = re.search(r"l\.tag='([^']*)'", core)
print(f"engine.js written ({len(out):,} chars); library tag: {m.group(1) if m else '?'}")
