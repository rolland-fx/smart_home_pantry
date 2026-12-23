# Creato da domoticafacile.it
import asyncio
import logging
import os
from datetime import datetime, date

import homeassistant.helpers.config_validation as cv
from homeassistant.helpers.storage import Store
from homeassistant.helpers.event import async_track_time_change
from homeassistant.components.persistent_notification import (
    async_create as pn_async_create,
    async_dismiss as pn_async_dismiss,
)

from .const import (
    DOMAIN,
    STORAGE_KEY,
    CACHE_STORAGE_KEY,
    CONF_DAYS_BEFORE,
    CONF_NOTIFY_TIME,
    CONF_NOTIFY_SERVICES,
    CONF_PERSISTENT_ENABLED,
    CONF_PUSH_ENABLED,
    CONF_DATE_FORMAT,
    CONF_DAYS_CRITICAL,
    CONF_SIDEBAR_ENABLED,
    CONF_SIDEBAR_TITLE,
    CONF_NEXT_EXPIRY_WITHIN,
    CONF_EXPIRED_WITHIN,
    CONF_SORT_ORDER,
    CONF_LOCATIONS,
    DEFAULT_DAYS_BEFORE,
    DEFAULT_NOTIFY_TIME,
    DEFAULT_NOTIFY_SERVICES,
    DEFAULT_PERSISTENT_ENABLED,
    DEFAULT_PUSH_ENABLED,
    DEFAULT_DATE_FORMAT,
    DEFAULT_DAYS_CRITICAL,
    DEFAULT_SIDEBAR_ENABLED,
    DEFAULT_SIDEBAR_TITLE,
    LEGACY_CONF_CARD_TITLE,
    DEFAULT_NEXT_EXPIRY_WITHIN,
    DEFAULT_EXPIRED_WITHIN,
    DEFAULT_SORT_ORDER,
    DEFAULT_LOCATIONS,
    PERSISTENT_NOTIFICATION_ID,
)
from .api import lookup_openfoodfacts
from .nutrition import normalize_package_size, nutrition_complete

_LOGGER = logging.getLogger(__name__)

PLATFORMS = ["sensor"]

_CORE_NUTRIENTS = ("kcal", "protein", "carbs", "fat")
_EXTRA_NUTRIENTS = ("saturated_fat", "sugars", "fiber", "salt")
_ALL_NUTRIENTS = _CORE_NUTRIENTS + _EXTRA_NUTRIENTS

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

async def async_setup(hass, config):
    return True

async def async_setup_entry(hass, entry):
    try:
        from .frontend import async_register_card
        version = "0"
        try:
            version = entry.version and str(entry.version) or "0"
        except Exception:
            pass
        integration = hass.data.get("integrations", {}).get(DOMAIN)
        manifest_version = None
        try:
            from homeassistant.loader import async_get_integration
            integ = await async_get_integration(hass, DOMAIN)
            manifest_version = str(integ.version) if integ.version else None
        except Exception:
            manifest_version = None
        await async_register_card(hass, manifest_version or version)
    except Exception as err:
        _LOGGER.warning("Registrazione card frontend non riuscita: %s", err)

    store = Store(hass, 1, STORAGE_KEY)
    data = await store.async_load() or {}

    cache_store = Store(hass, 1, CACHE_STORAGE_KEY)
    barcode_cache = await cache_store.async_load() or {}

    data.setdefault("last_barcode", "")
    data.setdefault("last_product", "")
    data.setdefault("last_brand", "")
    data.setdefault("products_count", 0)
    data.setdefault("unique_products", 0)
    data.setdefault("products", [])

    hass.data.setdefault(DOMAIN, {})
    hass.data[DOMAIN]["store"] = store
    hass.data[DOMAIN]["data"] = data
    hass.data[DOMAIN]["entities"] = []
    hass.data[DOMAIN]["enrich_lock"] = asyncio.Lock()

    merged={}
    for p in data["products"]:
        k=(p.get("barcode"), p.get("expiry_date"), p.get("location") or "")
        if k not in merged:
            merged[k]=p.copy()
        else:
            merged[k]["quantity"]=merged[k].get("quantity",1)+p.get("quantity",1)
    data["products"]=list(merged.values())
    data["unique_products"]=len(data["products"])
    for p in data["products"]:
        p.setdefault("expiry_date", None)
        p.setdefault("location", "")
        p.setdefault("nutrition", None)
        p.setdefault("nutrition_source", None)
        p.setdefault("is_water", False)
        p.setdefault("package_size", None)
        p.setdefault("package_unit", None)
        p.setdefault("package_source", None)
        p.setdefault("nutrition_checked", False)
        manual_fields = p.get("nutrition_manual_fields")
        if not isinstance(manual_fields, list):
            manual_fields = []
        manual_fields = [key for key in manual_fields if key in _ALL_NUTRIENTS]
        if p.get("nutrition_source") == "manual" and not manual_fields:
            manual_fields = list(_CORE_NUTRIENTS)
        p["nutrition_manual_fields"] = manual_fields

    data.setdefault("expiring_count", 0)
    data.setdefault("expired_count", 0)
    data.setdefault("next_expiry", "")
    data.setdefault("next_expiry_date", None)
    data.setdefault("expiring_products", [])
    data.setdefault("expired_products", [])
    data.setdefault("last_notified_keys", [])
    data.setdefault("last_lookup", None)
    data.setdefault("card_settings", {})
    data.setdefault("nutrition_totals", {"kcal": 0.0, "protein_g": 0.0, "carbs_g": 0.0, "fat_g": 0.0})
    data.setdefault("nutrition_coverage", {"lots": 0, "total_lots": 0, "pieces": 0, "total_pieces": 0, "missing_lots": 0})
    data.setdefault("nutrition_extras", {"saturated_fat": 0, "sugars": 0, "fiber": 0, "salt": 0})
    data.setdefault("nutrition_extras_coverage", {
        key: {"lots": 0, "total_lots": 0, "pieces": 0, "total_pieces": 0}
        for key in _EXTRA_NUTRIENTS
    })
    data.setdefault("water_liters", 0.0)
    data.setdefault("water_coverage", {"water_lots": 0, "covered_lots": 0, "pieces": 0, "covered_pieces": 0, "missing_lots": 0})

    async def _lookup_cached(barcode):
        before = repr(barcode_cache.get(barcode))
        info = await lookup_openfoodfacts(barcode, cache=barcode_cache)
        if repr(barcode_cache.get(barcode)) != before:
            try:
                await cache_store.async_save(barcode_cache)
            except Exception as err:
                _LOGGER.warning("Salvataggio cache Open Food Facts fallito: %s", err)
        return info

    def _package_override_from_call(call):
        if "package_size" not in call.data and "package_unit" not in call.data:
            return None
        raw_size = call.data.get("package_size")
        if raw_size in (None, ""):
            return None
        raw_unit = call.data.get("package_unit") or "g"
        size, unit = normalize_package_size(raw_size, raw_unit)
        if size is None:
            return None
        return size, unit

    def _apply_lot_metadata(lot, info, package_override=None, force_nutrition=False):
        if not isinstance(lot, dict):
            return
        if isinstance(info, dict):
            manual_fields = []
            if not force_nutrition:
                raw_fields = lot.get("nutrition_manual_fields")
                if isinstance(raw_fields, list):
                    manual_fields = [key for key in raw_fields if key in _ALL_NUTRIENTS]
                elif lot.get("nutrition_source") == "manual":
                    manual_fields = list(_CORE_NUTRIENTS)
            preserve_manual = bool(manual_fields)
            if info.get("nutrition") is not None:
                if preserve_manual:
                    existing = dict(lot.get("nutrition") or {})
                    merged = dict(info["nutrition"])
                    for key in manual_fields:
                        merged[key] = existing.get(key)
                    lot["nutrition"] = merged
                    lot["nutrition_source"] = "manual"
                    lot["nutrition_manual_fields"] = manual_fields
                else:
                    lot["nutrition"] = dict(info["nutrition"])
                    lot["nutrition_source"] = info.get("nutrition_source")
                    lot["nutrition_manual_fields"] = []
            elif force_nutrition and not preserve_manual:
                lot["nutrition"] = None
                lot["nutrition_source"] = None
                lot["nutrition_manual_fields"] = []
            if "is_water" in info:
                lot["is_water"] = bool(info.get("is_water"))
            if info.get("package_size") is not None and lot.get("package_source") != "user":
                lot["package_size"] = info.get("package_size")
                lot["package_unit"] = info.get("package_unit")
                lot["package_source"] = info.get("package_source") or "off"
            if preserve_manual:
                lot["nutrition_checked"] = True
            else:
                lot["nutrition_checked"] = bool(info.get("lookup_ok", False))
        if package_override is not None:
            lot["package_size"], lot["package_unit"] = package_override
            lot["package_source"] = "user"

    def _apply_info_to_barcode(barcode, info, package_override=None, force_nutrition=False):
        for lot in data["products"]:
            if lot.get("barcode") == barcode:
                _apply_lot_metadata(
                    lot,
                    info,
                    package_override=package_override,
                    force_nutrition=force_nutrition,
                )

    def _copy_barcode_overrides_to_lot(barcode, lot):
        if not isinstance(lot, dict):
            return
        for src in data["products"]:
            if src.get("barcode") != barcode:
                continue
            if src.get("package_source") == "user":
                lot["package_size"] = src.get("package_size")
                lot["package_unit"] = src.get("package_unit")
                lot["package_source"] = "user"
            if src.get("nutrition_source") == "manual" or src.get("nutrition_manual_fields"):
                lot["nutrition"] = dict(src.get("nutrition") or {})
                lot["nutrition_source"] = src.get("nutrition_source")
                lot["nutrition_manual_fields"] = [
                    key for key in (src.get("nutrition_manual_fields") or [])
                    if key in _ALL_NUTRIENTS
                ]
                lot["nutrition_checked"] = True

    def _apply_manual_nutrition(barcode, call):
        lots = [p for p in data["products"] if p.get("barcode") == barcode]
        if not lots:
            return False

        base = {}
        for lot in lots:
            nutrition = lot.get("nutrition")
            if isinstance(nutrition, dict) and any(nutrition.get(k) is not None for k in _ALL_NUTRIENTS):
                base = dict(nutrition)
                break

        manual_fields = set()
        for lot in lots:
            raw_fields = lot.get("nutrition_manual_fields")
            if isinstance(raw_fields, list):
                manual_fields.update(key for key in raw_fields if key in _ALL_NUTRIENTS)
            elif lot.get("nutrition_source") == "manual":
                manual_fields.update(_CORE_NUTRIENTS)

        values = {}
        for key in _ALL_NUTRIENTS:
            if key in call.data:
                raw = call.data.get(key)
                if raw in (None, ""):
                    values[key] = None
                    manual_fields.discard(key)
                    continue
                try:
                    number = float(str(raw).replace(",", "."))
                except (TypeError, ValueError):
                    number = None
                if number is not None and number < 0:
                    number = None
                values[key] = round(number, 3) if number is not None else None
                if number is not None:
                    manual_fields.add(key)
                else:
                    manual_fields.discard(key)
            else:
                values[key] = base.get(key)

        has_values = any(values.get(key) is not None for key in _ALL_NUTRIENTS)
        if manual_fields and has_values:
            source = "manual"
        elif has_values:
            source = "off"
        else:
            source = None
        field_list = [key for key in _ALL_NUTRIENTS if key in manual_fields]
        for lot in lots:
            lot["nutrition"] = dict(values) if has_values else None
            lot["nutrition_source"] = source
            lot["nutrition_manual_fields"] = field_list if source else []
            lot["nutrition_checked"] = True
        return True

    def _set_package_for_barcode(barcode, package_override):
        for lot in data["products"]:
            if lot.get("barcode") != barcode:
                continue
            if package_override is None:
                lot["package_size"] = None
                lot["package_unit"] = None
                lot["package_source"] = None
            else:
                lot["package_size"], lot["package_unit"] = package_override
                lot["package_source"] = "user"

    def _copy_missing_metadata(dst, src):
        if dst is None or src is None:
            return
        if (src.get("nutrition_source") == "manual" or src.get("nutrition_manual_fields")) and dst.get("nutrition_source") != "manual":
            dst["nutrition"] = dict(src.get("nutrition") or {})
            dst["nutrition_source"] = src.get("nutrition_source") or "manual"
            dst["nutrition_manual_fields"] = [
                key for key in (src.get("nutrition_manual_fields") or [])
                if key in _ALL_NUTRIENTS
            ]
            dst["nutrition_checked"] = True
        elif dst.get("nutrition") is None and src.get("nutrition") is not None:
            dst["nutrition"] = dict(src["nutrition"])
            dst["nutrition_source"] = src.get("nutrition_source")
        if not dst.get("is_water") and src.get("is_water"):
            dst["is_water"] = True
        if dst.get("package_source") != "user" and src.get("package_source") == "user":
            dst["package_size"] = src.get("package_size")
            dst["package_unit"] = src.get("package_unit")
            dst["package_source"] = "user"
        if not dst.get("nutrition_checked") and src.get("nutrition_checked"):
            dst["nutrition_checked"] = True

    def recalculate_nutrition_totals():
        totals = {"kcal": 0.0, "protein_g": 0.0, "carbs_g": 0.0, "fat_g": 0.0}
        covered_lots = 0
        covered_pieces = 0
        total_lots = 0
        total_pieces = 0
        missing_lots = 0

        water_liters = 0.0
        water_lots = 0
        water_covered_lots = 0
        water_pieces = 0
        water_covered_pieces = 0
        water_missing_lots = 0

        extra_keys = _EXTRA_NUTRIENTS
        extras = {key: 0.0 for key in extra_keys}
        extra_lots = {key: 0 for key in extra_keys}
        extra_pieces = {key: 0 for key in extra_keys}

        for lot in data["products"]:
            qty = int(lot.get("quantity", 0) or 0)
            if qty <= 0:
                continue
            total_lots += 1
            total_pieces += qty

            nutrition = lot.get("nutrition")
            package_size = lot.get("package_size")
            package_unit = lot.get("package_unit")
            try:
                package_size = float(package_size) if package_size is not None else None
            except (TypeError, ValueError):
                package_size = None
            package_ok = (
                package_size is not None
                and package_size > 0
                and package_unit in ("g", "ml")
            )

            if package_ok:
                factor = package_size / 100.0 * qty
                if nutrition_complete(nutrition):
                    totals["kcal"] += float(nutrition.get("kcal") or 0) * factor
                    totals["protein_g"] += float(nutrition.get("protein") or 0) * factor
                    totals["carbs_g"] += float(nutrition.get("carbs") or 0) * factor
                    totals["fat_g"] += float(nutrition.get("fat") or 0) * factor
                    covered_lots += 1
                    covered_pieces += qty
                else:
                    missing_lots += 1

                if isinstance(nutrition, dict):
                    for key in extra_keys:
                        raw = nutrition.get(key)
                        if raw is None:
                            continue
                        try:
                            value = float(raw)
                        except (TypeError, ValueError):
                            continue
                        if key == "saturated_fat":
                            fat_raw = nutrition.get("fat")
                            try:
                                fat_value = float(fat_raw) if fat_raw is not None else None
                            except (TypeError, ValueError):
                                fat_value = None
                            if fat_value is not None and value > fat_value + 0.01:
                                continue
                        extras[key] += value * factor
                        extra_lots[key] += 1
                        extra_pieces[key] += qty
            else:
                missing_lots += 1

            if lot.get("is_water"):
                water_lots += 1
                water_pieces += qty
                if package_ok:
                    water_liters += package_size * qty / 1000.0
                    water_covered_lots += 1
                    water_covered_pieces += qty
                else:
                    water_missing_lots += 1

        data["nutrition_totals"] = {key: int(round(value)) for key, value in totals.items()}
        data["nutrition_coverage"] = {
            "lots": covered_lots,
            "total_lots": total_lots,
            "pieces": covered_pieces,
            "total_pieces": total_pieces,
            "missing_lots": missing_lots,
        }
        data["nutrition_extras"] = {key: int(round(value)) for key, value in extras.items()}
        data["nutrition_extras_coverage"] = {
            key: {
                "lots": extra_lots[key],
                "total_lots": total_lots,
                "pieces": extra_pieces[key],
                "total_pieces": total_pieces,
            }
            for key in extra_keys
        }
        data["water_liters"] = round(water_liters, 2)
        data["water_coverage"] = {
            "water_lots": water_lots,
            "covered_lots": water_covered_lots,
            "pieces": water_pieces,
            "covered_pieces": water_covered_pieces,
            "missing_lots": water_missing_lots,
        }

    def update_expiry_stats():

        today = date.today()

        expiring = []
        expired = []

        for prod in data["products"]:

            expiry = prod.get("expiry_date")

            if not expiry:
                continue

            try:
                exp_date = datetime.strptime(
                    expiry,
                    "%Y-%m-%d"
                ).date()

            except Exception:
                continue

            days = (exp_date - today).days

            days_before = entry.options.get(CONF_DAYS_BEFORE, DEFAULT_DAYS_BEFORE)

            if days < 0:
                expired.append(prod)

            elif days <= days_before:
                expiring.append(prod)

        data["expiring_products"] = expiring
        data["expired_products"] = expired

        data["expiring_count"] = sum(
            int(x.get("quantity", 0))
            for x in expiring
        )

        data["expired_count"] = sum(
            int(x.get("quantity", 0))
            for x in expired
        )

        next_expiry = None

        for prod in data["products"]:

            expiry = prod.get("expiry_date")

            if not expiry:
                continue

            try:
                exp_date = datetime.strptime(
                    expiry,
                    "%Y-%m-%d"
                ).date()

            except Exception:
                continue

            if exp_date < today:
                continue

            if next_expiry is None or exp_date < next_expiry:
                next_expiry = exp_date

        if next_expiry:
            data["next_expiry"] = str(next_expiry)
            data["next_expiry_date"] = str(next_expiry)
        else:
            data["next_expiry"] = ""
            data["next_expiry_date"] = None

        recalculate_nutrition_totals()

    def _format_products(prods):
        lines = []
        today = date.today()
        for p in sorted(prods, key=lambda x: x.get("expiry_date") or "9999-12-31"):
            name = p.get("name") or p.get("barcode") or "Prodotto"
            qty = p.get("quantity", 1)
            expiry = p.get("expiry_date")
            if expiry:
                try:
                    exp_date = datetime.strptime(expiry, "%Y-%m-%d").date()
                    days = (exp_date - today).days
                    if days < 0:
                        when = f"scaduto da {abs(days)} giorni"
                    elif days == 0:
                        when = "scade oggi"
                    else:
                        when = f"scade tra {days} giorni"
                except Exception:
                    when = expiry
            else:
                when = "senza data"
            lines.append(f"- {name} (x{qty}) - {when}")
        return lines

    async def check_and_notify():
        options = entry.options

        persistent_enabled = options.get(CONF_PERSISTENT_ENABLED, DEFAULT_PERSISTENT_ENABLED)
        push_enabled = options.get(CONF_PUSH_ENABLED, DEFAULT_PUSH_ENABLED)

        expiring = data.get("expiring_products", [])
        expired = data.get("expired_products", [])
        relevant = expired + expiring

        if persistent_enabled:
            if relevant:
                lines = []
                if expired:
                    lines.append("Scaduti:")
                    lines.extend(_format_products(expired))
                if expiring:
                    lines.append("In scadenza:")
                    lines.extend(_format_products(expiring))

                message = "\n".join(lines)
                pn_async_create(
                    hass,
                    message,
                    title="Prodotti in scadenza - Smart Home Pantry",
                    notification_id=PERSISTENT_NOTIFICATION_ID,
                )
            else:
                pn_async_dismiss(hass, PERSISTENT_NOTIFICATION_ID)

        current_keys = sorted(
            f"{p.get('barcode')}|{p.get('expiry_date')}" for p in relevant
        )
        last_keys = data.get("last_notified_keys", [])

        if push_enabled and relevant and current_keys != last_keys:
            services_raw = options.get(CONF_NOTIFY_SERVICES, DEFAULT_NOTIFY_SERVICES)
            services_list = [s.strip() for s in services_raw.split(",") if s.strip()]

            if not services_list:
                _LOGGER.debug(
                    "Nessun servizio notify configurato per Smart Home Pantry: "
                    "salto la notifica push (configurala in Opzioni)."
                )
            else:
                lines = []
                if expired:
                    lines.extend(_format_products(expired))
                if expiring:
                    lines.extend(_format_products(expiring))
                message = "\n".join(lines[:10])
                if len(lines) > 10:
                    message += f"\n... e altri {len(lines) - 10}"

                for service_name in services_list:
                    if not hass.services.has_service("notify", service_name):
                        _LOGGER.warning(
                            "Servizio notify.%s non trovato: controlla il nome "
                            "nelle opzioni di Smart Home Pantry.",
                            service_name,
                        )
                        continue
                    try:
                        await hass.services.async_call(
                            "notify",
                            service_name,
                            {
                                "title": "Prodotti in scadenza",
                                "message": message,
                                "data": {"tag": PERSISTENT_NOTIFICATION_ID},
                            },
                            blocking=False,
                        )
                    except Exception as err:
                        _LOGGER.warning(
                            "Invio notifica push a notify.%s fallito: %s",
                            service_name,
                            err,
                        )

        data["last_notified_keys"] = current_keys

    async def save_and_refresh():

        update_expiry_stats()

        await store.async_save(data)

        hass.bus.async_fire(
            "smart_home_pantry_updated",
            {"ts": datetime.now().isoformat()}
        )

        try:
            await check_and_notify()
        except Exception as err:
            _LOGGER.exception("Errore invio notifiche scadenza: %s", err)

    async def handle_scan(call):
        barcode = call.data.get("barcode", "")
        package_override = _package_override_from_call(call)

        info = await _lookup_cached(barcode)
        if info is None:
            info = {"barcode": barcode, "name": f"Product {barcode}", "brand": "Unknown"}

        expiry_date = call.data.get("expiry_date")
        location = call.data.get("location") or ""
        now = datetime.now().isoformat()

        data["last_barcode"] = barcode
        data["last_product"] = info["name"]
        data["last_brand"] = info["brand"]
        data["products_count"] = sum(int(x.get("quantity",0)) for x in data["products"])

        _apply_info_to_barcode(barcode, info, package_override=package_override)

        found = False
        for p in data["products"]:
            if p["barcode"] == barcode and p.get("expiry_date") == expiry_date and (p.get("location") or "") == location:
                p["quantity"] = p.get("quantity", 1) + 1
                p["last_scan"] = now
                if expiry_date:
                    p["expiry_date"] = expiry_date
                found = True
                break

        if not found:
            new_lot = {
                "barcode": barcode,
                "name": info["name"],
                "brand": info["brand"],
                "quantity": 1,
                "added": now,
                "last_scan": now,
                "expiry_date": expiry_date,
                "location": location,
                "nutrition": None,
                "nutrition_source": None,
                "nutrition_manual_fields": [],
                "is_water": False,
                "package_size": None,
                "package_unit": None,
                "package_source": None,
                "nutrition_checked": False,
            }
            _copy_barcode_overrides_to_lot(barcode, new_lot)
            _apply_lot_metadata(new_lot, info, package_override=package_override)
            data["products"].append(new_lot)

        data["unique_products"] = len(data["products"])
        data["products_count"] = sum(int(x.get("quantity",0)) for x in data["products"])
        await save_and_refresh()

    async def handle_add(call):
        barcode = call.data.get("barcode", "")
        name = call.data.get("name", "Manual Product")
        brand = call.data.get("brand", "")
        expiry_date = call.data.get("expiry_date")
        location = call.data.get("location") or ""
        package_override = _package_override_from_call(call)
        now = datetime.now().isoformat()

        info = None
        if barcode and not str(barcode).startswith("manual_"):
            info = await _lookup_cached(barcode)
        if info is not None or package_override is not None:
            _apply_info_to_barcode(barcode, info, package_override=package_override)

        data["last_barcode"] = barcode
        data["last_product"] = name
        data["last_brand"] = brand
        data["products_count"] = sum(int(x.get("quantity",0)) for x in data["products"])

        found = False
        for p in data["products"]:
            if p["barcode"] == barcode and p.get("expiry_date") == expiry_date and (p.get("location") or "") == location:
                p["quantity"] = p.get("quantity",1) + 1
                p["last_scan"] = now
                found = True
                break

        if not found:
            new_lot = {
                "barcode": barcode,
                "name": name,
                "brand": brand,
                "quantity": 1,
                "added": now,
                "last_scan": now,
                "expiry_date": expiry_date,
                "location": location,
                "nutrition": None,
                "nutrition_source": None,
                "nutrition_manual_fields": [],
                "is_water": False,
                "package_size": None,
                "package_unit": None,
                "package_source": None,
                "nutrition_checked": False,
            }
            _copy_barcode_overrides_to_lot(barcode, new_lot)
            _apply_lot_metadata(new_lot, info, package_override=package_override)
            data["products"].append(new_lot)

        data["unique_products"] = len(data["products"])
        data["products_count"] = sum(int(x.get("quantity",0)) for x in data["products"])
        await save_and_refresh()

    async def handle_remove(call):
        barcode = call.data.get("barcode", "")
        data["products"] = [p for p in data["products"] if p["barcode"] != barcode]
        data["unique_products"] = len(data["products"])
        data["products_count"] = sum(int(x.get("quantity",0)) for x in data["products"])
        await save_and_refresh()

    async def handle_update_quantity(call):
        barcode = call.data.get("barcode", "")
        quantity = int(call.data.get("quantity", 1))
        for p in data["products"]:
            if p["barcode"] == barcode:
                p["quantity"] = quantity
                break
        data["products_count"] = sum(int(x.get("quantity",0)) for x in data["products"])
        data["unique_products"] = len(data["products"])
        await save_and_refresh()

    async def handle_update_lot(call):
        barcode = call.data.get("barcode", "")

        old_expiry = call.data.get("old_expiry_date")
        if old_expiry == "":
            old_expiry = None
        old_location = call.data.get("old_location") or ""

        has_new_qty = "quantity" in call.data
        new_qty = call.data.get("quantity")
        has_new_expiry = "new_expiry_date" in call.data
        new_expiry = call.data.get("new_expiry_date")
        if new_expiry == "":
            new_expiry = None
        has_new_location = "new_location" in call.data
        new_location = call.data.get("new_location") or ""

        target = None
        for p in data["products"]:
            if p["barcode"] == barcode and p.get("expiry_date") == old_expiry and (p.get("location") or "") == old_location:
                target = p
                break

        if target is None:
            _LOGGER.warning(
                "update_lot: lotto non trovato (barcode=%s, scadenza=%s, posizione=%s)",
                barcode, old_expiry, old_location,
            )
            return

        if has_new_qty:
            try:
                q = int(new_qty)
            except (TypeError, ValueError):
                q = target.get("quantity", 1)
            if q <= 0:
                data["products"].remove(target)
                target = None
            else:
                target["quantity"] = q

        if target is not None and (
            (has_new_expiry and new_expiry != old_expiry)
            or (has_new_location and new_location != old_location)
        ):
            final_expiry = new_expiry if has_new_expiry else target.get("expiry_date")
            final_location = new_location if has_new_location else (target.get("location") or "")

            merge_into = None
            for p in data["products"]:
                if p is target:
                    continue
                if p["barcode"] == barcode and p.get("expiry_date") == final_expiry and (p.get("location") or "") == final_location:
                    merge_into = p
                    break

            if merge_into is not None:
                _copy_missing_metadata(merge_into, target)
                merge_into["quantity"] = int(merge_into.get("quantity", 0)) + int(target.get("quantity", 0))
                data["products"].remove(target)
            else:
                target["expiry_date"] = final_expiry
                target["location"] = final_location

        if "package_size" in call.data or "package_unit" in call.data:
            raw_size = call.data.get("package_size")
            if raw_size in (None, ""):
                _set_package_for_barcode(barcode, None)
            else:
                raw_unit = call.data.get("package_unit") or "g"
                package_override = normalize_package_size(raw_size, raw_unit)
                if package_override[0] is not None:
                    _set_package_for_barcode(barcode, package_override)

        data["unique_products"] = len(data["products"])
        data["products_count"] = sum(int(x.get("quantity", 0)) for x in data["products"])
        await save_and_refresh()

    async def handle_remove_quantity(call):

        barcode = call.data.get("barcode", "")
        quantity = int(call.data.get("quantity", 1))

        lots = sorted(
            [
                p for p in data["products"]
                if p["barcode"] == barcode
            ],
            key=lambda x: (
                x.get("expiry_date")
                or "9999-12-31"
            )
        )

        remaining = quantity

        for lot in lots:

            if remaining <= 0:
                break

            lot_qty = int(
                lot.get("quantity", 0)
            )

            if lot_qty <= remaining:

                remaining -= lot_qty

                data["products"].remove(lot)

            else:

                lot["quantity"] = (
                    lot_qty - remaining
                )

                remaining = 0

        data["unique_products"] = len(
            data["products"]
        )

        data["products_count"] = sum(
            int(x.get("quantity", 0))
            for x in data["products"]
        )

        await save_and_refresh()

    async def handle_refresh(call):
        await save_and_refresh()

    async def handle_clear(call):
        data["products"] = []
        data["products_count"] = 0
        data["unique_products"] = 0
        data["last_barcode"] = ""
        data["last_product"] = ""
        data["last_brand"] = ""
        await save_and_refresh()

    async def handle_clear_cache(call):
        barcode_cache.clear()
        await cache_store.async_save(barcode_cache)
        _LOGGER.info("Cache lookup Open Food Facts svuotata")

    async def handle_clear_expired(call):
        today = date.today()
        rimasti = []
        rimossi = 0
        for p in data["products"]:
            expiry = p.get("expiry_date")
            scaduto = False
            if expiry:
                try:
                    if datetime.strptime(expiry, "%Y-%m-%d").date() < today:
                        scaduto = True
                except ValueError:
                    scaduto = False
            if scaduto:
                rimossi += int(p.get("quantity", 0))
            else:
                rimasti.append(p)

        data["products"] = rimasti
        data["unique_products"] = len(rimasti)
        data["products_count"] = sum(int(x.get("quantity", 0)) for x in rimasti)
        _LOGGER.info("Rimossi %s pezzi scaduti dalla dispensa", rimossi)
        await save_and_refresh()

    async def handle_export_expired(call):
        from .export import build_xlsx, expired_rows

        filename = str(call.data.get("filename") or "prodotti_scaduti.xlsx").strip()
        if not filename.endswith(".xlsx"):
            filename += ".xlsx"
        filename = os.path.basename(filename)

        media_dirs = hass.config.media_dirs or {}
        if "local" in media_dirs:
            media_id, media_root = "local", media_dirs["local"]
        elif media_dirs:
            media_id, media_root = next(iter(media_dirs.items()))
        else:
            media_id, media_root = "local", hass.config.path("media")

        target_dir = os.path.join(media_root, DOMAIN)
        target = os.path.join(target_dir, filename)

        products = data.get("expired_products", [])

        def _write():
            os.makedirs(target_dir, exist_ok=True)
            rows = expired_rows(products, date.today())
            content = build_xlsx(rows)
            with open(target, "wb") as f:
                f.write(content)
            return len(products)

        try:
            n = await hass.async_add_executor_job(_write)
            media_uri = "media-source://media_source/{mid}/{dom}/{fn}".format(
                mid=media_id, dom=DOMAIN, fn=filename
            )
            _LOGGER.info(
                "Export scaduti salvato: %s (%s prodotti) - sfogliabile nel browser "
                "multimediale e utilizzabile come allegato (%s)",
                target, n, media_uri,
            )
        except Exception as err:
            _LOGGER.error("Errore durante l'export dei prodotti scaduti: %s", err)

    async def _enrich_products(force=False):
        lock = hass.data[DOMAIN].get("enrich_lock")
        if lock is None:
            lock = asyncio.Lock()
            hass.data[DOMAIN]["enrich_lock"] = lock
        async with lock:
            changed = False
            seen = set()
            for lot in list(data["products"]):
                barcode = str(lot.get("barcode") or "")
                if not barcode or barcode.startswith("manual_") or barcode in seen:
                    continue
                seen.add(barcode)
                lots = [p for p in data["products"] if p.get("barcode") == barcode]
                needs_fetch = force or any(not p.get("nutrition_checked") for p in lots)
                if not needs_fetch:
                    continue
                info = await _lookup_cached(barcode)
                if info is not None:
                    _apply_info_to_barcode(barcode, info)
                    changed = True
                await asyncio.sleep(1.0)
            if changed:
                await save_and_refresh()

    async def handle_refresh_nutrition(call):
        await _enrich_products(force=True)

    async def handle_update_nutrition(call):
        barcode = str(call.data.get("barcode", "")).strip()
        if not barcode:
            _LOGGER.warning("update_nutrition: codice a barre mancante")
            return
        if not _apply_manual_nutrition(barcode, call):
            _LOGGER.warning("update_nutrition: prodotto non trovato per il codice %s", barcode)
            return
        await save_and_refresh()

    async def handle_reset_nutrition(call):
        barcode = str(call.data.get("barcode", "")).strip()
        if not barcode:
            _LOGGER.warning("reset_nutrition: codice a barre mancante")
            return
        info = await _lookup_cached(barcode)
        if info is None:
            _LOGGER.warning(
                "reset_nutrition: dati Open Food Facts non disponibili per il codice %s",
                barcode,
            )
            return
        _apply_info_to_barcode(barcode, info, force_nutrition=True)
        await save_and_refresh()

    async def handle_lookup_barcode(call):
        barcode = str(call.data.get("barcode", "")).strip()
        request_id = call.data.get("request_id")

        name = None
        found = False
        info = None
        if barcode:
            info = await _lookup_cached(barcode)
            if info and info.get("name") and info["name"] != "Unknown":
                name = info["name"]
                found = True

        lookup_nutrition = dict(info["nutrition"]) if info and info.get("nutrition") else None
        data["last_lookup"] = {
            "request_id": request_id,
            "barcode": barcode,
            "name": name,
            "found": found,
            "nutrition": lookup_nutrition,
            "nutrition_source": info.get("nutrition_source") if info else None,
            "nutrition_complete": nutrition_complete(lookup_nutrition) if lookup_nutrition else False,
            "is_water": bool(info.get("is_water")) if info else False,
            "package_size": info.get("package_size") if info else None,
            "package_unit": info.get("package_unit") if info else None,
        }

        hass.bus.async_fire(
            "smart_home_pantry_updated",
            {"ts": datetime.now().isoformat()},
        )

    def _parse_notify_time(value):
        parts = value.split(":")
        try:
            h = int(parts[0])
            m = int(parts[1]) if len(parts) > 1 else 0
            s = int(parts[2]) if len(parts) > 2 else 0
            return h, m, s
        except Exception:
            return 9, 0, 0

    async def _scheduled_check(now):
        try:
            await check_and_notify()
        except Exception as err:
            _LOGGER.exception("Errore controllo scadenze pianificato: %s", err)

    def _schedule_daily_check():
        old_unsub = hass.data[DOMAIN].get("unsub_time_change")
        if old_unsub:
            old_unsub()

        notify_time = entry.options.get(CONF_NOTIFY_TIME, DEFAULT_NOTIFY_TIME)
        h, m, s = _parse_notify_time(notify_time)

        hass.data[DOMAIN]["unsub_time_change"] = async_track_time_change(
            hass, _scheduled_check, hour=h, minute=m, second=s
        )

    def _sidebar_title():
        opts = entry.options
        titolo = opts.get(CONF_SIDEBAR_TITLE)
        if not titolo:
            titolo = opts.get(LEGACY_CONF_CARD_TITLE)
        titolo = str(titolo or "").strip()
        return titolo or DEFAULT_SIDEBAR_TITLE

    async def _sync_panel():
        from .frontend import async_setup_panel
        abilitato = bool(entry.options.get(CONF_SIDEBAR_ENABLED, DEFAULT_SIDEBAR_ENABLED))
        await async_setup_panel(hass, abilitato, _sidebar_title())

    def _update_card_settings():
        opts = entry.options
        raw_locations = opts.get(CONF_LOCATIONS, DEFAULT_LOCATIONS)
        locations = [s.strip() for s in str(raw_locations).split(",") if s.strip()]
        data["card_settings"] = {
            "days_before": int(opts.get(CONF_DAYS_BEFORE, DEFAULT_DAYS_BEFORE)),
            "days_critical": int(opts.get(CONF_DAYS_CRITICAL, DEFAULT_DAYS_CRITICAL)),
            "date_format": opts.get(CONF_DATE_FORMAT, DEFAULT_DATE_FORMAT),
            "next_expiry_within": int(opts.get(CONF_NEXT_EXPIRY_WITHIN, DEFAULT_NEXT_EXPIRY_WITHIN)),
            "expired_within": int(opts.get(CONF_EXPIRED_WITHIN, DEFAULT_EXPIRED_WITHIN)),
            "sort_order": opts.get(CONF_SORT_ORDER, DEFAULT_SORT_ORDER),
            "locations": locations,
        }

    async def _options_updated(hass, updated_entry):
        _update_card_settings()
        await _sync_panel()
        _schedule_daily_check()
        update_expiry_stats()
        await store.async_save(data)
        hass.bus.async_fire(
            "smart_home_pantry_updated",
            {"ts": datetime.now().isoformat()},
        )
        await check_and_notify()

    _update_card_settings()
    await _sync_panel()
    _schedule_daily_check()
    hass.data[DOMAIN]["unsub_options_update"] = entry.add_update_listener(_options_updated)

    update_expiry_stats()
    try:
        await check_and_notify()
    except Exception as err:
        _LOGGER.exception("Errore controllo scadenze all'avvio: %s", err)

    services = hass.services
    services.async_register(DOMAIN, "scan_barcode", handle_scan)
    services.async_register(DOMAIN, "add_product", handle_add)
    services.async_register(DOMAIN, "remove_product", handle_remove)
    services.async_register(DOMAIN, "refresh", handle_refresh)
    services.async_register(DOMAIN, "remove_quantity", handle_remove_quantity)
    services.async_register(DOMAIN, "clear_pantry", handle_clear)
    services.async_register(DOMAIN, "update_quantity", handle_update_quantity)
    services.async_register(DOMAIN, "update_lot", handle_update_lot)
    services.async_register(DOMAIN, "clear_cache", handle_clear_cache)
    services.async_register(DOMAIN, "lookup_barcode", handle_lookup_barcode)
    services.async_register(DOMAIN, "clear_expired", handle_clear_expired)
    services.async_register(DOMAIN, "export_expired", handle_export_expired)
    services.async_register(DOMAIN, "refresh_nutrition", handle_refresh_nutrition)
    services.async_register(DOMAIN, "update_nutrition", handle_update_nutrition)
    services.async_register(DOMAIN, "reset_nutrition", handle_reset_nutrition)

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    try:
        hass.data[DOMAIN]["enrich_task"] = hass.async_create_task(_enrich_products())
    except Exception as err:
        _LOGGER.debug("Arricchimento nutrizionale di avvio non avviato: %s", err)
    return True

async def async_unload_entry(hass, entry):
    domain_data = hass.data.get(DOMAIN, {})

    for service_name in (
        "scan_barcode",
        "add_product",
        "remove_product",
        "refresh",
        "remove_quantity",
        "clear_pantry",
        "update_quantity",
        "update_lot",
        "clear_cache",
        "lookup_barcode",
        "clear_expired",
        "export_expired",
        "refresh_nutrition",
        "update_nutrition",
        "reset_nutrition",
    ):
        if hass.services.has_service(DOMAIN, service_name):
            hass.services.async_remove(DOMAIN, service_name)

    enrich_task = domain_data.pop("enrich_task", None)
    if enrich_task and not enrich_task.done():
        enrich_task.cancel()

    unsub_time_change = domain_data.pop("unsub_time_change", None)
    if unsub_time_change:
        unsub_time_change()

    unsub_options_update = domain_data.pop("unsub_options_update", None)
    if unsub_options_update:
        unsub_options_update()

    if domain_data.get("panel_registered"):
        from .frontend import async_remove_panel
        await async_remove_panel(hass)

    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
