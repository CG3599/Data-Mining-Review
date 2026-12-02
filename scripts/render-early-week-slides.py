"""Render Week 1-9 lecture PDFs as lazy-loaded WebP slide previews."""
from __future__ import annotations

import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
PDF_DIR = ROOT / "lectures"
OUTPUT_DIR = ROOT / "figures" / "slides"
TEMP_ROOT = ROOT / "tmp" / "pdfs"
WIDTH, HEIGHT = 1248, 702
LECTURES = {
    1: ("DM_week1_introduction.pdf", 70),
    2: ("DM_week2_preprocessing.pdf", 111),
    4: ("DM_week4.pdf", 70),
    6: ("DM_week6.pdf", 82),
    7: ("DM_week7.pdf", 92),
    9: ("DM_week9.pdf", 67),
}


def main() -> None:
    renderer = shutil.which("pdftoppm")
    if not renderer:
        raise SystemExit("pdftoppm was not found in PATH")
    TEMP_ROOT.mkdir(parents=True, exist_ok=True)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    for week, (filename, expected_pages) in LECTURES.items():
        pdf = PDF_DIR / filename
        destination = OUTPUT_DIR / f"week{week}"
        destination.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix=f"week{week}-", dir=TEMP_ROOT) as temp_name:
            temp = Path(temp_name).resolve()
            if TEMP_ROOT.resolve() not in temp.parents:
                raise RuntimeError(f"Unsafe temporary path: {temp}")
            prefix = temp / "slide"
            subprocess.run(
                [
                    renderer,
                    "-png",
                    "-scale-to-x",
                    str(WIDTH),
                    "-scale-to-y",
                    str(HEIGHT),
                    str(pdf),
                    str(prefix),
                ],
                check=True,
            )
            pages = sorted(temp.glob("slide-*.png"))
            if len(pages) != expected_pages:
                raise RuntimeError(
                    f"Week {week}: expected {expected_pages} pages, got {len(pages)}"
                )
            for page, source in enumerate(pages, 1):
                target = destination / f"{page}.webp"
                with Image.open(source) as image:
                    image.convert("RGB").save(
                        target, "WEBP", quality=72, method=4, exact=True
                    )
                with Image.open(target) as rendered:
                    if rendered.size != (WIDTH, HEIGHT):
                        raise RuntimeError(
                            f"Unexpected size for {target}: {rendered.size}"
                        )
                total += 1
        print(f"Week {week}: rendered {expected_pages} slides")
    print(f"Rendered and verified {total} slide previews")


if __name__ == "__main__":
    main()
