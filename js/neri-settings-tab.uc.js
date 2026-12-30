// ==UserScript==
// @name           neri-settings-tab.uc.js
// @description    Opens Zen's about:preferences tab instead of the settings dialog window
// @author         Rinne05
// @version        v0.1
// @include        main
// @grant          none
// ==/UserScript==

(function () {
  "use strict";

  const PATCH_FLAG = "__neriSettingsTabPatched";
  const MODULE_URL = "resource:///modules/zen/settings/ZenSettings.sys.mjs";

  try {
    const { ZenSettings } = ChromeUtils.importESModule(MODULE_URL);
    if (!ZenSettings || ZenSettings[PATCH_FLAG]) return;
    if (typeof ZenSettings.handleOpenPreferences !== "function") return;

    /*
     * utilityOverlay.js delegates openPreferences() to
     * ZenSettings.handleOpenPreferences(), which unconditionally opens the
     * standalone settings dialog when no paneID/urlParams are supplied.
     * Returning false lets openPreferences() fall straight through to the
     * native about:preferences tab flow without forcing a #general hash.
     * ZenSettings.open() stays untouched for callers that invoke it directly.
     */
    ZenSettings.handleOpenPreferences = () => false;
    ZenSettings[PATCH_FLAG] = true;
  } catch (err) {
    console.error("[Neri] Failed to patch ZenSettings:", err);
  }
})();
