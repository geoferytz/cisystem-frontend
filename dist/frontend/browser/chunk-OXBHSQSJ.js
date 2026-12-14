import {
  BrandingService
} from "./chunk-3NLV6NAM.js";
import {
  PermissionService
} from "./chunk-XHETWVNB.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-M3DWOT55.js";
import {
  TranslatePipe
} from "./chunk-22UEQOMD.js";
import {
  BranchContext,
  CommonModule,
  Component,
  GraphqlService,
  ToastService,
  computed,
  inject,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-YVWVIYO4.js";
import "./chunk-Y5RQAIA6.js";

// src/app/features/settings/settings.page.ts
var _forTrack0 = ($index, $item) => $item.code;
function SettingsPage_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r1 = ctx.$implicit;
    \u0275\u0275property("value", b_r1.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", b_r1.name, " (", b_r1.code, ")");
  }
}
function SettingsPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "settings.inheritHint"));
  }
}
function SettingsPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "common.loading"));
  }
}
function SettingsPage_Conditional_16_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 21);
  }
  if (rf & 2) {
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
  }
}
function SettingsPage_Conditional_16_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 22);
  }
  if (rf & 2) {
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
  }
}
function SettingsPage_Conditional_16_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 23);
  }
}
function SettingsPage_Conditional_16_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "settings.logoTooBig"));
  }
}
function SettingsPage_Conditional_16_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function SettingsPage_Conditional_16_Conditional_40_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearLogo());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "settings.clearLogo"), " ");
  }
}
function SettingsPage_Conditional_16_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error());
  }
}
function SettingsPage_Conditional_16_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "button", 34);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.saving() ? \u0275\u0275pipeBind1(3, 2, "common.saving") : \u0275\u0275pipeBind1(4, 4, "common.save"), " ");
  }
}
function SettingsPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 10);
    \u0275\u0275listener("ngSubmit", function SettingsPage_Conditional_16_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save());
    });
    \u0275\u0275elementStart(1, "section", 11)(2, "h3", 12);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 13)(6, "label", 14)(7, "span", 3);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 14)(12, "span", 3);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "section", 11)(17, "h3", 12);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 17);
    \u0275\u0275element(21, "input", 18)(22, "input", 19);
    \u0275\u0275elementStart(23, "span", 7);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "section", 11)(27, "h3", 12);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 20);
    \u0275\u0275conditionalCreate(31, SettingsPage_Conditional_16_Conditional_31_Template, 1, 1, "img", 21)(32, SettingsPage_Conditional_16_Conditional_32_Template, 1, 1, "img", 22)(33, SettingsPage_Conditional_16_Conditional_33_Template, 1, 0, "img", 23);
    \u0275\u0275elementStart(34, "div", 24)(35, "input", 25);
    \u0275\u0275listener("change", function SettingsPage_Conditional_16_Template_input_change_35_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onLogoFile($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 7);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(39, SettingsPage_Conditional_16_Conditional_39_Template, 3, 3, "span", 26);
    \u0275\u0275conditionalCreate(40, SettingsPage_Conditional_16_Conditional_40_Template, 3, 3, "button", 27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "section", 11)(42, "h3", 12);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 28)(46, "label", 14)(47, "span", 3);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(50, "input", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "label", 14)(52, "span", 3);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(55, "input", 30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(56, SettingsPage_Conditional_16_Conditional_56_Template, 2, 1, "div", 31);
    \u0275\u0275conditionalCreate(57, SettingsPage_Conditional_16_Conditional_57_Template, 5, 6, "div", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    let tmp_10_0;
    let tmp_10_1;
    let tmp_16_0;
    let tmp_18_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r2.form);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 20, "settings.identity"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 22, "settings.systemTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ((tmp_4_0 = ctx_r2.effective()) == null ? null : tmp_4_0.title) ?? "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 24, "settings.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ((tmp_6_0 = ctx_r2.effective()) == null ? null : tmp_6_0.description) ?? "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 26, "settings.systemColor"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 28, "settings.colorHint"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 30, "settings.logo"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_10_0 = ctx_r2.logoData()) ? 31 : (tmp_10_0 = (tmp_10_1 = ctx_r2.effective()) == null ? null : tmp_10_1.logoData) ? 32 : 33, tmp_10_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 32, "settings.logoHint"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.logoTooBig() ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.logoData() ? 40 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 34, "settings.contacts"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(49, 36, "settings.contactEmail"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ((tmp_16_0 = ctx_r2.effective()) == null ? null : tmp_16_0.contactEmail) ?? "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(54, 38, "settings.contactPhone"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ((tmp_18_0 = ctx_r2.effective()) == null ? null : tmp_18_0.contactPhone) ?? "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.error() ? 56 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canEdit() ? 57 : -1);
  }
}
var MAX_LOGO_BYTES = 400 * 1024;
var SettingsPage = class _SettingsPage {
  perm = inject(PermissionService);
  branding = inject(BrandingService);
  branchCtx = inject(BranchContext);
  fb = inject(FormBuilder);
  gql = inject(GraphqlService);
  toast = inject(ToastService);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  /** null = global default scope, otherwise a branch code. */
  scope = signal(null, ...ngDevMode ? [{ debugName: "scope" }] : []);
  /** The effective branding this scope resolves to right now — used for inherit placeholders. */
  effective = signal(null, ...ngDevMode ? [{ debugName: "effective" }] : []);
  /** Currently stored logo override (null = inherit/default). */
  logoData = signal(null, ...ngDevMode ? [{ debugName: "logoData" }] : []);
  logoTooBig = signal(false, ...ngDevMode ? [{ debugName: "logoTooBig" }] : []);
  form = this.fb.group({
    title: [""],
    description: [""],
    primaryColor: [""],
    contactEmail: [""],
    contactPhone: [""]
  });
  canEdit = computed(() => this.perm.canEdit("SETTINGS"), ...ngDevMode ? [{ debugName: "canEdit" }] : []);
  constructor() {
    this.branchCtx.load();
    this.loadScope();
  }
  scopeOptions = computed(() => this.branchCtx.options(), ...ngDevMode ? [{ debugName: "scopeOptions" }] : []);
  setScope(value) {
    this.scope.set(value === "" ? null : value);
    this.loadScope();
  }
  loadScope() {
    this.loading.set(true);
    this.error.set(null);
    const branch = this.scope();
    const q = `query BrandingEditor($branch: String) {
      override: brandingOverride(branch: $branch) { title description primaryColor logoData contactEmail contactPhone }
      effective: branding(branch: $branch) { title description primaryColor logoData contactEmail contactPhone }
    }`;
    this.gql.request(q, { branch }).subscribe({
      next: (res) => {
        const o = res.override;
        this.effective.set(res.effective);
        this.form.reset({
          title: o?.title ?? "",
          description: o?.description ?? "",
          primaryColor: o?.primaryColor ?? "",
          contactEmail: o?.contactEmail ?? "",
          contactPhone: o?.contactPhone ?? ""
        }, { emitEvent: false });
        this.logoData.set(o?.logoData ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message ?? "Failed to load settings");
        this.loading.set(false);
      }
    });
  }
  onLogoFile(event) {
    this.logoTooBig.set(false);
    const input = event.target;
    const file = input.files?.[0];
    if (!file)
      return;
    if (file.size > MAX_LOGO_BYTES) {
      this.logoTooBig.set(true);
      input.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => this.logoData.set(String(reader.result));
    reader.readAsDataURL(file);
  }
  clearLogo() {
    this.logoData.set(null);
  }
  save() {
    if (this.saving())
      return;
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
        this.branding.refresh(this.branchCtx.effective());
        this.loadScope();
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.message ?? "Failed to save settings");
        this.toast.error(err?.message ?? "Failed to save settings");
      }
    });
  }
  static \u0275fac = function SettingsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsPage, selectors: [["cis-settings-page"]], decls: 17, vars: 12, consts: [[1, "flex", "items-center", "justify-between"], [1, "text-xl", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-3"], [1, "text-sm", "font-semibold", "text-slate-700", "dark:text-slate-300"], [1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-800", "px-3", "py-2", "text-sm", "text-slate-800", "dark:text-slate-200", 3, "change", "value"], ["value", ""], [3, "value"], [1, "text-xs", "text-slate-500", "dark:text-slate-400"], [1, "mt-6", "text-sm", "text-slate-500", "dark:text-slate-400"], [1, "mt-4", "grid", "max-w-2xl", "gap-4", 3, "formGroup"], [1, "mt-4", "grid", "max-w-2xl", "gap-4", 3, "ngSubmit", "formGroup"], [1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "ring-1", "ring-slate-200", "dark:ring-slate-700"], [1, "text-sm", "font-bold", "uppercase", "tracking-wider", "text-slate-500", "dark:text-slate-400"], [1, "mt-3", "grid", "gap-3"], [1, "grid", "gap-1"], ["type", "text", "formControlName", "title", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-800", "dark:text-slate-200", 3, "placeholder"], ["type", "text", "formControlName", "description", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-800", "dark:text-slate-200", 3, "placeholder"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-3"], ["type", "color", "formControlName", "primaryColor", 1, "h-10", "w-16", "cursor-pointer", "rounded-lg", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-900", "p-1"], ["type", "text", "formControlName", "primaryColor", "placeholder", "#5d4bbf", 1, "w-28", "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "font-mono", "text-slate-800", "dark:text-slate-200"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-4"], ["alt", "logo", 1, "h-16", "w-16", "rounded-xl", "object-contain", "ring-1", "ring-slate-200", "dark:ring-slate-600", "bg-white", 3, "src"], ["alt", "logo", 1, "h-16", "w-16", "rounded-xl", "object-contain", "ring-1", "ring-slate-200", "dark:ring-slate-600", "bg-white", "opacity-60", 3, "src"], ["src", "/NABO.png", "alt", "logo", 1, "h-16", "w-16", "rounded-xl", "object-contain", "ring-1", "ring-slate-200", "dark:ring-slate-600", "bg-white", "opacity-60"], [1, "grid", "gap-2"], ["type", "file", "accept", "image/png,image/jpeg,image/svg+xml,image/webp", 1, "text-sm", "text-slate-600", "dark:text-slate-300", "file:mr-3", "file:rounded-xl", "file:border-0", "file:bg-pink-500", "file:px-3", "file:py-2", "file:text-sm", "file:font-semibold", "file:text-white", 3, "change"], [1, "text-xs", "font-semibold", "text-[#B81104]", "dark:text-red-400"], ["type", "button", 1, "w-fit", "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-3", "py-1.5", "text-xs", "font-semibold", "text-slate-800", "dark:text-slate-200"], [1, "mt-3", "grid", "gap-3", "sm:grid-cols-2"], ["type", "email", "formControlName", "contactEmail", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-800", "dark:text-slate-200", 3, "placeholder"], ["type", "text", "formControlName", "contactPhone", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-900", "px-3", "py-2", "text-sm", "text-slate-800", "dark:text-slate-200", 3, "placeholder"], [1, "text-sm", "text-[#B81104]", "dark:text-red-400"], [1, "flex", "justify-end"], ["type", "button", 1, "w-fit", "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-3", "py-1.5", "text-xs", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click"], ["type", "submit", 1, "rounded-xl", "bg-pink-500", "px-5", "py-2.5", "text-sm", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "disabled"]], template: function SettingsPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      \u0275\u0275text(2);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "div", 2)(5, "label", 3);
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "select", 4);
      \u0275\u0275listener("change", function SettingsPage_Template_select_change_8_listener($event) {
        return ctx.setScope($event.target.value);
      });
      \u0275\u0275elementStart(9, "option", 5);
      \u0275\u0275text(10);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(12, SettingsPage_For_13_Template, 2, 3, "option", 6, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(14, SettingsPage_Conditional_14_Template, 3, 3, "span", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(15, SettingsPage_Conditional_15_Template, 3, 3, "div", 8)(16, SettingsPage_Conditional_16_Template, 58, 40, "form", 9);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, "settings.title"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 8, "settings.scope"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.scope() ?? "");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 10, "settings.globalDefault"));
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.scopeOptions());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.scope() ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 15 : 16);
    }
  }, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsPage, [{
    type: Component,
    args: [{ selector: "cis-settings-page", standalone: true, imports: [CommonModule, ReactiveFormsModule, TranslatePipe], template: `<div class="flex items-center justify-between">
  <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">{{ 'settings.title' | translate }}</h2>
</div>

<!-- Scope picker: global default or one branch. Branch rows fall back to the global one. -->
<div class="mt-4 flex flex-wrap items-center gap-3">
  <label class="text-sm font-semibold text-slate-700 dark:text-slate-300">{{ 'settings.scope' | translate }}</label>
  <select
    class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-200"
    [value]="scope() ?? ''"
    (change)="setScope($any($event.target).value)">
    <option value="">{{ 'settings.globalDefault' | translate }}</option>
    @for (b of scopeOptions(); track b.code) {
      <option [value]="b.code">{{ b.name }} ({{ b.code }})</option>
    }
  </select>
  @if (scope()) {
    <span class="text-xs text-slate-500 dark:text-slate-400">{{ 'settings.inheritHint' | translate }}</span>
  }
</div>

@if (loading()) {
  <div class="mt-6 text-sm text-slate-500 dark:text-slate-400">{{ 'common.loading' | translate }}</div>
} @else {
  <form class="mt-4 grid max-w-2xl gap-4" [formGroup]="form" (ngSubmit)="save()">

    <!-- Identity: title + description shown in the header and browser tab. -->
    <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 ring-1 ring-slate-200 dark:ring-slate-700">
      <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ 'settings.identity' | translate }}</h3>
      <div class="mt-3 grid gap-3">
        <label class="grid gap-1">
          <span class="text-sm font-semibold text-slate-700 dark:text-slate-300">{{ 'settings.systemTitle' | translate }}</span>
          <input type="text" formControlName="title" [placeholder]="effective()?.title ?? ''"
            class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-200" />
        </label>
        <label class="grid gap-1">
          <span class="text-sm font-semibold text-slate-700 dark:text-slate-300">{{ 'settings.description' | translate }}</span>
          <input type="text" formControlName="description" [placeholder]="effective()?.description ?? ''"
            class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-200" />
        </label>
      </div>
    </section>

    <!-- System color: drives the whole primary palette live. -->
    <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 ring-1 ring-slate-200 dark:ring-slate-700">
      <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ 'settings.systemColor' | translate }}</h3>
      <div class="mt-3 flex flex-wrap items-center gap-3">
        <input type="color" formControlName="primaryColor"
          class="h-10 w-16 cursor-pointer rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 p-1" />
        <input type="text" formControlName="primaryColor" placeholder="#5d4bbf"
          class="w-28 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono text-slate-800 dark:text-slate-200" />
        <span class="text-xs text-slate-500 dark:text-slate-400">{{ 'settings.colorHint' | translate }}</span>
      </div>
    </section>

    <!-- Logo: stored as a small data URI; empty inherits the default logo. -->
    <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 ring-1 ring-slate-200 dark:ring-slate-700">
      <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ 'settings.logo' | translate }}</h3>
      <div class="mt-3 flex flex-wrap items-center gap-4">
        @if (logoData(); as lg) {
          <img [src]="lg" alt="logo" class="h-16 w-16 rounded-xl object-contain ring-1 ring-slate-200 dark:ring-slate-600 bg-white" />
        } @else if (effective()?.logoData; as eff) {
          <img [src]="eff" alt="logo" class="h-16 w-16 rounded-xl object-contain ring-1 ring-slate-200 dark:ring-slate-600 bg-white opacity-60" />
        } @else {
          <img src="/NABO.png" alt="logo" class="h-16 w-16 rounded-xl object-contain ring-1 ring-slate-200 dark:ring-slate-600 bg-white opacity-60" />
        }
        <div class="grid gap-2">
          <input type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" (change)="onLogoFile($event)"
            class="text-sm text-slate-600 dark:text-slate-300 file:mr-3 file:rounded-xl file:border-0 file:bg-pink-500 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white" />
          <span class="text-xs text-slate-500 dark:text-slate-400">{{ 'settings.logoHint' | translate }}</span>
          @if (logoTooBig()) {
            <span class="text-xs font-semibold text-[#B81104] dark:text-red-400">{{ 'settings.logoTooBig' | translate }}</span>
          }
          @if (logoData()) {
            <button type="button" class="w-fit rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200" (click)="clearLogo()">
              {{ 'settings.clearLogo' | translate }}
            </button>
          }
        </div>
      </div>
    </section>

    <!-- Contacts shown on the login page. -->
    <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 ring-1 ring-slate-200 dark:ring-slate-700">
      <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ 'settings.contacts' | translate }}</h3>
      <div class="mt-3 grid gap-3 sm:grid-cols-2">
        <label class="grid gap-1">
          <span class="text-sm font-semibold text-slate-700 dark:text-slate-300">{{ 'settings.contactEmail' | translate }}</span>
          <input type="email" formControlName="contactEmail" [placeholder]="effective()?.contactEmail ?? ''"
            class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-200" />
        </label>
        <label class="grid gap-1">
          <span class="text-sm font-semibold text-slate-700 dark:text-slate-300">{{ 'settings.contactPhone' | translate }}</span>
          <input type="text" formControlName="contactPhone" [placeholder]="effective()?.contactPhone ?? ''"
            class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-200" />
        </label>
      </div>
    </section>

    @if (error()) {
      <div class="text-sm text-[#B81104] dark:text-red-400">{{ error() }}</div>
    }

    @if (canEdit()) {
      <div class="flex justify-end">
        <button type="submit" [disabled]="saving()"
          class="rounded-xl bg-pink-500 px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70">
          {{ saving() ? ('common.saving' | translate) : ('common.save' | translate) }}
        </button>
      </div>
    }
  </form>
}
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsPage, { className: "SettingsPage", filePath: "app/features/settings/settings.page.ts", lineNumber: 28 });
})();
export {
  SettingsPage
};
//# sourceMappingURL=chunk-OXBHSQSJ.js.map
