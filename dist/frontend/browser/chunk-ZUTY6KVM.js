import {
  CIS_FORM_IMPORTS,
  CisFormFieldsComponent
} from "./chunk-COQ5BJ5B.js";
import {
  takeUntilDestroyed
} from "./chunk-V7QCAAYC.js";
import {
  ModalComponent
} from "./chunk-BBD5LARU.js";
import {
  FormBuilder,
  FormGroupDirective,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-M3DWOT55.js";
import {
  TranslatePipe
} from "./chunk-5XY6HXEM.js";
import {
  BranchContext,
  Component,
  DestroyRef,
  GraphqlService,
  Input,
  Output,
  computed,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-YVWVIYO4.js";

// src/app/features/products/product-edit-dialog/product-edit-dialog.component.ts
function ProductEditDialogComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
var ProductEditDialogComponent = class _ProductEditDialogComponent {
  product = input.required(...ngDevMode ? [{ debugName: "product" }] : []);
  saved = output();
  cancelled = output();
  gql = inject(GraphqlService);
  branchCtx = inject(BranchContext);
  fb = inject(FormBuilder);
  destroy = inject(DestroyRef);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  categories = signal(null, ...ngDevMode ? [{ debugName: "categories" }] : []);
  batchId = null;
  batchOriginal = "";
  form = this.fb.group({
    sku: ["", [Validators.required]],
    barcode: [""],
    batchNumber: [""],
    name: ["", [Validators.required]],
    brand: [""],
    category: [""],
    variant: [""],
    unitOfMeasure: [""],
    buyingPrice: [null],
    sellingPrice: [null]
  });
  fields = computed(() => {
    const cats = this.categories();
    return [
      { key: "name", label: "common.name", required: true },
      { key: "sku", label: "common.sku", required: true },
      { key: "barcode", label: "Barcode" },
      { key: "batchNumber", label: "common.batch", readonly: !this.batchId, placeholder: "No batch" },
      { key: "brand", label: "Brand" },
      cats?.length ? { key: "category", label: "common.category", type: "select", options: [
        { value: "", label: "common.selectCategory" },
        ...cats.map((c) => ({ value: c, label: c }))
      ] } : { key: "category", label: "common.category" },
      { key: "buyingPrice", label: "common.costPrice", type: "currency" },
      { key: "sellingPrice", label: "common.sellingPrice", type: "currency" },
      { key: "unitOfMeasure", label: "Units" }
    ];
  }, ...ngDevMode ? [{ debugName: "fields" }] : []);
  ngOnInit() {
    const p = this.product();
    const latest = [...p.batches ?? []].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    this.batchId = latest?.id ?? null;
    this.batchOriginal = latest?.batchNumber ?? "";
    this.form.reset({
      sku: p.sku,
      barcode: p.barcode ?? "",
      batchNumber: latest?.batchNumber ?? "",
      name: p.name,
      brand: p.brand ?? "",
      category: p.category ?? "",
      variant: p.variant ?? "",
      unitOfMeasure: p.unitOfMeasure ?? "",
      buyingPrice: p.buyingPrice ?? null,
      sellingPrice: p.sellingPrice ?? null
    });
    this.loadCategories();
  }
  cancel() {
    if (!this.saving())
      this.cancelled.emit();
  }
  save() {
    if (this.saving())
      return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    const p = this.product();
    const raw = this.form.getRawValue();
    const input2 = {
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
    this.gql.request(`mutation UpdateProduct($input: UpdateProductInput!) {
        updateProduct(input: $input) { id }
      }`, { input: input2 }).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => this.saveBatchIfNeeded(),
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to update");
        this.saving.set(false);
      }
    });
  }
  saveBatchIfNeeded() {
    const newBatchNumber = String(this.form.getRawValue().batchNumber ?? "").trim();
    const shouldUpdate = !!this.batchId && newBatchNumber.length > 0 && newBatchNumber !== this.batchOriginal;
    if (!shouldUpdate) {
      this.saving.set(false);
      this.saved.emit();
      return;
    }
    this.gql.request(`mutation UpdateBatchNumber($input: UpdateBatchNumberInput!) {
        updateBatchNumber(input: $input) { id }
      }`, { input: { batchId: this.batchId, batchNumber: newBatchNumber } }).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => {
        this.saving.set(false);
        this.saved.emit();
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to update batch");
        this.saving.set(false);
      }
    });
  }
  loadCategories() {
    this.gql.request(`query Categories($filter: CategoryFilter) { categories(filter: $filter) { id name active } }`, { filter: { branch: this.branchCtx.effective() } }).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: (res) => this.categories.set(res.categories.filter((c) => c.active).map((c) => c.name)),
      error: () => this.categories.set([])
    });
  }
  static \u0275fac = function ProductEditDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductEditDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductEditDialogComponent, selectors: [["cis-product-edit-dialog"]], inputs: { product: [1, "product"] }, outputs: { saved: "saved", cancelled: "cancelled" }, decls: 14, vars: 19, consts: [[3, "close", "open", "title"], [1, "grid", "gap-4", 3, "ngSubmit", "formGroup"], [1, "grid", "max-h-[60dvh]", "gap-3", "overflow-y-auto", "p-1", "sm:grid-cols-2", 3, "disabled"], [3, "form", "fields"], ["role", "alert", 1, "text-sm", "text-red-600", "dark:text-red-400"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:bg-slate-700", "dark:text-slate-200", 3, "click", "disabled"], ["type", "submit", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "disabled:opacity-60", 3, "disabled"]], template: function ProductEditDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "cis-modal", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275listener("close", function ProductEditDialogComponent_Template_cis_modal_close_0_listener() {
        return ctx.cancel();
      });
      \u0275\u0275elementStart(3, "form", 1);
      \u0275\u0275listener("ngSubmit", function ProductEditDialogComponent_Template_form_ngSubmit_3_listener() {
        return ctx.save();
      });
      \u0275\u0275elementStart(4, "fieldset", 2);
      \u0275\u0275element(5, "cis-form-fields", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, ProductEditDialogComponent_Conditional_6_Template, 2, 1, "p", 4);
      \u0275\u0275elementStart(7, "div", 5)(8, "button", 6);
      \u0275\u0275listener("click", function ProductEditDialogComponent_Template_button_click_8_listener() {
        return ctx.cancel();
      });
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 7);
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275property("open", true)("title", \u0275\u0275pipeBind1(1, 11, "common.edit") + " " + \u0275\u0275pipeBind1(2, 13, "common.product"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275property("form", ctx.form)("fields", ctx.fields());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 6 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 15, "common.cancel"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.saving() || ctx.form.invalid);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 17, "common.save"));
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgControlStatusGroup, FormGroupDirective, ModalComponent, CisFormFieldsComponent, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductEditDialogComponent, [{
    type: Component,
    args: [{ selector: "cis-product-edit-dialog", standalone: true, imports: [ReactiveFormsModule, ModalComponent, TranslatePipe, CIS_FORM_IMPORTS], template: `<cis-modal [open]="true" [title]="('common.edit' | translate) + ' ' + ('common.product' | translate)" (close)="cancel()">\r
  <form [formGroup]="form" (ngSubmit)="save()" class="grid gap-4">\r
    <fieldset [disabled]="saving()" class="grid max-h-[60dvh] gap-3 overflow-y-auto p-1 sm:grid-cols-2">\r
      <cis-form-fields [form]="form" [fields]="fields()" />\r
    </fieldset>\r
    @if (error()) { <p role="alert" class="text-sm text-red-600 dark:text-red-400">{{ error() }}</p> }\r
    <div class="flex justify-end gap-2">\r
      <button type="button" class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-200" [disabled]="saving()" (click)="cancel()">{{ 'common.cancel' | translate }}</button>\r
      <button type="submit" class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60" [disabled]="saving() || form.invalid">{{ 'common.save' | translate }}</button>\r
    </div>\r
  </form>\r
</cis-modal>\r
` }]
  }], null, { product: [{ type: Input, args: [{ isSignal: true, alias: "product", required: true }] }], saved: [{ type: Output, args: ["saved"] }], cancelled: [{ type: Output, args: ["cancelled"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductEditDialogComponent, { className: "ProductEditDialogComponent", filePath: "app/features/products/product-edit-dialog/product-edit-dialog.component.ts", lineNumber: 33 });
})();

export {
  ProductEditDialogComponent
};
//# sourceMappingURL=chunk-ZUTY6KVM.js.map
