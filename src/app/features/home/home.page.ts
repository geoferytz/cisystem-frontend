
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { SessionService } from '../../core/auth/session.service';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { TranslationService } from '../../core/i18n/translation.service';
import { BranchContext } from '../../shared/services/branch-context.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

type MeQueryResult = {
  me: {
    id: string;
    name: string;
    email: string;
    roles: string[];
  } | null;
};

type HomeCard = {
  title: string;
  icon:
    | 'products'
    | 'inventory'
    | 'stockMovements'
    | 'transfers'
    | 'customers'
    | 'returns'
    | 'purchasing'
    | 'sales'
    | 'mySales'
    | 'expiryAlerts'
    | 'expenses'
    | 'reports'
    | 'profitManagement'
    | 'users';
  description: string;
  route?: string;
  onClick?: () => void;
  hidden?: boolean;
};

type MyPermission = {
  module: string;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

type MyPermissionsQueryResult = {
  myPermissions: MyPermission[];
};

@Component({
  selector: 'cis-home-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss'
})
export class HomePage {
  loading = signal(false);
  error = signal<string | null>(null);
  me = signal<MeQueryResult['me']>(null);
  myPermissions = signal<MyPermission[]>([]);

  private readonly branchCtx = inject(BranchContext);

  isAdmin = computed(() => (this.me()?.roles ?? []).includes('ADMIN'));

  /** Mobile-only: grid shows at most 9 tiles until expanded. */
  showAllModules = signal(false);

  /** Modules actually rendered (permission-filtered) — decides if 'View all' is needed. */
  visibleModuleCount = computed(() => this.cards().filter((c) => !c.hidden).length);

  toggleShowAllModules(): void {
    this.showAllModules.set(!this.showAllModules());
  }

  /** Branch shown on the hero chip: effective branch name, or null for the all-branches view. */
  branchLabel = computed(() => {
    const code = this.branchCtx.effective();
    if (!code) return null;
    const opt = this.branchCtx.options().find((b) => b.code === code);
    return opt ? opt.name : code;
  });

  // Date line in the mobile hero, formatted in the current UI language.
  today = computed(() =>
    new Date().toLocaleDateString(this.translation.currentLang() === 'sw' ? 'sw-TZ' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  );

  canView = (module: string): boolean => {
    if (this.isAdmin()) return true;
    const mod = String(module).toUpperCase();
    const p = this.myPermissions().find((x) => String(x.module).toUpperCase() === mod);
    return Boolean(p?.canView);
  };

  cards = computed<HomeCard[]>(() => {
    this.translation.currentLang();
    return [
      {
        title: this.translation.translate('nav.counter'),
        icon: 'sales',
        description: this.translation.translate('home.counter.description'),
        route: '/counter',
        hidden: !this.canView('COUNTER') && !this.canView('SALES') && !this.canView('EXPENSES')
      },
      {
        title: this.translation.translate('nav.products'),
        icon: 'products',
        description: this.translation.translate('home.products.description'),
        route: '/products',
        hidden: !this.canView('PRODUCTS')
      },
      {
        title: this.translation.translate('nav.inventory'),
        icon: 'inventory',
        description: this.translation.translate('home.inventory.description'),
        route: '/inventory',
        hidden: !this.canView('INVENTORY')
      },
      {
        title: this.translation.translate('nav.stockMovements'),
        icon: 'stockMovements',
        description: this.translation.translate('home.stockMovements.description'),
        route: '/stock-movements',
        hidden: !this.canView('STOCK_MOVEMENTS')
      },
      {
        title: this.translation.translate('nav.transfers'),
        icon: 'transfers',
        description: this.translation.translate('home.transfers.description'),
        route: '/transfers',
        hidden: !this.canView('TRANSFERS')
      },
      {
        title: this.translation.translate('nav.purchasing'),
        icon: 'purchasing',
        description: this.translation.translate('home.purchasing.description'),
        route: '/purchasing',
        hidden: !this.canView('PURCHASING')
      },
      {
        title: this.translation.translate('nav.sales'),
        icon: 'sales',
        description: this.translation.translate('home.sales.description'),
        route: '/sales',
        hidden: !this.canView('SALES')
      },
      {
        title: this.translation.translate('nav.mySales'),
        icon: 'mySales',
        description: this.translation.translate('home.mySales.description'),
        route: '/my-sales',
        hidden: !this.canView('MY_SALES')
      },
      {
        title: this.translation.translate('nav.customers'),
        icon: 'customers',
        description: this.translation.translate('home.customers.description'),
        route: '/customers',
        hidden: !this.canView('CUSTOMERS')
      },
      {
        title: this.translation.translate('nav.returns'),
        icon: 'returns',
        description: this.translation.translate('home.returns.description'),
        route: '/returns',
        hidden: !(this.canView('RETURNS') || this.canView('SALES'))
      },
      {
        title: this.translation.translate('nav.expiryAlerts'),
        icon: 'expiryAlerts',
        description: this.translation.translate('home.expiryAlerts.description'),
        route: '/expiry-alerts',
        hidden: !this.canView('EXPIRY_ALERTS')
      },
      {
        title: this.translation.translate('nav.expenses'),
        icon: 'expenses',
        description: this.translation.translate('home.expenses.description'),
        route: '/expenses',
        hidden: !this.canView('EXPENSES')
      },
      {
        title: this.translation.translate('nav.reports'),
        icon: 'reports',
        description: this.translation.translate('home.reports.description'),
        route: '/reports',
        hidden: !this.canView('REPORTS')
      },
      {
        title: this.translation.translate('nav.profitManagement'),
        icon: 'profitManagement',
        description: this.translation.translate('home.profitManagement.description'),
        route: '/profit-management',
        hidden: !this.canView('PROFIT_MANAGEMENT')
      },
      {
        title: this.translation.translate('nav.usersRoles'),
        icon: 'users',
        description: this.translation.translate('home.usersRoles.description'),
        route: '/users',
        hidden: !this.canView('USERS_ROLES')
      }
    ];
  });

  constructor(
    private readonly gql: GraphqlService,
    private readonly auth: AuthService,
    private readonly session: SessionService,
    private readonly router: Router,
    private readonly translation: TranslationService
  ) {
    this.loadMe();
    this.loadMyPermissions();
  }

  loadMe(): void {
    this.loading.set(true);
    this.error.set(null);

    const query = `query Me { me { id name email roles } }`;
    this.gql.request<MeQueryResult>(query).subscribe({
      next: (res) => {
        this.me.set(res.me);
        this.loading.set(false);
      },
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to load user');
        this.loading.set(false);
      }
    });
  }

  loadMyPermissions(): void {
    const query = `query MyPermissions { myPermissions { module canView canCreate canEdit canDelete } }`;
    this.gql.request<MyPermissionsQueryResult>(query).subscribe({
      next: (res) => this.myPermissions.set(res.myPermissions ?? []),
      error: () => this.myPermissions.set([])
    });
  }

  logout(): void {
    this.session.logout();
    this.router.navigateByUrl('/login');
  }
}
