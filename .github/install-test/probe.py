"""Install the published release in a disposable Home Assistant instance."""
import asyncio
import hashlib
import logging
from pathlib import Path

from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.helpers.aiohttp_client import async_get_clientsession

REPOSITORY = "Lorilonlon/truma-inet-dashboard"
RELEASE = "v1.1.0"
FILENAME = "truma-inet-dashboard.js"


async def async_setup(hass, config):
    async def run_test(_event):
        result = Path("/config/test-result")
        try:
            hacs = hass.data["hacs"]
            await hacs.async_register_repository(repository_full_name=REPOSITORY, category="plugin")
            repo = hacs.repositories.get_by_full_name(REPOSITORY)
            assert repo and not repo.data.installed
            if Path("/config/test-mode").read_text().strip() == "upgrade":
                await repo.async_download_repository(ref="v1.0.1")
                assert repo.display_installed_version == "v1.0.1"
                previous = Path(repo.localpath, FILENAME).read_bytes()
                assert hashlib.sha256(previous).hexdigest() == "8bb9cdb94396a303c42975e7fbd29e5f2df99c7500a4a2485067fbfe4c54a245"
            await repo.async_download_repository(ref=RELEASE)
            assert repo.data.installed and repo.display_installed_version == RELEASE
            await hacs.data.async_write()
            url = repo.generate_dashboard_resource_url()
            resources = hass.data["lovelace"].resources.async_items()
            matches = [r for r in resources if r["url"].split("?")[0] == url.split("?")[0]]
            assert len(matches) == 1 and matches[0]["url"] == url and matches[0]["type"] == "module", matches
            expected = Path("/expected", FILENAME).read_bytes()
            assert Path(repo.localpath, FILENAME).read_bytes() == expected
            async with async_get_clientsession(hass).get("http://127.0.0.1:8123" + url) as response:
                response.raise_for_status()
                assert await response.read() == expected
            result.write_text(f"PASS {RELEASE} {url} sha256={hashlib.sha256(expected).hexdigest()}\n")
        except Exception:
            logging.exception("Dashboard installation test failed")
            result.write_text("FAIL\n")

    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, run_test)
    return True
