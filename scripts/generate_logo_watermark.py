from pathlib import Path
from PIL import Image, ImageFilter

PROJECT_DIR = Path(
    r"c:/Users/Informatico/Documents/antigravity/optimistic-carson/fusion-newen"
)
SRC_LOGO = PROJECT_DIR / "public" / "images" / "brand" / "logo-fusion-newen.jpg"
OUT_INK = PROJECT_DIR / "public" / "images" / "brand" / "logo-watermark-ink.png"
OUT_LIGHT = PROJECT_DIR / "public" / "images" / "brand" / "logo-watermark-light.png"


def build_variant(alpha: Image.Image, rgb: tuple[int, int, int], out_path: Path) -> None:
    w, h = alpha.size
    rgba = Image.new("RGBA", (w, h), (*rgb, 0))
    rgba.putalpha(alpha)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(out_path, "PNG")

    check = Image.open(out_path)
    assert check.size == (1000, 1000), f"Unexpected size for {out_path}: {check.size}"
    assert check.mode == "RGBA", f"Unexpected mode for {out_path}: {check.mode}"
    assert check.getpixel((0, 0))[3] == 0, f"Corner pixel alpha must be 0 in {out_path}"
    print(f"Generated {out_path} ({check.size}, {check.mode}, corner alpha=0)")


def main() -> None:
    im = Image.open(SRC_LOGO).convert("L")
    up = im.resize((1000, 1000), Image.Resampling.LANCZOS)
    smoothed = up.filter(ImageFilter.GaussianBlur(radius=0.8))

    lut = []
    for px in range(256):
        val = int((px - 32) * 255 / (225 - 32))
        lut.append(max(0, min(255, val)))
    alpha = smoothed.point(lut)

    alpha_px = alpha.load()
    w, h = alpha.size
    for y in range(h):
        for x in range(w):
            if x < 6 or x >= w - 6 or y < 6 or y >= h - 6:
                alpha_px[x, y] = 0

    build_variant(alpha, (20, 20, 22), OUT_INK)
    build_variant(alpha, (250, 248, 245), OUT_LIGHT)


if __name__ == "__main__":
    main()
