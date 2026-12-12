import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { PermissionService } from '../../shared/services/permission.service';
import { BranchContext } from '../../shared/services/branch-context.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { RowActionsMenuComponent } from '../../shared/ui/row-actions-menu/row-actions-menu.component';
import { PagerComponent } from '../../shared/ui/pager/pager.component';

type DiscountProduct = { id: string; sku: string; name: string; sellingPrice: number | null };

type Discount = {
  id: string;
  name: string;
  type: 'PERCENT' | 'FIXED';
  value: number;
  startDate: string | null;
  endDate: string | null;
  active: boolean;
  branchCode: string | null;
  products: DiscountProduct[];
};

type Branch = { id: string; code: string; name: string };

@Component({
  selector: 'cis-discounts-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe, RowActionsMenuComponent, PagerComponent],
  templateUrl: './discounts.page.html'
})
export class DiscountsPage {
  readonly perm = inject(PermissionService);
  private readonly fb = inject(FormBuilder);
  private readonly gql = inject(GraphqlService);
  private readonly branchCtx = inject(BranchContext);

  loading = signal(false);
  error = signal<string | null>(null);
  discounts = signal<Discount[]>([]);
  branches = signal<Branch[]>([]);
  allProducts = signal<DiscountProduct[]>([]);

  pageSize = signal(10);
  pageIndex = signal(0);
  /** In branch mode show only discounts that apply there: global ones plus branch-specific ones. */
  visibleDiscounts = computed(() => {
    const branch = this.branchCtx.effective();
    if (!branch) return this.discounts();
    return this.discounts().filter(d => !d.branchCode || String(d.branchCode).toUpperCase() === branch.toUpperCase());
  });

  displayed = computed(() => {
    const size = this.pageSize();
    const start = this.pageIndex() * size;
    return this.visibleDiscounts().slice(start, start + size);
  });

  dialogOpen = signal(false);
  editingId = signal<string | null>(null);
  saveWarning = signal<string[]>([]);

  confirmDeleteOpen = signal(false);
  pendingDeleteId = signal<string | null>(null);

  // Product picker state: free-text search over the catalog + selected ids.
  productQuery = signal('');
  selectedProducts = signal<DiscountProduct[]>([]);
  pickerResults = computed(() => {
    const q = this.productQuery().trim().toLowerCase();
    const chosen = new Set(this.selectedProducts().map(p => String(p.id)));
    const pool = this.allProducts().filter(p => !chosen.has(String(p.id)));
    if (!q) return pool.slice(0, 8);
    return pool.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)).slice(0, 8);
  });

  form = this.fb.group({
    name: ['', [Validators.required]],
    type: ['PERCENT' as 'PERCENT' | 'FIXED', [Validators.required]],
    value: [null as number | null, [Validators.required, Validators.min(0.0001)]],
    startDate: [''],
    endDate: [''],
    branchCode: [''],
    active: [true]
  });

  constructor() {
    this.perm.load();
    this.load();
    this.loadBranches();
    this.loadProducts();
  }

  private static readonly FIELDS = 'id name type value startDate endDate active branchCode products { id sku name sellingPrice }';

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.gql.request<{ discounts: Discount[] }>(`query Discounts { discounts { ${DiscountsPage.FIELDS} } }`, {}).subscribe({
      next: (res) => {
        this.discounts.set(res.discounts ?? []);
        this.loading.set(false);
      },
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to load discounts');
        this.loading.set(false);
      }
    });
  }

  private loadBranches(): void {
    this.gql.request<{ branchOptions: Branch[] }>('query BranchOptions { branchOptions { id code name } }', {}).subscribe({
      next: (res) => this.branches.set(res.branchOptions ?? []),
      error: () => {}
    });
  }

  private loadProducts(): void {
    this.gql.request<{ products: DiscountProduct[] }>(`query ProductsForDiscounts($filter: ProductFilter) {
      products(filter: $filter) { id sku name sellingPrice }
    }`, { filter: null }).subscribe({
      next: (res) => this.allProducts.set(res.products ?? []),
      error: () => {}
    });
  }

  today(): string {
    return new Date().toISOString().slice(0, 10);
  }

  statusOf(d: Discount): 'active' | 'scheduled' | 'expired' | 'inactive' {
    if (!d.active) return 'inactive';
    const today = this.today();
    if (d.startDate && d.startDate > today) return 'scheduled';
    if (d.endDate && d.endDate < today) return 'expired';
    return 'active';
  }

  openCreate(): void {
    this.error.set(null);
    this.saveWarning.set([]);
    this.editingId.set(null);
    this.selectedProducts.set([]);
    this.productQuery.set('');
    this.form.reset({ name: '', type: 'PERCENT', value: null, startDate: '', endDate: '', branchCode: '', active: true });
    this.dialogOpen.set(true);
  }

  openEdit(d: Discount): void {
    this.error.set(null);
    this.saveWarning.set([]);
    this.editingId.set(String(d.id));
    this.selectedProducts.set(d.products.map(p => ({ ...p, id: String(p.id) })));
    this.productQuery.set('');
    this.form.reset({
      name: d.name,
      type: d.type,
      value: d.value,
      startDate: d.startDate ?? '',
      endDate: d.endDate ?? '',
      branchCode: d.branchCode ?? '',
      active: d.active
    });
    this.dialogOpen.set(true);
  }

  closeDialog(): void {
    this.dialogOpen.set(false);
    this.editingId.set(null);
  }

  addProduct(p: DiscountProduct): void {
    this.selectedProducts.update(list => [...list, p]);
    this.productQuery.set('');
  }

  removeProduct(p: DiscountProduct): void {
    this.selectedProducts.update(list => list.filter(x => String(x.id) !== String(p.id)));
  }

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    if (!this.selectedProducts().length) {
      this.error.set('discounts.errorNoProducts');
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    const raw = this.form.getRawValue();
    const input: Record<string, unknown> = {
      id: this.editingId(),
      name: raw.name,
      type: raw.type,
      value: raw.value,
      startDate: raw.startDate || null,
      endDate: raw.endDate || null,
      active: raw.active,
      branchCode: raw.branchCode || null,
      productIds: this.selectedProducts().map(p => p.id)
    };
    const mutation = `mutation SaveDiscount($input: SaveDiscountInput!) {
      saveDiscount(input: $input) { discount { id } belowCostProducts }
    }`;
    this.gql.request<{ saveDiscount: { discount: { id: string }; belowCostProducts: string[] } }>(mutation, { input }).subscribe({
      next: (res) => {
        this.saveWarning.set(res.saveDiscount?.belowCostProducts ?? []);
        this.closeDialog();
        this.load();
      },
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to save discount');
        this.loading.set(false);
      }
    });
  }

  openDeleteConfirm(d: Discount): void {
    this.pendingDeleteId.set(String(d.id));
    this.confirmDeleteOpen.set(true);
  }

  cancelDeleteConfirm(): void {
    this.confirmDeleteOpen.set(false);
    this.pendingDeleteId.set(null);
  }

  confirmDelete(): void {
    const id = this.pendingDeleteId();
    if (!id) return;
    this.confirmDeleteOpen.set(false);
    this.pendingDeleteId.set(null);
    this.loading.set(true);
    this.gql.request<{ deleteDiscount: boolean }>('mutation DeleteDiscount($id: ID!) { deleteDiscount(id: $id) }', { id }).subscribe({
      next: () => this.load(),
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to delete discount');
        this.loading.set(false);
      }
    });
  }
}
