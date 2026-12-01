import { Injectable, computed, inject, signal } from '@angular/core';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { AuthService } from '../../core/auth/auth.service';

export type BranchOption = {
  id: string;
  code: string;
  name: string;
  active: boolean;
  main: boolean;
};

type MeBranch = {
  roles?: string[] | null;
  branchId?: string | null;
  branchCode?: string | null;
  branchName?: string | null;
  viewBranches?: string[] | null;
} | null;

const STORAGE_KEY = 'cisystem.branch';

@Injectable({ providedIn: 'root' })
export class BranchContext {
  private readonly gql = inject(GraphqlService);
  private readonly auth = inject(AuthService);

  readonly options = signal<BranchOption[]>([]);
  readonly me = signal<MeBranch>(null);
  readonly loaded = signal(false);

  /** Admin/unrestricted selection. null = all branches. */
  readonly selected = signal<string | null>(this.restore());

  /** Branch code this user is locked to (non-admin with assigned branch). */
  readonly lockedCode = computed(() => {
    const m = this.me();
    if (!m) return null;
    if (m.roles?.includes('ADMIN')) return null;
    return m.branchCode ?? null;
  });

  readonly locked = computed(() => this.lockedCode() != null);

  /** Extra branches a locked user may browse read-only. */
  readonly viewBranches = computed(() => this.me()?.viewBranches ?? []);

  /** Branches a locked user is allowed to see: home branch + view-only branches. */
  readonly allowedCodes = computed<string[]>(() => {
    const home = this.lockedCode();
    if (!home) return this.options().map(b => b.code);
    return [home, ...this.viewBranches().filter(c => c !== home)];
  });

  /** Effective branch for views: locked users see selected view-branch or home; admins see selected; null = all. */
  readonly effective = computed(() => {
    const locked = this.lockedCode();
    if (!locked) return this.selected();
    const sel = this.selected();
    return sel && this.viewBranches().includes(sel) ? sel : locked;
  });

  /** True when a locked user is browsing a view-only branch (no writes allowed). */
  readonly viewOnly = computed(() => {
    const locked = this.lockedCode();
    return locked != null && this.effective() !== locked;
  });

  /** Branch to tag new writes with: locked users always write to their home branch, even when browsing a view-only branch. */
  readonly writeBranch = computed(() => this.lockedCode() ?? this.selected() ?? 'MAIN');

  load(): void {
    if (!this.auth.isAuthenticated()) return;
    const q = `query BranchCtx { me { roles branchId branchCode branchName viewBranches } branchOptions { id code name active main } }`;
    this.gql.request<{ me: MeBranch; branchOptions: BranchOption[] }>(q).subscribe({
      next: (res) => {
        this.me.set(res.me ?? null);
        const opts = res.branchOptions ?? [];
        const sel = this.selected();
        this.options.set(opts.filter((b) => b.active || b.code === sel));
        if (sel != null && !opts.some((b) => b.code === sel)) {
          this.select(null);
        }
        this.loaded.set(true);
      },
      error: () => this.loaded.set(true)
    });
  }

  select(code: string | null): void {
    this.selected.set(code);
    try {
      const key = this.storageKey();
      if (code == null) localStorage.removeItem(key);
      else {
        localStorage.setItem(key, code);
        // Keep the legacy shared key clean so it can't leak into another account's tab.
        if (key !== STORAGE_KEY) localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* ignore */
    }
  }

  /** Variables fragment for branch-filtered queries. */
  branchVar(): { branch: string | null } {
    return { branch: this.effective() };
  }

  private storageKey(): string {
    const sid = this.auth.sessionId();
    return sid ? `${STORAGE_KEY}.${sid}` : STORAGE_KEY;
  }

  private restore(): string | null {
    try {
      const scoped = localStorage.getItem(this.storageKey());
      const v = scoped ?? localStorage.getItem(STORAGE_KEY);
      return v && v.trim() ? v.trim() : null;
    } catch {
      return null;
    }
  }
}
