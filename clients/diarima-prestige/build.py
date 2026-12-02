import pathlib
js = pathlib.Path("src/i18n.js").read_text()
for n in ("maquette-1","maquette-2"):
    h = pathlib.Path(f"src/{n}.html").read_text().replace("/*I18N*/", js)
    pathlib.Path(f"{n}.html").write_text(h)
print("ok")
