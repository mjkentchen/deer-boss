#!/usr/bin/env python3
"""
鹿家職場宇宙靜態網站 — 離線圖片最佳化腳本
將 images/ 內原始大型圖檔輸出為輕量 WebP 至 images/web/，
並針對 line_*.png 長型貼圖商店截圖產出聚焦卡片縮圖（*_card.webp）
與去側欄完整貼圖預覽長圖（*_full.webp）。原始圖片完全保留不動。
"""

from pathlib import Path
from PIL import Image

ROOT_DIR = Path(__file__).resolve().parent.parent
IMAGES_DIR = ROOT_DIR / "images"
OUT_DIR = IMAGES_DIR / "web"


def save_webp(img: Image.Image, out_path: Path, quality: int = 84) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="WEBP", quality=quality, method=6)
    size_kb = out_path.stat().st_size / 1024
    print(f"已產生 {out_path.relative_to(ROOT_DIR)} ({img.width}x{img.height}, {size_kb:.1f} KB)")


def resize_by_width(img: Image.Image, max_width: int) -> Image.Image:
    if img.width <= max_width:
        return img
    ratio = max_width / img.width
    new_height = round(img.height * ratio)
    resampling = getattr(Image, "Resampling", Image)
    return img.resize((max_width, new_height), resampling.LANCZOS)


def process_standard_images() -> None:
    specs = [
        ("banner.jpeg", "banner.webp", 1600, 84, False),
        ("banner_boss_goat.jpg", "banner_boss_goat.webp", 1600, 84, False),
        ("banner_duck_goat.jpg", "banner_duck_goat.webp", 1200, 85, False),
        ("deer.png", "deer.webp", 960, 88, True),
        ("goat.png", "goat.webp", 960, 88, True),
        ("duck.png", "duck.webp", 960, 88, True),
    ]
    for src_name, dst_name, max_w, quality, preserve_alpha in specs:
        src = IMAGES_DIR / src_name
        with Image.open(src) as im:
            if preserve_alpha and im.mode in ("RGBA", "LA", "P"):
                rgba = im.convert("RGBA")
                # 以純白底合成，確保完全融入純白畫布且檔體輕量
                white_bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
                composed = Image.alpha_composite(white_bg, rgba).convert("RGB")
                resized = resize_by_width(composed, max_w)
            else:
                rgb = im.convert("RGB")
                resized = resize_by_width(rgb, max_w)
            save_webp(resized, OUT_DIR / dst_name, quality=quality)


def process_line_merch_images() -> None:
    # LINE STORE 截圖寬度 1833px：中央商品主欄位於 x=315..1045，頂部深色列約 y=0..76
    # 卡片縮圖裁切重點：聚焦上方貼圖主角＋標題＋價格＋第一批貼圖預覽（視覺比例約 4:3）
    merch_files = [
        ("line_deer_1.png", "line_deer_1", (315, 76, 1045, 1030), (315, 76, 1045, 2120)),
        ("line_deer_happy.png", "line_deer_happy", (315, 76, 1045, 1030), (315, 76, 1045, 2490)),
        ("line_goat.png", "line_goat", (315, 76, 1045, 1030), (315, 76, 1045, 2480)),
        ("line_duck.jpg", "line_duck", (212, 56, 805, 815), (212, 56, 805, 1875)),
    ]
    for src_name, stem, card_box, full_box in merch_files:
        src = IMAGES_DIR / src_name
        with Image.open(src) as im:
            rgb = im.convert("RGB")
            # 確保裁切範圍不超出原圖尺寸
            c_box = (
                card_box[0],
                card_box[1],
                min(card_box[2], rgb.width),
                min(card_box[3], rgb.height),
            )
            f_box = (
                full_box[0],
                full_box[1],
                min(full_box[2], rgb.width),
                min(full_box[3], rgb.height),
            )

            card_img = resize_by_width(rgb.crop(c_box), 730)
            save_webp(card_img, OUT_DIR / f"{stem}_card.webp", quality=85)

            full_img = resize_by_width(rgb.crop(f_box), 730)
            save_webp(full_img, OUT_DIR / f"{stem}_full.webp", quality=86)


def main() -> None:
    print("開始最佳化鹿家職場宇宙圖片資源...")
    process_standard_images()
    process_line_merch_images()
    total_kb = sum(p.stat().st_size for p in OUT_DIR.glob("*.webp")) / 1024
    print(f"全部完成！images/web/ 總體積：{total_kb:.1f} KB")


if __name__ == "__main__":
    main()
