# Creato da domoticafacile.it

import asyncio
import logging
import time

import aiohttp

from .nutrition import build_lookup_result

_LOGGER = logging.getLogger(__name__)

BASE_URL = (
    "https://world.openfoodfacts.org/api/v2/product/{barcode}.json"
    "?fields=product_name,brands,nutriments,quantity,product_quantity,"
    "product_quantity_unit,categories_tags,serving_quantity,serving_size"
)

USER_AGENT = "SmartHomePantry-HomeAssistant/0.8.0"

CACHE_TTL_SECONDS = 60 * 60 * 24 * 30
CACHE_SCHEMA = 3
RETRY_STATUSES = (429, 503)


def _retry_delay(resp, attempt):
    retry_after = resp.headers.get("Retry-After") if resp is not None else None
    if retry_after:
        try:
            return min(max(float(retry_after), 0.5), 5.0)
        except (TypeError, ValueError):
            pass
    return 1.5 * (attempt + 1)


async def lookup_openfoodfacts(barcode, cache=None):

    barcode = str(barcode or "").strip()
    if not barcode:
        return None

    old_result = None
    if cache is not None:
        entry = cache.get(barcode)
        if entry:
            ts = entry.get("ts", 0)
            result = entry.get("result")
            if (
                entry.get("schema") == CACHE_SCHEMA
                and (time.time() - ts) < CACHE_TTL_SECONDS
            ):
                return dict(result) if result else None

            if isinstance(result, dict):
                old_result = dict(result)
            cache.pop(barcode, None)

    url = BASE_URL.format(barcode=barcode)
    headers = {"User-Agent": USER_AGENT}
    result = None

    for attempt in range(2):
        try:
            timeout = aiohttp.ClientTimeout(total=10)
            async with aiohttp.ClientSession(timeout=timeout) as session:
                async with session.get(url, headers=headers) as resp:
                    if resp.status == 200:
                        payload = await resp.json()
                        if payload.get("status") == 1:
                            product = payload.get("product", {}) or {}
                            result = build_lookup_result(barcode, product)
                        else:
                            result = None
                        break

                    if resp.status in RETRY_STATUSES and attempt == 0:
                        delay = _retry_delay(resp, attempt)
                        _LOGGER.debug(
                            "Open Food Facts rate limit/status %s per %s, retry tra %.1fs",
                            resp.status, barcode, delay,
                        )
                        await asyncio.sleep(delay)
                        continue

                    _LOGGER.debug(
                        "Open Food Facts ha risposto %s per il barcode %s",
                        resp.status, barcode,
                    )
                    return old_result
        except (aiohttp.ClientError, asyncio.TimeoutError) as err:
            _LOGGER.debug("Errore lookup Open Food Facts per %s: %s", barcode, err)
            if attempt == 0:
                await asyncio.sleep(1.0)
                continue
            return old_result
        except Exception as err:
            _LOGGER.debug("Errore inatteso lookup %s: %s", barcode, err)
            return old_result

    if cache is not None:
        cache[barcode] = {
            "ts": time.time(),
            "schema": CACHE_SCHEMA,
            "result": dict(result) if result else result,
        }

    return dict(result) if result else None
