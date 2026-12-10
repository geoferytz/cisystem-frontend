import { Injectable, signal, computed } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'cisystem-theme';
  private readonly mediaQuery =
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  private _isDark = signal<boolean>(this.resolveInitial());

  readonly isDark = this._isDark.asReadonly();
  readonly themeClass = computed(() => this._isDark() ? 'dark' : 'light');

  constructor() {
    this.applyTheme();

    // Follow the device/browser theme until the user picks one manually.
    this.mediaQuery?.addEventListener('change', (e) => {
      if (!this.storedChoice()) {
        this.setThemeInternal(e.matches, false);
      }
    });
  }

  private storedChoice(): 'dark' | 'light' | null {
    if (typeof window === 'undefined') return null;
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored === 'dark' || stored === 'light' ? stored : null;
    } catch {
      return null;
    }
  }

  private resolveInitial(): boolean {
    const stored = this.storedChoice();
    if (stored) return stored === 'dark';
    return this.mediaQuery?.matches ?? false;
  }

  private saveThemeToStorage(isDark: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(this.STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Storage might be disabled
    }
  }

  private applyTheme(): void {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;

    if (this._isDark()) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', this._isDark() ? '#17123a' : '#5d4bbf');

    if (Capacitor.isNativePlatform()) {
      StatusBar.setStyle({ style: this._isDark() ? Style.Dark : Style.Light }).catch(() => {});
    }
  }

  private setThemeInternal(isDark: boolean, persist: boolean): void {
    this._isDark.set(isDark);
    if (persist) {
      this.saveThemeToStorage(isDark);
    }
    this.applyTheme();
  }

  toggleTheme(): void {
    this.setThemeInternal(!this._isDark(), true);
  }

  setTheme(isDark: boolean): void {
    this.setThemeInternal(isDark, true);
  }
}
