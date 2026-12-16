import concurrent.futures
import json
import os
import re
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

OUTPUTS_DIR = Path(
    r"C:/Users/Informatico/.gemini/antigravity/brain/a6802241-1386-4998-88dd-6abb738bf73b/browser_sandbox/outputs"
)
CHUNK_FILES = [
    "step_73.json",
    "step_75.json",
    "step_77.json",
    "step_79.json",
    "step_81.json",
]

PROJECT_DIR = Path(
    r"c:/Users/Informatico/Documents/antigravity/optimistic-carson/fusion-newen"
)
BRAND_DIR = PROJECT_DIR / "public" / "images" / "brand"
BANNERS_DIR = PROJECT_DIR / "public" / "images" / "banners"
PRODUCTS_DIR = PROJECT_DIR / "public" / "images" / "products"
CATALOG_OUT = PROJECT_DIR / "src" / "data" / "catalog.json"

LOGO_URL = "https://static.influye.app/storage/logos/6666fa1c1be712e26dcd70401f07c313.jpe"
SUSHI_BANNER_URL = "https://static.influye.app/storage/products/54c9b802c4648dc2158d77805134de2a.jpeg"

MACRO_GROUP_MAP = {
    "section-sushi-rolls": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-sushi-burguers": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-sushi-sin-arroz": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-arma-tu-roll": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-handroll-de-la-casa": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-torta-sushi": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-sushi-bowls": ("sushi-nikkei", "Sushi & Nikkei"),
    "section-sandwich": ("sangucheria", "Sanguchería & Completos"),
    "section-completos": ("sangucheria", "Sanguchería & Completos"),
    "section-arma-tu-sandwich-o-completo": ("sangucheria", "Sanguchería & Completos"),
    "section-para-dos-o-mas": ("compartir-ninos", "Para Compartir & Niñ@s"),
    "section-nin-s": ("compartir-ninos", "Para Compartir & Niñ@s"),
    "section-promociones": ("promos", "Promos & Semanales"),
    "section-promos-semanales": ("promos", "Promos & Semanales"),
    "section-cervezas-botellin": ("cervezas-barra", "Cervezas & Barra"),
    "section-cervezas-sin-alcohol": ("cervezas-barra", "Cervezas & Barra"),
    "section-schop": ("cervezas-barra", "Cervezas & Barra"),
    "section-aperitivos-y-bajativos": ("cervezas-barra", "Cervezas & Barra"),
    "section-vinos": ("cervezas-barra", "Cervezas & Barra"),
    "section-destilados": ("cervezas-barra", "Cervezas & Barra"),
    "section-sin-alcohol": ("bebidas-cafe", "Bebidas & Café"),
    "section-bebidas-calientes": ("bebidas-cafe", "Bebidas & Café"),
    "section-dulce-mandala": ("dulces-regalos", "Dulces & Regalos"),
    "section-tarjeta-de-regalo": ("dulces-regalos", "Dulces & Regalos"),
}

CATEGORY_SUBTITLES = {
    "section-sushi-rolls": "8 cortes artesanales con opción sin nori, palta, queso crema o acevichado.",
    "section-sushi-burguers": "Crujientes hamburguesas de arroz panko rellenas al estilo Fusión Newen.",
    "section-sushi-sin-arroz": "Rolls keto y frescos sin arroz, envueltos en panko o cobertura a elección.",
    "section-arma-tu-roll": "Elige tu proteína favorita, 2 acompañamientos y la envoltura que prefieras.",
    "section-handroll-de-la-casa": "Conos tibios en panko listos para llevar, incluyendo Menú JUNAEB.",
    "section-torta-sushi": "6 rolls de la casa en panko armados en formato celebración.",
    "section-sushi-bowls": "Base fresca de arroz de sushi con vegetales, queso crema, palta y sésamo.",
    "section-sandwich": "Pan casero con proteína a elección (lomito, ave, mechada, burger, seytán o churrasco).",
    "section-completos": "Salchicha Llanquihue de 17 cm o versión As en churrasco, mechada o seytán.",
    "section-arma-tu-sandwich-o-completo": "Personaliza tu base, ingredientes frescos y mayonesa casera o merkén.",
    "section-nin-s": "Papas naturales de la zona, bolitas de arroz panko y opciones para los más chicos.",
    "section-para-dos-o-mas": "Tablas Fusión, Newen y Lafken, ceviches, paila carajo, alitas y papitas.",
    "section-promociones": "Combos diarios con bebestible express, té o café y schops 2x.",
    "section-cervezas-botellin": "Nacionales, artesanales del sur y variedades en botellín.",
    "section-cervezas-sin-alcohol": "Opciones 0.0% para disfrutar sin alcohol.",
    "section-schop": "Schop helado en 350cc y 500cc, con opción de Michelada o Chelada.",
    "section-aperitivos-y-bajativos": "Sours, mojitos con y sin alcohol, gin tonic, spritz y shots.",
    "section-vinos": "Copa de borgoña, botellines y botellas seleccionadas.",
    "section-destilados": "Pisco, ron, whisky y variedades Jack Daniel's.",
    "section-sin-alcohol": "Bebidas, aguas, energéticas, limonadas y jugos de fruta natural.",
    "section-bebidas-calientes": "Té, café tradicional, descafeinado y cápsulas Dolce Gusto.",
    "section-dulce-mandala": "Repostería artesanal para cerrar con algo dulce.",
    "section-tarjeta-de-regalo": "Regala experiencias gastronómicas desde $10.000.",
    "section-promos-semanales": "Beneficios de lunes a sábado en local y pedidos seleccionados.",
}


def slugify(text: str) -> str:
    text = text.lower().strip()
    replacements = {
        "á": "a",
        "é": "e",
        "í": "i",
        "ó": "o",
        "ú": "u",
        "ñ": "n",
        "@": "a",
    }
    for src, dst in replacements.items():
        text = text.replace(src, dst)
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-") or "item"


def parse_price(raw: str | None) -> int:
    if not raw:
        return 0
    digits = re.sub(r"[^\d]", "", raw)
    return int(digits) if digits else 0


def clean_whitespace(text: str | None) -> str:
    if not text:
        return ""
    return re.sub(r"\s+", " ", text).strip()


def download_file(url: str, dest: Path, retries: int = 3) -> tuple[str, bool, str]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 0:
        return (str(dest), True, "cached")

    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
        ),
        "Referer": "https://fusionnewen.cl/",
    }
    last_err = ""
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = resp.read()
                if not data:
                    raise ValueError("Empty response body")
                dest.write_bytes(data)
                return (str(dest), True, f"downloaded ({len(data)} bytes)")
        except (urllib.error.URLError, TimeoutError, ValueError, OSError) as exc:
            last_err = str(exc)
            if dest.exists() and dest.stat().st_size == 0:
                dest.unlink()
            if attempt < retries:
                time.sleep(0.7 * attempt)
    return (str(dest), False, last_err)


def derive_tags(item: dict[str, Any], cat_id: str) -> list[str]:
    title_l = item["title"].lower()
    desc_l = (item.get("description") or "").lower()
    combined = f"{title_l} {desc_l}"
    tags: list[str] = []

    if "vegano" in combined or "seitán, palta y cebollín" in title_l:
        tags.append("vegano")
    if (
        "vegetariano" in combined
        or "veggie" in combined
        or "seytán" in combined
        or "seitán" in combined
        or "vegano" in tags
    ):
        tags.append("vegetariano")
    if cat_id == "section-sushi-sin-arroz":
        tags.append("sin-arroz")
    if "junaeb" in combined:
        tags.append("junaeb")
    if cat_id in ("section-promociones", "section-promos-semanales"):
        tags.append("promo")
    if "arma tu" in title_l or "torta de sushi" in title_l or "sushi bowls" in title_l:
        tags.append("personalizable")

    return tags


def main() -> None:
    categories: list[dict[str, Any]] = []
    raw_items: list[dict[str, Any]] = []

    for fname in CHUNK_FILES:
        path = OUTPUTS_DIR / fname
        payload = json.loads(path.read_text(encoding="utf-8"))["value"]
        if "categories" in payload and not categories:
            categories = payload["categories"]
        raw_items.extend(payload.get("items", []))

    assert len(categories) == 24, f"Expected 24 categories, got {len(categories)}"
    assert len(raw_items) == 174, f"Expected 174 items, got {len(raw_items)}"

    # Gather download tasks
    download_tasks: list[tuple[str, Path]] = [
        (LOGO_URL, BRAND_DIR / "logo-fusion-newen.jpg"),
        (SUSHI_BANNER_URL, BANNERS_DIR / "sushi-rolls-banner.jpg"),
    ]

    unique_product_urls: dict[str, Path] = {}
    for item in raw_items:
        img_url = item.get("imageUrl") or ""
        if img_url and "NO_IMAGE" not in img_url:
            filename = img_url.rsplit("/", 1)[-1].split("?")[0]
            dest = PRODUCTS_DIR / filename
            unique_product_urls[img_url] = dest

    for url, dest in unique_product_urls.items():
        download_tasks.append((url, dest))

    print(f"Downloading {len(download_tasks)} total assets...")
    failed_urls: set[str] = set()
    ok_count = 0

    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        future_map = {
            pool.submit(download_file, url, dest): (url, dest)
            for url, dest in download_tasks
        }
        for fut in concurrent.futures.as_completed(future_map):
            url, dest = future_map[fut]
            _, ok, info = fut.result()
            if ok:
                ok_count += 1
            else:
                failed_urls.add(url)
                print(f"FAILED: {url} -> {info}")

    print(f"Downloaded/cached {ok_count}/{len(download_tasks)} assets. Failures: {len(failed_urls)}")

    # Build enriched categories
    enriched_categories = []
    for cat in categories:
        cat_id = cat["id"]
        macro_id, macro_label = MACRO_GROUP_MAP[cat_id]
        banner_local = (
            "/images/banners/sushi-rolls-banner.jpg"
            if cat.get("bannerImageUrl") and SUSHI_BANNER_URL not in failed_urls
            else None
        )
        enriched_categories.append(
            {
                "id": cat_id,
                "index": cat["index"],
                "name": clean_whitespace(cat["name"]),
                "subtitle": CATEGORY_SUBTITLES.get(cat_id, ""),
                "itemCount": cat["itemCount"],
                "macroGroup": macro_id,
                "macroLabel": macro_label,
                "bannerImage": banner_local,
            }
        )

    # Build enriched items
    enriched_items = []
    for idx, item in enumerate(raw_items):
        cat_id = next(c["id"] for c in categories if c["index"] == item["catIndex"])
        title = clean_whitespace(item["title"])
        desc = clean_whitespace(item.get("description"))
        raw_price = clean_whitespace(item.get("price")) or "$0"
        base_price = parse_price(raw_price)
        img_url = item.get("imageUrl") or ""

        local_image: str | None = None
        if img_url and "NO_IMAGE" not in img_url and img_url not in failed_urls:
            filename = img_url.rsplit("/", 1)[-1].split("?")[0]
            if (PRODUCTS_DIR / filename).exists() and (PRODUCTS_DIR / filename).stat().st_size > 0:
                local_image = f"/images/products/{filename}"

        available = desc.lower() != "no disponible"
        tags = derive_tags({"title": title, "description": desc}, cat_id)

        enriched_items.append(
            {
                "id": f"{cat_id}--{idx}--{slugify(title)}",
                "index": idx,
                "catId": cat_id,
                "catIndex": item["catIndex"],
                "catName": clean_whitespace(item["catName"]),
                "title": title,
                "description": desc,
                "rawPrice": raw_price,
                "basePrice": base_price,
                "localImage": local_image,
                "available": available,
                "tags": tags,
            }
        )

    CATALOG_OUT.parent.mkdir(parents=True, exist_ok=True)
    catalog_payload = {
        "storeName": "Fusión Newen",
        "categories": enriched_categories,
        "items": enriched_items,
    }
    CATALOG_OUT.write_text(
        json.dumps(catalog_payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    with_images = sum(1 for i in enriched_items if i["localImage"] is not None)
    without_images = sum(1 for i in enriched_items if i["localImage"] is None)
    print(f"Wrote {CATALOG_OUT} -> {len(enriched_categories)} categories, {len(enriched_items)} items.")
    print(f"Items with localImage: {with_images}, without image (branded placeholder): {without_images}")


if __name__ == "__main__":
    main()
