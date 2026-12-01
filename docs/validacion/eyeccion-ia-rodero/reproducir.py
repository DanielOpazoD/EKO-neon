"""Reacquire the apical windows and match each blind reading to its own calibrated beat."""
import argparse
import json
from pathlib import Path
import subprocess
import sys

here = Path(__file__).resolve().parent
root = here.parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("origin", help="Local Vite server with the native Rodero volume")
parser.add_argument("output", type=Path)
args = parser.parse_args()
output = args.output.resolve()
study = json.loads((here / "sondas.json").read_text())
common = study["common"]
case, model = common["caseId"], common["anatomy"]
clock = None

for label, window in study["windows"].items():
    record = {**common, **window}
    for field in ("settings", "spectral"):
        record[field] = {**common[field], **window.get(field, {})}
    source = output / "registros" / label
    saved = source / case / model / "consola.json"
    saved.parent.mkdir(exist_ok=True, parents=True)
    saved.write_text(json.dumps(record, indent=2) + "\n")
    target = output / "cines" / label
    subprocess.run(["node", "--import", "tsx", "scripts/replayAorticCwCine.mjs",
                    args.origin, source, target, case, model], cwd=root, check=True)
    for angle in (0, 14):
        cine = json.loads((target / case / model / f"{angle}-medida.json").read_text())
        beat = [cine[k] for k in ("beat", "times", "startS", "endS", "cineDurationS")]
        if clock is None:
            clock = beat
        if clock != beat:
            raise ValueError(f"El reloj cambió en {label} a {angle} grados")

subprocess.run([sys.executable, "scripts/compareAorticCwReadings.py", output / "cines",
                here / "clave.json", here / "puntos.json", output / "lecturas.csv",
                "--spectral-edge"], cwd=root, check=True)
