var themeManager = (function () {
  'use strict';

  /**
   * Convert an RGB color object to a hexadecimal color string
   * @param {Object} color - The RGB color object
   * @param {number} color.red - The red component (0-255)
   * @param {number} color.green - The green component (0-255)
   * @param {number} color.blue - The blue component (0-255)
   * @returns {string} The hexadecimal color string, e.g., "#RRGGBB"
   */
  function toHex(color) {
    function hex(c) {
      var s = Math.round(c).toString(16);
      return s.length == 1 ? "0" + s : s;
    }
    return "#" + hex(color.red) + hex(color.green) + hex(color.blue);
  }

  /**
   * Adjust the shade of a hexadecimal color by a given percentage
   * @param {string} hex - The hexadecimal color string, e.g., "#RRGGBB"
   * @param {number} percent - The percentage to shade the color (-1 to 1)
   * @returns {string} The adjusted hexadecimal color string
   */
  function shadeColor(hex, percent) {
    var f = parseInt(hex.slice(1), 16),
      t = percent < 0 ? 0 : 255,
      p = percent < 0 ? percent * -1 : percent,
      R = f >> 16,
      G = f >> 8 & 0x00FF,
      B = f & 0x0000FF;

    return "#" + (0x1000000 + (Math.round((t - R) * p) + R) * 0x10000 +
      (Math.round((t - G) * p) + G) * 0x100 +
      (Math.round((t - B) * p) + B)).toString(16).slice(1);
  }

  /**
   * Update the theme with the AppSkinInfo retrieved from the host product.
   */
  function updateThemeWithAppSkinInfo(appSkinInfo) {
    var panelBgColor = appSkinInfo.panelBackgroundColor.color;
    var bgdColor = toHex(panelBgColor);

    var isLightTheme = panelBgColor.red > 122;

    var root = document.documentElement;

    root.style.setProperty('--bg-color', bgdColor);

    // --- LIGHT THEME ---
    if (isLightTheme) {
      root.style.setProperty('--text-color', '#222222');

      root.style.setProperty('--border-color', shadeColor(bgdColor, -0.15));

      root.style.setProperty('--input-bg', '#ffffff');
      root.style.setProperty('--input-border', shadeColor(bgdColor, -0.2));
      root.style.setProperty('--success-bg', '#daf2e7');
      root.style.setProperty('--error-bg', '#f8d7da');

      root.style.setProperty('--button-bg', shadeColor(bgdColor, -0.01));
      root.style.setProperty('--button-hover-bg', shadeColor(bgdColor, -0.08));

      root.style.setProperty('--footer-bg', shadeColor(bgdColor, -0.05));
      root.style.setProperty('--footer-text', '#666666');
    } else {
      // --- DARK THEME ---
      root.style.setProperty('--text-color', '#f5f5f5');

      root.style.setProperty('--border-color', shadeColor(bgdColor, 0.15));

      root.style.setProperty('--input-bg', shadeColor(bgdColor, -0.2));
      root.style.setProperty('--input-border', shadeColor(bgdColor, 0.1));
      root.style.setProperty('--success-bg', '#1a3a1a');
      root.style.setProperty('--error-bg', '#4a1a1a');

      root.style.setProperty('--button-bg', shadeColor(bgdColor, 0.01));
      root.style.setProperty('--button-hover-bg', shadeColor(bgdColor, 0.08));

      root.style.setProperty('--footer-bg', shadeColor(bgdColor, -0.15));
      root.style.setProperty('--footer-text', '#aaaaaa');
    }
  }

  function onAppThemeColorChanged(event) {
      var skinInfo = JSON.parse(window.__adobe_cep__.getHostEnvironment()).appSkinInfo;
      updateThemeWithAppSkinInfo(skinInfo);
  }

  function init() {
    var csInterface = new CSInterface();
    updateThemeWithAppSkinInfo(csInterface.hostEnvironment.appSkinInfo);
    csInterface.addEventListener(CSInterface.THEME_COLOR_CHANGED_EVENT, onAppThemeColorChanged);
  }

  return {
      init: init
  };
}());