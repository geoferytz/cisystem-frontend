import { Injectable, signal } from '@angular/core';

export type AuthState = {
  accessToken: string | null;
};

const STORAGE_KEY = 'cisystem.accessToken';
const REMEMBER_KEY = 'cisystem.tabRemember';
const LAST_EMAIL_KEY = 'cisystem.lastEmail';
const EXPIRY_LEEWAY_MS = 15_000;

function tokenPayload(token: string): Record<string, unknown> | null {
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    return JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}

function tokenExpiresAt(token: string): number | null {
  const exp = tokenPayload(token)?.['exp'];
  return typeof exp === 'number' ? exp * 1000 : null;
}

function tokenAlive(token: string | null): boolean {
  if (!token) return false;
  const expiresAt = tokenExpiresAt(token);
  return expiresAt !== null && expiresAt - EXPIRY_LEEWAY_MS > Date.now();
}

/** This tab's own token wins; fall back to the remembered one (e.g. after a browser restart). */
function getStoredAccessToken(): string | null {
  const tab = sessionStorage.getItem(STORAGE_KEY);
  if (tokenAlive(tab)) return tab;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (tokenAlive(saved)) return saved;
  return tab ?? saved;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _accessToken = signal<string | null>(getStoredAccessToken());

  accessToken = this._accessToken.asReadonly();

  isAuthenticated(): boolean {
    const token = this._accessToken();
    if (!token) return false;
    const expiresAt = tokenExpiresAt(token);
    return expiresAt !== null && expiresAt - EXPIRY_LEEWAY_MS > Date.now();
  }

  expiresAt(): number | null {
    const token = this._accessToken();
    return token ? tokenExpiresAt(token) : null;
  }

  /** Session id claim (`sid`) — scopes per-tab state like the selected branch. */
  sessionId(): string | null {
    const token = this._accessToken();
    if (!token) return null;
    const sid = tokenPayload(token)?.['sid'];
    return sid != null ? String(sid) : null;
  }

  /** Whether THIS tab's login asked to be remembered (falls back to legacy localStorage check). */
  isPersistent(): boolean {
    const flag = sessionStorage.getItem(REMEMBER_KEY);
    if (flag !== null) return flag === '1';
    return localStorage.getItem(STORAGE_KEY) !== null;
  }

  setAccessToken(token: string, remember = true): void {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);

    // Always pin the token to this tab so other tabs/accounts can't overwrite it.
    sessionStorage.setItem(STORAGE_KEY, token);
    sessionStorage.setItem(REMEMBER_KEY, remember ? '1' : '0');
    if (remember) {
      localStorage.setItem(STORAGE_KEY, token);
    }

    this._accessToken.set(token);
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(REMEMBER_KEY);
    this._accessToken.set(null);
  }

  lastEmail(): string | null {
    return localStorage.getItem(LAST_EMAIL_KEY);
  }

  setLastEmail(email: string): void {
    const trimmed = email.trim();
    if (trimmed) localStorage.setItem(LAST_EMAIL_KEY, trimmed);
  }
}
