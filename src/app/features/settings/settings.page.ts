import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { PermissionService } from '../../shared/services/permission.service';
import { BrandingService } from '../../shared/services/branding.service';
import { BranchContext } from '../../shared/services/branch-context.service';
import { ToastService } from '../../shared/services/toast.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

type BrandingDto = {
  title: string | null;
  description: string | null;
  primaryColor: string | null;
  logoData: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
};

const MAX_LOGO_BYTES = 400 * 1024;

@Component({
  selector: 'cis-settings-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
  templateUrl: './settings.page.html'
})
export class SettingsPage {
  readonly perm = inject(PermissionService);
  readonly branding = inject(BrandingService);
  readonly branchCtx = inject(BranchContext);
  private readonly fb = inject(FormBuilder);
  private readonly gql = inject(GraphqlService);
  private readonly toast = inject(ToastService);

  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);

  /** null = global default scope, otherwise a branch code. */
  scope = signal<string | null>(null);

  /** The effective branding this scope resolves to right now — used for inherit placeholders. */
  effective = signal<BrandingDto | null>(null);
  /** Currently stored logo override (null = inherit/default). */
  logoData = signal<string | null>(null);
  logoTooBig = signal(false);

  form = this.fb.group({
    title: [''],
    description: [''],
    primaryColor: [''],
    contactEmail: [''],
    contactPhone: ['']
  });

  readonly canEdit = computed(() => this.perm.canEdit('SETTINGS'));

  constructor() {
    this.branchCtx.load();
    this.loadScope();
  }

  scopeOptions = computed(() => this.branchCtx.options());

  setScope(value: string): void {
    this.scope.set(value === '' ? null : value);
    this.loadScope();
  }

  loadScope(): void {
    this.loading.set(true);
    this.error.set(null);
    const branch = this.scope();
    const q = `query BrandingEditor($branch: String) {
      override: brandingOverride(branch: $branch) { title description primaryColor logoData contactEmail contactPhone }
      effective: branding(branch: $branch) { title description primaryColor logoData contactEmail contactPhone }
    }`;
    this.gql.request<{ override: BrandingDto | null; effective: BrandingDto }>(q, { branch }).subscribe({
      next: (res) => {
        const o = res.override;
        this.effective.set(res.effective);
        this.form.reset({
          title: o?.title ?? '',
          description: o?.description ?? '',
          primaryColor: o?.primaryColor ?? '',
          contactEmail: o?.contactEmail ?? '',
          contactPhone: o?.contactPhone ?? ''
        }, { emitEvent: false });
        this.logoData.set(o?.logoData ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Failed to load settings');
        this.loading.set(false);
      }
    });
  }

  onLogoFile(event: Event): void {
    this.logoTooBig.set(false);
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > MAX_LOGO_BYTES) {
      this.logoTooBig.set(true);
      input.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => this.logoData.set(String(reader.result));
    reader.readAsDataURL(file);
  }

  clearLogo(): void {
    this.logoData.set(null);
  }

  save(): void {
    if (this.saving()) return;
    this.saving.set(true);
    this.error.set(null);
    const v = this.form.getRawValue();
    const input = {
      branch: this.scope(),
      title: v.title?.trim() || null,
      description: v.description?.trim() || null,
      primaryColor: v.primaryColor?.trim() || null,
      logoData: this.logoData(),
      contactEmail: v.contactEmail?.trim() || null,
      contactPhone: v.contactPhone?.trim() || null
    };
    const m = `mutation SaveBranding($input: SaveBrandingInput!) { saveBranding(input: $input) { title } }`;
    this.gql.request(m, { input }).subscribe({
      next: () => {
        this.saving.set(false);
        // Re-apply branding live: system color, titles, logo update across the app.
        this.branding.refresh(this.branchCtx.effective());
        this.loadScope();
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.message ?? 'Failed to save settings');
        this.toast.error(err?.message ?? 'Failed to save settings');
      }
    });
  }
}
