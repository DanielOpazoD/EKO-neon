"""Synchronize two native Doppler cines by acquisition time. No optical flow or generated intermediate frames."""
import argparse
import bisect
import json
import math
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw
from renderColorJet import font


def render(first, second, output, still_ms=None):
    folders = [first, second]
    studies = [json.loads((directory / "serie.json").read_text()) for directory in folders]
    before, after = studies
    assert all(before[key] == after[key] for key in ("id", "anatomy", "probes", "settings", "dt"))
    assert {k: v for k, v in before["originalColor"].items() if k != "parallelReceive"} == {
        k: v for k, v in after["originalColor"].items() if k != "parallelReceive"}
    w, h = before["width"], before["height"]
    output.parent.mkdir(parents=True, exist_ok=True)

    def compose(rows, zoom=False):
        canvas = Image.new("RGB", (2 * w + 4, h + 80), "#101820")
        draw = ImageDraw.Draw(canvas)
        for side, (row, folder, label) in enumerate(zip(rows, folders, ("Antes", "Después"))):
            pic = Image.open(folder / row["file"]).convert("RGB")
            # Outline only the acquired angular edges. Both have the same scan-conversion mapping.
            scene = row["geometry"]
            apex = (w / 2, 14)
            pen = ImageDraw.Draw(pic)
            for angle in (row["framing"]["lo"], row["framing"]["hi"]):
                for tenth in range(math.ceil(before["color"]["boxRMinCm"] * 10), int(before["color"]["boxRMaxCm"] * 10), 4):
                    pts = [(apex[0]+r*scene["px"]*math.sin(angle), apex[1]+r*scene["px"]*math.cos(angle))
                           for r in (tenth / 10, tenth / 10 + 0.17)]
                    pen.line(pts, fill="#9ea8af", width=1)
            if zoom:
                g = rows[0]["geometry"]
                x, y = round(g["x"]), round(g["y"])
                pic = pic.crop((x-128,y-64,x+72,y+96)).resize((w,h),Image.Resampling.BICUBIC)
            x = side * (w+4)
            canvas.paste(pic,(x,38))
            draw.text((x+12,9), f'{label}  ·  {1000*row["phase"]*row["rr"]:.0f} ms', font=font(19),fill="white")
        maneuver = ("Centro", "+4°", "−4°", "Regreso al centro")[rows[0]["station"]]
        draw.text((12,h+49),f"{maneuver}   ·   Nyquist ±0,68 m/s   ·   Ganancia 0 dB   ·   Los trazos indican los bordes de cada caja",font=font(17),fill="white")
        return canvas

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        listing = ["ffconcat version 1.0"]
        best = None
        fallback = None
        index = 0
        for station in range(4):
            frames = [[r for r in s["frames"] if r["station"] == station] for s in studies]
            times = [[round(r["time"], 8) for r in group] for group in frames]
            start, stop = max(t[0] for t in times), min(t[-1] for t in times)
            union = sorted({t for clock in times for t in clock if start <= t <= stop})
            for i, t in enumerate(union):
                rows = [group[bisect.bisect_right(clock,t)-1] for group,clock in zip(frames,times)]
                name=f"{index:05d}.png"
                compose(rows).save(tmp/name)
                if station in (0,3) and abs(rows[0]["time"]-rows[1]["time"])<1e-7:
                    if fallback is None:
                        fallback = rows
                    elapsed = 1000 * rows[0]["phase"] * rows[0]["rr"]
                    if still_ms is not None or min(r["q"] for r in rows) > 1:
                        score = -abs(elapsed - still_ms) if still_ms is not None else rows[1]["framing"]["distal"] - rows[0]["framing"]["distal"]
                        if best is None or score > best[0]:
                            best = (score, rows)
                delay=union[i+1]-t if i+1<len(union) else before["dt"]
                listing.extend((f"file {name}","option framerate 120",f"duration {delay:.8f}"))
                index+=1
        if best or fallback:
            compose(best[1] if best else fallback, zoom=bool(best)).save(output.with_suffix(".jpg"),quality=95)
        listing.extend((f"file {name}","option framerate 120"))
        manifest=tmp/"frames.txt";manifest.write_text("\n".join(listing)+"\n")
        subprocess.run(["ffmpeg","-loglevel","error","-y","-safe","0","-f","concat","-i",str(manifest),"-vf","fps=60","-an","-c:v","libx264","-crf","18","-pix_fmt","yuv420p","-movflags","+faststart",str(output)],check=True)


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    for name in ("before","after","out"): parser.add_argument(name,type=Path)
    parser.add_argument("--still-ms", type=float, help="Select the simultaneous native pair nearest this beat time in the central plane")
    args=parser.parse_args()
    render(args.before,args.after,args.out,args.still_ms)
