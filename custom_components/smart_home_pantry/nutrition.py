# Nutrition helpers for Smart Home Pantry

import math
import re

PLAIN_WATER_TAGS = {
    "en:waters",
    "en:spring-waters",
    "en:mineral-waters",
    "en:natural-mineral-waters",
    "en:non-carbonated-natural-mineral-waters",
    "en:carbonated-natural-mineral-waters",
}

FLAVOURED_OR_SWEETENED_MARKERS = (
    "flavoured",
    "flavored",
    "sweetened",
    "sugar-sweetened",
)

PACKAGE_UNIT_ALIASES = {
    "g": ("g", 1.0),
    "gr": ("g", 1.0),
    "gram": ("g", 1.0),
    "grams": ("g", 1.0),
    "kg": ("g", 1000.0),
    "ml": ("ml", 1.0),
    "milliliter": ("ml", 1.0),
    "millilitre": ("ml", 1.0),
    "cl": ("ml", 10.0),
    "l": ("ml", 1000.0),
    "lt": ("ml", 1000.0),
    "liter": ("ml", 1000.0),
    "litre": ("ml", 1000.0),
    "litri": ("ml", 1000.0),
    "litro": ("ml", 1000.0),
}


def _to_float(value):
    if value in (None, ""):
        return None
    try:
        number = float(str(value).replace(",", ".").strip())
    except (TypeError, ValueError):
        return None
    if not math.isfinite(number):
        return None
    return number


def normalize_package_size(size, unit):
    """Return (size, 'g'|'ml') normalized, or (None, None)."""
    number = _to_float(size)
    if number is None or number <= 0:
        return None, None
    alias = PACKAGE_UNIT_ALIASES.get(str(unit or "").strip().lower())
    if not alias:
        return None, None
    normalized_unit, multiplier = alias
    return round(number * multiplier, 3), normalized_unit


def parse_package(product):
    """Extract a normalized package size from an OFF product payload."""
    if not isinstance(product, dict):
        return None, None
    size, unit = normalize_package_size(
        product.get("product_quantity"),
        product.get("product_quantity_unit"),
    )
    if size is not None:
        return size, unit

    raw = product.get("quantity")
    if raw:
        match = re.match(r"^\s*([0-9]+(?:[.,][0-9]+)?)\s*([A-Za-z]+)\s*$", str(raw))
        if match:
            size, unit = normalize_package_size(match.group(1), match.group(2))
            if size is not None:
                return size, unit
    return None, None


def is_plain_water(categories_tags):
    tags = {str(tag or "").strip().lower() for tag in (categories_tags or [])}
    if not tags:
        return False
    if any(marker in tag for tag in tags for marker in FLAVOURED_OR_SWEETENED_MARKERS):
        return False
    return bool(tags & PLAIN_WATER_TAGS)


def _nutriment_value(nutriments, key):
    value = _to_float(nutriments.get(key))
    return value


def normalize_nutrition(product, is_water=False):
    """Normalize OFF nutriments to per-100 g/ml values.

    Missing values stay None except for plain water, where missing macro
    values are zero by definition. Returns (nutrition, source) where source is
    'off', 'water', or None.
    """
    nutriments = product.get("nutriments") if isinstance(product, dict) else None
    if not isinstance(nutriments, dict):
        nutriments = {}

    kcal = _nutriment_value(nutriments, "energy-kcal_100g")
    if kcal is None:
        kj = _nutriment_value(nutriments, "energy-kj_100g")
        if kj is not None:
            kcal = kj / 4.184

    values = {
        "kcal": kcal,
        "protein": _nutriment_value(nutriments, "proteins_100g"),
        "carbs": _nutriment_value(nutriments, "carbohydrates_100g"),
        "fat": _nutriment_value(nutriments, "fat_100g"),
        "saturated_fat": _nutriment_value(nutriments, "saturated-fat_100g"),
        "sugars": _nutriment_value(nutriments, "sugars_100g"),
        "fiber": _nutriment_value(nutriments, "fiber_100g"),
        "salt": _nutriment_value(nutriments, "salt_100g"),
    }

    core_keys = ("kcal", "protein", "carbs", "fat")
    has_off_values = any(values[key] is not None for key in core_keys)

    if is_water:
        if not has_off_values:
            for key in core_keys:
                values[key] = 0.0
            source = "water"
        else:
            for key in core_keys:
                if values[key] is None:
                    values[key] = 0.0
            source = "off"
    elif has_off_values:
        source = "off"
    else:
        return None, None

    for key, value in list(values.items()):
        if value is not None:
            values[key] = round(value, 3)

    return values, source


def build_lookup_result(barcode, product):
    """Build the normalized product payload returned by the OFF lookup."""
    if not isinstance(product, dict):
        product = {}

    name = product.get("product_name") or "Unknown"
    brand = product.get("brands") or ""
    categories_tags = product.get("categories_tags") or []
    is_water = is_plain_water(categories_tags)
    nutrition, nutrition_source = normalize_nutrition(product, is_water=is_water)
    package_size, package_unit = parse_package(product)

    return {
        "barcode": barcode,
        "name": name,
        "brand": brand,
        "lookup_ok": True,
        "is_water": is_water,
        "nutrition": nutrition,
        "nutrition_source": nutrition_source,
        "package_size": package_size,
        "package_unit": package_unit,
        "package_source": "off" if package_size is not None else None,
    }


def nutrition_complete(nutrition):
    if not isinstance(nutrition, dict):
        return False
    return all(_to_float(nutrition.get(key)) is not None for key in ("kcal", "protein", "carbs", "fat"))
