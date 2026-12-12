import { Component, DestroyRef, OnInit, computed, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { GraphqlService } from '../../../core/graphql/graphql.service';
import { BranchContext } from '../../../shared/services/branch-context.service';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';
import { ModalComponent } from '../../../shared/ui/modal/modal.component';
import { CIS_FORM_IMPORTS, FormField } from '../../../shared/ui/form/form-field.component';

export type EditableProduct = {
  id: string;
  sku: string;
  barcode?: string | null;
  name: string;
  brand?: string | null;
  category?: string | null;
  variant?: string | null;
  unitOfMeasure?: string | null;
  buyingPrice?: number | null;
  sellingPrice?: number | null;
  batches?: Array<{ id: string; batchNumber: string; createdAt: string }> | null;
};

type CategoriesResult = { categories: { id: string; name: string; active: boolean }[] };

@Component({
  selector: 'cis-product-edit-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent, TranslatePipe, CIS_FORM_IMPORTS],
  templateUrl: './product-edit-dialog.component.html'
})
export class ProductEditDialogComponent implements OnInit {
  readonly product = input.required<EditableProduct>();
  readonly saved = output<void>();
  readonly cancelled = output<void>();

  private readonly gql = inject(GraphqlService);
  private readonly branchCtx = inject(BranchContext);
  private readonly fb = inject(FormBuilder);
  private readonly destroy = inject(DestroyRef);

  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly categories = signal<string[] | null>(null);

  private batchId: string | null = null;
  private batchOriginal = '';

  readonly form = this.fb.group({
    sku: ['', [Validators.required]],
    barcode: [''],
    batchNumber: [''],
    name: ['', [Validators.required]],
    brand: [''],
    category: [''],
    variant: [''],
    unitOfMeasure: [''],
    buyingPrice: [null as number | null],
    sellingPrice: [null as number | null]
  });

  readonly fields = computed<FormField[]>(() => {
    const cats = this.categories();
    return [
      { key: 'name', label: 'common.name', required: true },
      { key: 'sku', label: 'common.sku', required: true },
      { key: 'barcode', label: 'Barcode' },
      { key: 'batchNumber', label: 'common.batch', readonly: !this.batchId, placeholder: 'No batch' },
      { key: 'brand', label: 'Brand' },
      cats?.length
        ? { key: 'category', label: 'common.category', type: 'select' as const, options: [
            { value: '', label: 'common.selectCategory' },
            ...cats.map(c => ({ value: c, label: c }))
          ] }
        : { key: 'category', label: 'common.category' },
      { key: 'buyingPrice', label: 'common.costPrice', type: 'currency' },
      { key: 'sellingPrice', label: 'common.sellingPrice', type: 'currency' },
      { key: 'unitOfMeasure', label: 'Units' }
    ];
  });

  ngOnInit(): void {
    const p = this.product();
    const latest = [...(p.batches ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    this.batchId = latest?.id ?? null;
    this.batchOriginal = latest?.batchNumber ?? '';
    this.form.reset({
      sku: p.sku,
      barcode: p.barcode ?? '',
      batchNumber: latest?.batchNumber ?? '',
      name: p.name,
      brand: p.brand ?? '',
      category: p.category ?? '',
      variant: p.variant ?? '',
      unitOfMeasure: p.unitOfMeasure ?? '',
      buyingPrice: p.buyingPrice ?? null,
      sellingPrice: p.sellingPrice ?? null
    });
    this.loadCategories();
  }

  cancel(): void {
    if (!this.saving()) this.cancelled.emit();
  }

  save(): void {
    if (this.saving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);

    const p = this.product();
    const raw = this.form.getRawValue();
    const input = {
      id: p.id,
      sku: raw.sku,
      barcode: raw.barcode,
      name: raw.name,
      brand: raw.brand,
      category: raw.category,
      variant: raw.variant,
      unitOfMeasure: raw.unitOfMeasure,
      buyingPrice: raw.buyingPrice,
      sellingPrice: raw.sellingPrice
    };

    this.gql.request<{ updateProduct: { id: string } }>(
      `mutation UpdateProduct($input: UpdateProductInput!) {
        updateProduct(input: $input) { id }
      }`, { input }
    ).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => this.saveBatchIfNeeded(),
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to update');
        this.saving.set(false);
      }
    });
  }

  private saveBatchIfNeeded(): void {
    const newBatchNumber = String(this.form.getRawValue().batchNumber ?? '').trim();
    const shouldUpdate = !!this.batchId && newBatchNumber.length > 0 && newBatchNumber !== this.batchOriginal;
    if (!shouldUpdate) {
      this.saving.set(false);
      this.saved.emit();
      return;
    }
    this.gql.request<{ updateBatchNumber: { id: string } }>(
      `mutation UpdateBatchNumber($input: UpdateBatchNumberInput!) {
        updateBatchNumber(input: $input) { id }
      }`, { input: { batchId: this.batchId, batchNumber: newBatchNumber } }
    ).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => {
        this.saving.set(false);
        this.saved.emit();
      },
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to update batch');
        this.saving.set(false);
      }
    });
  }

  private loadCategories(): void {
    this.gql.request<CategoriesResult>(`query Categories($filter: CategoryFilter) { categories(filter: $filter) { id name active } }`, { filter: { branch: this.branchCtx.effective() } })
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (res) => this.categories.set(res.categories.filter(c => c.active).map(c => c.name)),
        error: () => this.categories.set([])
      });
  }
}
