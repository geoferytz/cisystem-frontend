import {
  GraphqlService,
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-YVWVIYO4.js";
import {
  __spreadValues
} from "./chunk-Y5RQAIA6.js";

// src/app/shared/services/branding.service.ts
var DEFAULT_BRANDING = {
  title: "Gyla Cosmetics",
  description: "Your Beauty, Our Duty",
  primaryColor: "#5d4bbf",
  logoData: null,
  contactEmail: "info@naboo.co.tz",
  contactPhone: "+255 684 455 740"
};
var BrandingService = class _BrandingService {
  gql = inject(GraphqlService);
  /** Currently applied (fully resolved) branding. */
  current = signal(DEFAULT_BRANDING, ...ngDevMode ? [{ debugName: "current" }] : []);
  cache = /* @__PURE__ */ new Map();
  appliedColor = null;
  /** Load + apply branding for a branch scope (null = global). Cached per scope. */
  apply(branch, force = false) {
    const key = branch ?? "";
    const hit = this.cache.get(key);
    if (hit && !force) {
      this.applyBranding(hit);
      return;
    }
    const q = `query Branding($branch: String) { branding(branch: $branch) { title description primaryColor logoData contactEmail contactPhone } }`;
    this.gql.request(q, { branch }).subscribe({
      next: (res) => {
        const b = __spreadValues(__spreadValues({}, DEFAULT_BRANDING), res.branding ?? {});
        this.cache.set(key, b);
        this.applyBranding(b);
      },
      error: () => this.applyBranding(hit ?? DEFAULT_BRANDING)
    });
  }
  /** Drop cached values (after a settings save) and re-apply. */
  refresh(branch) {
    this.cache.clear();
    this.appliedColor = null;
    this.apply(branch, true);
  }
  applyBranding(b) {
    this.current.set(b);
    if (b.primaryColor && b.primaryColor !== this.appliedColor) {
      this.applyPalette(b.primaryColor);
      this.appliedColor = b.primaryColor;
      try {
        localStorage.setItem(COLOR_CACHE_KEY, b.primaryColor);
      } catch {
      }
    }
    try {
      document.title = b.title ? `${b.title} \u2014 Sales & Management` : "Sales & Management";
    } catch {
    }
  }
  /**
   * Boot-time fast path: re-apply the last used palette from localStorage synchronously,
   * so the splash screen and first paint already wear the branch color before the
   * network fetch completes. Called once by the root component.
   */
  applyCached() {
    try {
      const hex = localStorage.getItem(COLOR_CACHE_KEY);
      if (hex && hex !== this.appliedColor) {
        this.applyPalette(hex);
        this.appliedColor = hex;
      }
    } catch {
    }
  }
  /** Generate a 50–950 shade scale from one hex color and write the --p-* variables. */
  applyPalette(hex) {
    const base = parseHex(hex);
    if (!base)
      return;
    const root = document.documentElement.style;
    const light = { 50: 0.92, 100: 0.85, 200: 0.71, 300: 0.53, 400: 0.3 };
    const dark = { 600: 0.16, 700: 0.34, 800: 0.52, 900: 0.68, 950: 0.8 };
    for (const [shade, ratio] of Object.entries(light)) {
      root.setProperty(`--p-${shade}`, rgbStr(mix(base, [255, 255, 255], ratio)));
    }
    root.setProperty("--p-500", rgbStr(base));
    for (const [shade, ratio] of Object.entries(dark)) {
      root.setProperty(`--p-${shade}`, rgbStr(mix(base, [0, 0, 0], ratio)));
    }
    const c500 = rgbStr(base).split(" ").join(", ");
    const c700 = rgbStr(mix(base, [0, 0, 0], dark[700])).split(" ").join(", ");
    root.setProperty("--p-500-rgb", c500);
    root.setProperty("--p-700-rgb", c700);
    root.setProperty("--cis-primary-rgb", base.join(", "));
    try {
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta)
        meta.setAttribute("content", hex.startsWith("#") ? hex : `#${hex}`);
    } catch {
    }
  }
  static \u0275fac = function BrandingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BrandingService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BrandingService, factory: _BrandingService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BrandingService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var COLOR_CACHE_KEY = "cisystem.branding.color";
function parseHex(hex) {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m)
    return null;
  const v = parseInt(m[1], 16);
  return [v >> 16 & 255, v >> 8 & 255, v & 255];
}
function mix(a, b, ratio) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * ratio),
    Math.round(a[1] + (b[1] - a[1]) * ratio),
    Math.round(a[2] + (b[2] - a[2]) * ratio)
  ];
}
function rgbStr(c) {
  return `${c[0]} ${c[1]} ${c[2]}`;
}

export {
  BrandingService
};
//# sourceMappingURL=chunk-3NLV6NAM.js.map
