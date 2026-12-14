import { Injectable, inject, signal } from '@angular/core';
import { GraphqlService } from '../../core/graphql/graphql.service';

export type Branding = {
  title: string;
  description: string;
  primaryColor: string;
  logoData: string | null;
  contactEmail: string;
  contactPhone: string;
};

export const DEFAULT_BRANDING: Branding = {
  title: 'Gyla Cosmetics',
  description: 'Your Beauty, Our Duty',
  primaryColor: '#5d4bbf',
  logoData: null,
  contactEmail: 'info@naboo.co.tz',
  contactPhone: '+255 684 455 740'
};

/**
 * Loads branding (title, description, system color, logo, contacts) for a scope and
 * applies it live: the primary Tailwind palette is CSS-variable driven, so swapping
 * the --p-* variables restyles the whole app without a rebuild.
 */
@Injectable({ providedIn: 'root' })
export class BrandingService {
  private readonly gql = inject(GraphqlService);

  /** Currently applied (fully resolved) branding. */
  readonly current = signal<Branding>(DEFAULT_BRANDING);
  private readonly cache = new Map<string, Branding>();
  private appliedColor: string | null = null;

  /** Load + apply branding for a branch scope (null = global). Cached per scope. */
  apply(branch: string | null, force = false): void {
    const key = branch ?? '';
    const hit = this.cache.get(key);
    if (hit && !force) {
      this.applyBranding(hit);
      return;
    }
    const q = `query Branding($branch: String) { branding(branch: $branch) { title description primaryColor logoData contactEmail contactPhone } }`;
    this.gql.request<{ branding: Branding }>(q, { branch }).subscribe({
      next: (res) => {
        const b = { ...DEFAULT_BRANDING, ...(res.branding ?? {}) };
        this.cache.set(key, b);
        this.applyBranding(b);
      },
      error: () => this.applyBranding(hit ?? DEFAULT_BRANDING)
    });
  }

  /** Drop cached values (after a settings save) and re-apply. */
  refresh(branch: string | null): void {
    this.cache.clear();
    this.appliedColor = null;
    this.apply(branch, true);
  }

  private applyBranding(b: Branding): void {
    this.current.set(b);
    if (b.primaryColor && b.primaryColor !== this.appliedColor) {
      this.applyPalette(b.primaryColor);
      this.appliedColor = b.primaryColor;
      try { localStorage.setItem(COLOR_CACHE_KEY, b.primaryColor); } catch { /* ignore */ }
    }
    try {
      document.title = b.title ? `${b.title} — Sales & Management` : 'Sales & Management';
    } catch { /* ignore */ }
  }

  /**
   * Boot-time fast path: re-apply the last used palette from localStorage synchronously,
   * so the splash screen and first paint already wear the branch color before the
   * network fetch completes. Called once by the root component.
   */
  applyCached(): void {
    try {
      const hex = localStorage.getItem(COLOR_CACHE_KEY);
      if (hex && hex !== this.appliedColor) {
        this.applyPalette(hex);
        this.appliedColor = hex;
      }
    } catch { /* ignore */ }
  }

  /** Generate a 50–950 shade scale from one hex color and write the --p-* variables. */
  private applyPalette(hex: string): void {
    const base = parseHex(hex);
    if (!base) return;
    const root = document.documentElement.style;
    // Mix ratios toward white (light shades) / black (dark shades), roughly matching
    // the step sizes of the original hand-tuned palette.
    const light: Record<number, number> = { 50: 0.92, 100: 0.85, 200: 0.71, 300: 0.53, 400: 0.3 };
    const dark: Record<number, number> = { 600: 0.16, 700: 0.34, 800: 0.52, 900: 0.68, 950: 0.8 };
    for (const [shade, ratio] of Object.entries(light)) {
      root.setProperty(`--p-${shade}`, rgbStr(mix(base, [255, 255, 255], ratio)));
    }
    root.setProperty('--p-500', rgbStr(base));
    for (const [shade, ratio] of Object.entries(dark)) {
      root.setProperty(`--p-${shade}`, rgbStr(mix(base, [0, 0, 0], ratio)));
    }
    // Comma-triplet variants for rgba() alpha compositing in component styles.
    const c500 = rgbStr(base).split(' ').join(', ');
    const c700 = rgbStr(mix(base, [0, 0, 0], dark[700])).split(' ').join(', ');
    root.setProperty('--p-500-rgb', c500);
    root.setProperty('--p-700-rgb', c700);
    root.setProperty('--cis-primary-rgb', base.join(', '));
    // Phone status bar / PWA chrome tint.
    try {
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', hex.startsWith('#') ? hex : `#${hex}`);
    } catch { /* ignore */ }
  }
}

const COLOR_CACHE_KEY = 'cisystem.branding.color';

function parseHex(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return null;
  const v = parseInt(m[1], 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function mix(a: [number, number, number], b: [number, number, number], ratio: number): [number, number, number] {
  return [
    Math.round(a[0] + (b[0] - a[0]) * ratio),
    Math.round(a[1] + (b[1] - a[1]) * ratio),
    Math.round(a[2] + (b[2] - a[2]) * ratio)
  ];
}

function rgbStr(c: [number, number, number]): string {
  return `${c[0]} ${c[1]} ${c[2]}`;
}
