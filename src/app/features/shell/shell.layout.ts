import { effect, Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../core/auth/auth.service';
import { SessionService } from '../../core/auth/session.service';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { ShellHeaderComponent } from './shell-header.component';
import { ToastsComponent } from '../../shared/ui/toasts/toasts.component';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { PendingReceivingService } from '../../shared/services/pending-receiving.service';
import { BranchContext } from '../../shared/services/branch-context.service';
import { BrandingService } from '../../shared/services/branding.service';
import { CalendarService } from '../../shared/services/calendar.service';
import { ResponsiveTablesDirective } from '../../shared/ui/table/table-shell.component';

type MeQueryResult = {
  me: {
    id: string;
    name: string;
    email: string;
    roles: string[];
  } | null;
};

type UserPermission = {
  module: string;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

type MyPermissionsQueryResult = {
  myPermissions: UserPermission[];
};

type ExpiryAlertsQueryResult = {
  expiryAlerts: Array<{ productId: string }>;
};

type LowStockAlertsQueryResult = {
  lowStockAlerts: Array<{ productId: string }>;
};

type AdminUser = {
  id: string;
  name: string;
  email: string;
};

type UsersQueryResult = {
  users: AdminUser[];
};

@Component({
  selector: 'cis-shell',
  standalone: true,
  imports: [CommonModule, A11yModule, RouterLink, RouterLinkActive, RouterOutlet, ShellHeaderComponent, ToastsComponent, TranslatePipe],
  hostDirectives: [ResponsiveTablesDirective],
  providers: [CalendarService],
  templateUrl: './shell.layout.html',
  styleUrl: './shell.layout.scss'
})
export class ShellLayout {
  protected readonly session = inject(SessionService);

  isAuthed = computed(() => this.auth.isAuthenticated());

  currentUrl = signal<string>('/');
  isHome = computed(() => this.currentUrl() === '/home' || this.currentUrl().startsWith('/home?'));

  sidebarOpen = signal(true);
  isMobile = signal(false);
  sidebarHover = signal(false);
  isMini = computed(() => !this.isMobile() && this.sidebarOpen() && !this.sidebarHover());

  productsExpanded = signal(false);
  isProductsSection = computed(() => {
    const url = this.currentUrl();
    return url.startsWith('/product-dashboard') || url.startsWith('/products') || url.startsWith('/categories') || url.startsWith('/expiry-alerts');
  });

  // Highlights the Inventory bottom tab for any inventory-related route.
  isInventorySection = computed(() => {
    const url = this.currentUrl();
    return url.startsWith('/inventory') || url.startsWith('/stock-movements') || url.startsWith('/transfers');
  });

  salesExpanded = signal(false);
  customersExpanded = signal(false);
  isCustomersSection = computed(() => /^\/(?:customers|calendar)(?:[/?#;]|$)/.test(this.currentUrl()));
  isSalesSection = computed(() => {
    const url = this.currentUrl();
    return url.startsWith('/sales') || url.startsWith('/my-sales');
  });

  financeExpanded = signal(false);
  isFinanceSection = computed(() => {
    const url = this.currentUrl();
    return url.startsWith('/expenses') || url.startsWith('/expense-categories') || url.startsWith('/profit-management');
  });

  usersRolesExpanded = signal(false);
  isUsersRolesSection = computed(() => {
    const url = this.currentUrl();
    return url.startsWith('/users') || url.startsWith('/roles');
  });

  user = signal<MeQueryResult['me']>(null);
  userMenuOpen = signal(false);
  notificationsOpen = signal(false);
  notificationsCount = signal(0);
  readonly calendar = inject(CalendarService);
  private readonly pendingReceiving = inject(PendingReceivingService);
  private readonly branchCtx = inject(BranchContext);
  private readonly branding = inject(BrandingService);
  pendingReceivingCount = this.pendingReceiving.count;
  langMenuOpen = signal(false);
  branchMenuOpen = signal(false);

  myPermissions = signal<UserPermission[]>([]);

  changePasswordOpen = signal(false);
  changePasswordCurrent = signal('');
  changePasswordNew = signal('');
  changePasswordLoading = signal(false);
  changePasswordError = signal<string | null>(null);
  changePasswordSuccess = signal<string | null>(null);

  resetUserPasswordOpen = signal(false);
  resetUserPasswordLoading = signal(false);
  resetUserPasswordError = signal<string | null>(null);
  resetUserPasswordSuccess = signal<string | null>(null);
  resetUserId = signal('');
  resetNewPassword = signal('');
  adminUsers = signal<AdminUser[]>([]);

  currentYear = new Date().getFullYear();

  constructor(
    private readonly auth: AuthService,
    private readonly gql: GraphqlService,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef
  ) {
    if (typeof window !== 'undefined') {
      // Phones + tablets use the bottom-tab layout; the sidebar becomes a bottom sheet.
      const viewport = window.matchMedia('(max-width: 1023px)');
      const updateViewport = () => {
        this.isMobile.set(viewport.matches);
        this.sidebarOpen.set(!viewport.matches);
        this.sidebarHover.set(false);
        this.closeSections();
      };
      updateViewport();
      viewport.addEventListener('change', updateViewport);
      this.destroyRef.onDestroy(() => viewport.removeEventListener('change', updateViewport));
    }
    this.currentUrl.set(this.router.url);
    this.router.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((e) => {
      if (e instanceof NavigationEnd) {
        this.currentUrl.set(e.urlAfterRedirects);
        this.closeMenus();
        this.closeSections();
        this.sidebarHover.set(false);
        if (this.isMobile()) this.closeSidebar();
        if (this.isAuthed()) this.loadPendingReceiving();
      }
    });

    if (this.isAuthed()) {
      this.loadMe();
      this.loadMyPermissions();
      this.loadPendingReceiving();
      this.refreshNotifications();
      this.branchCtx.load();
      // Branding (title, system color, logo) follows the selected branch; re-applies live on switch.
      effect(() => {
        if (this.branchCtx.loaded()) {
          this.branding.apply(this.branchCtx.effective());
        }
      });
    }
  }

  loadMe(): void {
    const query = `query Me { me { id name email roles } }`;
    this.gql.request<MeQueryResult>(query).subscribe({
      next: (res) => {
        this.user.set(res.me);
      },
      error: () => {
        this.user.set(null);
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

  canView(module: string): boolean {
    const u = this.user();
    if (u?.roles?.includes('ADMIN')) return true;
    const m = String(module).toUpperCase();
    const p = this.myPermissions().find((x) => String(x.module).toUpperCase() === m);
    return Boolean(p?.canView);
  }

  openChangePassword(): void {
    this.changePasswordError.set(null);
    this.changePasswordSuccess.set(null);
    this.changePasswordCurrent.set('');
    this.changePasswordNew.set('');
    this.changePasswordOpen.set(true);
  }

  closeChangePassword(): void {
    this.changePasswordOpen.set(false);
  }

  submitChangePassword(): void {
    if (!this.changePasswordCurrent().trim() || !this.changePasswordNew().trim()) return;
    this.changePasswordLoading.set(true);
    this.changePasswordError.set(null);
    this.changePasswordSuccess.set(null);

    const mutation = `mutation ChangeMyPassword($input: ChangeMyPasswordInput!) { changeMyPassword(input: $input) }`;
    this.gql
      .request<{ changeMyPassword: boolean }>(mutation, {
        input: {
          currentPassword: this.changePasswordCurrent(),
          newPassword: this.changePasswordNew()
        }
      })
      .subscribe({
        next: () => {
          this.changePasswordSuccess.set('Password updated');
          this.changePasswordLoading.set(false);
          this.changePasswordCurrent.set('');
          this.changePasswordNew.set('');
          this.changePasswordOpen.set(false);
        },
        error: (e: unknown) => {
          this.changePasswordError.set(e instanceof Error ? e.message : 'Failed to update password');
          this.changePasswordLoading.set(false);
        }
      });
  }

  openResetUserPassword(): void {
    const u = this.user();
    if (!u?.roles?.includes('ADMIN')) return;

    this.resetUserPasswordError.set(null);
    this.resetUserPasswordSuccess.set(null);
    this.resetUserId.set('');
    this.resetNewPassword.set('');
    this.resetUserPasswordOpen.set(true);

    const qUsers = `query { users { id name email } }`;
    this.gql.request<UsersQueryResult>(qUsers).subscribe({
      next: (res) => this.adminUsers.set(res.users ?? []),
      error: () => this.adminUsers.set([])
    });
  }

  closeResetUserPassword(): void {
    this.resetUserPasswordOpen.set(false);
  }

  submitResetUserPassword(): void {
    if (!this.resetUserId().trim() || !this.resetNewPassword().trim()) return;
    this.resetUserPasswordLoading.set(true);
    this.resetUserPasswordError.set(null);
    this.resetUserPasswordSuccess.set(null);

    const mutation = `mutation ResetUserPassword($input: ResetUserPasswordInput!) {
      resetUserPassword(input: $input) { id }
    }`;

    this.gql
      .request<{ resetUserPassword: { id: string } }>(mutation, {
        input: {
          userId: this.resetUserId(),
          newPassword: this.resetNewPassword()
        }
      })
      .subscribe({
        next: () => {
          this.resetUserPasswordSuccess.set('Password reset');
          this.resetUserPasswordLoading.set(false);
          this.resetUserPasswordOpen.set(false);
        },
        error: (e: unknown) => {
          this.resetUserPasswordError.set(e instanceof Error ? e.message : 'Failed to reset password');
          this.resetUserPasswordLoading.set(false);
        }
      });
  }

  toggleUserMenu(): void {
    this.userMenuOpen.set(!this.userMenuOpen());
    if (this.userMenuOpen()) {
      this.notificationsOpen.set(false);
      this.langMenuOpen.set(false);
      this.branchMenuOpen.set(false);
    }
  }

  toggleNotifications(): void {
    this.notificationsOpen.set(!this.notificationsOpen());
    if (this.notificationsOpen()) {
      this.userMenuOpen.set(false);
      this.langMenuOpen.set(false);
      this.branchMenuOpen.set(false);
      this.refreshNotifications();
    }
  }

  closeMenus(): void {
    this.userMenuOpen.set(false);
    this.notificationsOpen.set(false);
    this.langMenuOpen.set(false);
    this.branchMenuOpen.set(false);
  }

  toggleLangMenu(): void {
    this.langMenuOpen.set(!this.langMenuOpen());
    if (this.langMenuOpen()) {
      this.userMenuOpen.set(false);
      this.notificationsOpen.set(false);
      this.branchMenuOpen.set(false);
    }
  }

  toggleBranchMenu(): void {
    this.branchMenuOpen.set(!this.branchMenuOpen());
    if (this.branchMenuOpen()) {
      this.userMenuOpen.set(false);
      this.notificationsOpen.set(false);
      this.langMenuOpen.set(false);
    }
  }

  toggleProducts(): void {
    this.productsExpanded.set(!this.productsExpanded());
  }

  toggleSales(): void {
    this.salesExpanded.set(!this.salesExpanded());
  }

  toggleFinance(): void {
    this.financeExpanded.set(!this.financeExpanded());
  }

  toggleUsersRoles(): void {
    this.usersRolesExpanded.set(!this.usersRolesExpanded());
  }

  toggleSidebar(): void {
    this.closeMenus();
    this.sidebarOpen.set(!this.sidebarOpen());
    if (!this.sidebarOpen()) this.closeSections();
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
    this.sidebarHover.set(false);
    this.closeSections();
  }

  onSidebarEnter(): void {
    if (!this.isMobile()) this.sidebarHover.set(true);
  }

  onSidebarLeave(): void {
    this.sidebarHover.set(false);
    this.closeSections();
  }

  private closeSections(): void {
    this.customersExpanded.set(false);
    this.productsExpanded.set(false);
    this.salesExpanded.set(false);
    this.financeExpanded.set(false);
    this.usersRolesExpanded.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenus();
    this.closeSections();
    if (this.isMobile()) this.closeSidebar();
  }

  loadPendingReceiving(): void {
    this.pendingReceiving.refresh();
  }

  refreshNotifications(): void {
    if (!this.canView('EXPIRY_ALERTS')) {
      this.notificationsCount.set(this.pendingReceivingCount());
      return;
    }
    const expiryQuery = `query Expiry($days: Int!, $branch: String) { expiryAlerts(days: $days, branch: $branch) { productId } }`;
    const lowStockQuery = `query LowStock($threshold: Int!, $branch: String) { lowStockAlerts(threshold: $threshold, branch: $branch) { productId } }`;

    this.gql.request<ExpiryAlertsQueryResult>(expiryQuery, { days: 30, branch: this.branchCtx.effective() }).subscribe({
      next: (res) => {
        const expiryCount = res.expiryAlerts.length;
        this.gql.request<LowStockAlertsQueryResult>(lowStockQuery, { threshold: 10, branch: this.branchCtx.effective() }).subscribe({
          next: (ls) => {
            this.notificationsCount.set(expiryCount + ls.lowStockAlerts.length + this.pendingReceivingCount());
          },
          error: () => {
            this.notificationsCount.set(expiryCount + this.pendingReceivingCount());
          }
        });
      },
      error: () => {
        this.notificationsCount.set(this.pendingReceivingCount());
      }
    });
  }

  logout(): void {
    this.session.logout();
    location.href = '/login';
  }
}
