import {
  RowActionsMenuComponent
} from "./chunk-BMVW5DEO.js";
import {
  PermissionService
} from "./chunk-XHETWVNB.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-M3DWOT55.js";
import {
  PagerComponent
} from "./chunk-YBZUVDR6.js";
import {
  TranslatePipe
} from "./chunk-NI4MFNYK.js";
import {
  BranchContext,
  CommonModule,
  Component,
  DecimalPipe,
  GraphqlService,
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
  ɵɵinterpolate,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-YVWVIYO4.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-Y5RQAIA6.js";

// src/app/features/discounts/discounts.page.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.code;
function DiscountsPage_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, "common.add"), " ", \u0275\u0275pipeBind1(3, 5, "discounts.discount"), " ");
  }
}
function DiscountsPage_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 18);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "discounts.belowCostTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.saveWarning().join(", "));
  }
}
function DiscountsPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.error()));
  }
}
function DiscountsPage_For_44_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const d_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", d_r3.value, "% ");
  }
}
function DiscountsPage_For_44_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const d_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, d_r3.value, "1.0-2"), " ");
  }
}
function DiscountsPage_For_44_Case_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "discounts.statusActive"));
  }
}
function DiscountsPage_For_44_Case_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "discounts.statusScheduled"));
  }
}
function DiscountsPage_For_44_Case_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "discounts.statusExpired"));
  }
}
function DiscountsPage_For_44_Case_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "common.inactive"));
  }
}
function DiscountsPage_For_44_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function DiscountsPage_For_44_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const d_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(d_r3));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 32);
    \u0275\u0275element(2, "path", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "common.edit"), " ");
  }
}
function DiscountsPage_For_44_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function DiscountsPage_For_44_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const d_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeleteConfirm(d_r3));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 32);
    \u0275\u0275element(2, "path", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "common.delete"), " ");
  }
}
function DiscountsPage_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 14)(1, "td", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 20);
    \u0275\u0275conditionalCreate(4, DiscountsPage_For_44_Conditional_4_Template, 1, 1)(5, DiscountsPage_For_44_Conditional_5_Template, 2, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 20)(7, "span", 21);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 22);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 23);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 23);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 24);
    \u0275\u0275conditionalCreate(17, DiscountsPage_For_44_Case_17_Template, 3, 3, "span", 25)(18, DiscountsPage_For_44_Case_18_Template, 3, 3, "span", 26)(19, DiscountsPage_For_44_Case_19_Template, 3, 3, "span", 27)(20, DiscountsPage_For_44_Case_20_Template, 3, 3, "span", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 24)(22, "cis-row-actions");
    \u0275\u0275conditionalCreate(23, DiscountsPage_For_44_Conditional_23_Template, 5, 4, "button", 29);
    \u0275\u0275conditionalCreate(24, DiscountsPage_For_44_Conditional_24_Template, 5, 4, "button", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const d_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r3.type === "PERCENT" ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r3.products.length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", d_r3.products[0] == null ? null : d_r3.products[0].name, "", d_r3.products.length > 1 ? "\u2026" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", d_r3.startDate || "\u2026", " \u2192 ", d_r3.endDate || "\u2026", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r3.branchCode || \u0275\u0275pipeBind1(15, 11, "discounts.allBranches"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.statusOf(d_r3)) === "active" ? 17 : tmp_16_0 === "scheduled" ? 18 : tmp_16_0 === "expired" ? 19 : tmp_16_0 === "inactive" ? 20 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.perm.canEdit("DISCOUNTS") ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.perm.canDelete("DISCOUNTS") ? 24 : -1);
  }
}
function DiscountsPage_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 14)(1, "td", 36);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "common.noData"));
  }
}
function DiscountsPage_Conditional_46_For_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r7 = ctx.$implicit;
    \u0275\u0275property("value", b_r7.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", b_r7.name, " (", b_r7.code, ")");
  }
}
function DiscountsPage_Conditional_46_Conditional_53_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 65);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_46_Conditional_53_For_2_Template_button_click_2_listener() {
      const p_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeProduct(p_r9));
    });
    \u0275\u0275text(3, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r9.name, " ");
  }
}
function DiscountsPage_Conditional_46_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275repeaterCreate(1, DiscountsPage_Conditional_46_Conditional_53_For_2_Template, 4, 1, "span", 64, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.selectedProducts());
  }
}
function DiscountsPage_Conditional_46_Conditional_56_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 67);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_46_Conditional_56_For_2_Template_button_click_0_listener() {
      const p_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addProduct(p_r11));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 68);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r11.sku);
  }
}
function DiscountsPage_Conditional_46_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275repeaterCreate(1, DiscountsPage_Conditional_46_Conditional_56_For_2_Template, 5, 2, "button", 66, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pickerResults());
  }
}
function DiscountsPage_Conditional_46_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.error()));
  }
}
function DiscountsPage_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 37);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_46_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDialog());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 38)(3, "div", 39);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_46_Template_div_click_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(4, "div", 40)(5, "div", 6);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 41);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_46_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDialog());
    });
    \u0275\u0275text(11, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "form", 42);
    \u0275\u0275listener("ngSubmit", function DiscountsPage_Conditional_46_Template_form_ngSubmit_12_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(13, "label", 43);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275element(16, "input", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 45)(18, "label", 43);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementStart(21, "select", 46)(22, "option", 47);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "option", 48);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "label", 43);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "translate");
    \u0275\u0275element(31, "input", 49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 45)(33, "label", 43);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275element(36, "input", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "label", 43);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "translate");
    \u0275\u0275element(40, "input", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "label", 43);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "translate");
    \u0275\u0275elementStart(44, "select", 52)(45, "option", 53);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(48, DiscountsPage_Conditional_46_For_49_Template, 2, 3, "option", 54, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 43);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "translate");
    \u0275\u0275conditionalCreate(53, DiscountsPage_Conditional_46_Conditional_53_Template, 3, 0, "div", 55);
    \u0275\u0275elementStart(54, "input", 56);
    \u0275\u0275pipe(55, "translate");
    \u0275\u0275listener("input", function DiscountsPage_Conditional_46_Template_input_input_54_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.productQuery.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(56, DiscountsPage_Conditional_46_Conditional_56_Template, 3, 0, "div", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "label", 58);
    \u0275\u0275element(58, "input", 59);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(61, DiscountsPage_Conditional_46_Conditional_61_Template, 3, 3, "div", 60);
    \u0275\u0275elementStart(62, "div", 61)(63, "button", 62);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_46_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDialog());
    });
    \u0275\u0275text(64);
    \u0275\u0275pipe(65, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "button", 63);
    \u0275\u0275text(67);
    \u0275\u0275pipe(68, "translate");
    \u0275\u0275pipe(69, "translate");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r1.editingId() ? \u0275\u0275pipeBind1(7, 23, "common.edit") : \u0275\u0275pipeBind1(8, 25, "common.add"), " ", \u0275\u0275pipeBind1(9, 27, "discounts.discount"));
    \u0275\u0275advance(6);
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 29, "common.name"), " * ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 31, "discounts.type"), " * ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 33, "discounts.typePercent"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 35, "discounts.typeFixed"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 37, "discounts.value"), " * ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 39, "discounts.startDate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(39, 41, "discounts.endDate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 43, "common.branch"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 45, "discounts.allBranches"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.branches());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 47, "discounts.products"), " * ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.selectedProducts().length ? 53 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind1(55, 49, "discounts.searchProducts")))("value", ctx_r1.productQuery());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.pickerResults().length ? 56 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(60, 51, "common.active"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.error() ? 61 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(65, 53, "common.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.form.invalid || ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loading() ? \u0275\u0275pipeBind1(68, 55, "common.saving") : \u0275\u0275pipeBind1(69, 57, "common.save"), " ");
  }
}
function DiscountsPage_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 37);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_47_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelDeleteConfirm());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 38)(3, "div", 69);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_47_Template_div_click_3_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(4, "div", 6);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 70);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 71)(12, "button", 62);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_47_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelDeleteConfirm());
    });
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 72);
    \u0275\u0275listener("click", function DiscountsPage_Conditional_47_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(6, 5, "common.delete"), " ", \u0275\u0275pipeBind1(7, 7, "discounts.discount"), "?");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, "common.deleteConfirm"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 11, "common.cancel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 13, "common.delete"), " ");
  }
}
var DiscountsPage = class _DiscountsPage {
  perm = inject(PermissionService);
  fb = inject(FormBuilder);
  gql = inject(GraphqlService);
  branchCtx = inject(BranchContext);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  discounts = signal([], ...ngDevMode ? [{ debugName: "discounts" }] : []);
  branches = signal([], ...ngDevMode ? [{ debugName: "branches" }] : []);
  allProducts = signal([], ...ngDevMode ? [{ debugName: "allProducts" }] : []);
  pageSize = signal(10, ...ngDevMode ? [{ debugName: "pageSize" }] : []);
  pageIndex = signal(0, ...ngDevMode ? [{ debugName: "pageIndex" }] : []);
  /** In branch mode show only discounts that apply there: global ones plus branch-specific ones. */
  visibleDiscounts = computed(() => {
    const branch = this.branchCtx.effective();
    if (!branch)
      return this.discounts();
    return this.discounts().filter((d) => !d.branchCode || String(d.branchCode).toUpperCase() === branch.toUpperCase());
  }, ...ngDevMode ? [{ debugName: "visibleDiscounts" }] : []);
  displayed = computed(() => {
    const size = this.pageSize();
    const start = this.pageIndex() * size;
    return this.visibleDiscounts().slice(start, start + size);
  }, ...ngDevMode ? [{ debugName: "displayed" }] : []);
  dialogOpen = signal(false, ...ngDevMode ? [{ debugName: "dialogOpen" }] : []);
  editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : []);
  saveWarning = signal([], ...ngDevMode ? [{ debugName: "saveWarning" }] : []);
  confirmDeleteOpen = signal(false, ...ngDevMode ? [{ debugName: "confirmDeleteOpen" }] : []);
  pendingDeleteId = signal(null, ...ngDevMode ? [{ debugName: "pendingDeleteId" }] : []);
  // Product picker state: free-text search over the catalog + selected ids.
  productQuery = signal("", ...ngDevMode ? [{ debugName: "productQuery" }] : []);
  selectedProducts = signal([], ...ngDevMode ? [{ debugName: "selectedProducts" }] : []);
  pickerResults = computed(() => {
    const q = this.productQuery().trim().toLowerCase();
    const chosen = new Set(this.selectedProducts().map((p) => String(p.id)));
    const pool = this.allProducts().filter((p) => !chosen.has(String(p.id)));
    if (!q)
      return pool.slice(0, 8);
    return pool.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)).slice(0, 8);
  }, ...ngDevMode ? [{ debugName: "pickerResults" }] : []);
  form = this.fb.group({
    name: ["", [Validators.required]],
    type: ["PERCENT", [Validators.required]],
    value: [null, [Validators.required, Validators.min(1e-4)]],
    startDate: [""],
    endDate: [""],
    branchCode: [""],
    active: [true]
  });
  constructor() {
    this.perm.load();
    this.load();
    this.loadBranches();
    this.loadProducts();
  }
  static FIELDS = "id name type value startDate endDate active branchCode products { id sku name sellingPrice }";
  load() {
    this.loading.set(true);
    this.error.set(null);
    this.gql.request(`query Discounts { discounts { ${_DiscountsPage.FIELDS} } }`, {}).subscribe({
      next: (res) => {
        this.discounts.set(res.discounts ?? []);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to load discounts");
        this.loading.set(false);
      }
    });
  }
  loadBranches() {
    this.gql.request("query BranchOptions { branchOptions { id code name } }", {}).subscribe({
      next: (res) => this.branches.set(res.branchOptions ?? []),
      error: () => {
      }
    });
  }
  loadProducts() {
    this.gql.request(`query ProductsForDiscounts($filter: ProductFilter) {
      products(filter: $filter) { id sku name sellingPrice }
    }`, { filter: null }).subscribe({
      next: (res) => this.allProducts.set(res.products ?? []),
      error: () => {
      }
    });
  }
  today() {
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
  statusOf(d) {
    if (!d.active)
      return "inactive";
    const today = this.today();
    if (d.startDate && d.startDate > today)
      return "scheduled";
    if (d.endDate && d.endDate < today)
      return "expired";
    return "active";
  }
  openCreate() {
    this.error.set(null);
    this.saveWarning.set([]);
    this.editingId.set(null);
    this.selectedProducts.set([]);
    this.productQuery.set("");
    this.form.reset({ name: "", type: "PERCENT", value: null, startDate: "", endDate: "", branchCode: "", active: true });
    this.dialogOpen.set(true);
  }
  openEdit(d) {
    this.error.set(null);
    this.saveWarning.set([]);
    this.editingId.set(String(d.id));
    this.selectedProducts.set(d.products.map((p) => __spreadProps(__spreadValues({}, p), { id: String(p.id) })));
    this.productQuery.set("");
    this.form.reset({
      name: d.name,
      type: d.type,
      value: d.value,
      startDate: d.startDate ?? "",
      endDate: d.endDate ?? "",
      branchCode: d.branchCode ?? "",
      active: d.active
    });
    this.dialogOpen.set(true);
  }
  closeDialog() {
    this.dialogOpen.set(false);
    this.editingId.set(null);
  }
  addProduct(p) {
    this.selectedProducts.update((list) => [...list, p]);
    this.productQuery.set("");
  }
  removeProduct(p) {
    this.selectedProducts.update((list) => list.filter((x) => String(x.id) !== String(p.id)));
  }
  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid)
      return;
    if (!this.selectedProducts().length) {
      this.error.set("discounts.errorNoProducts");
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    const raw = this.form.getRawValue();
    const input = {
      id: this.editingId(),
      name: raw.name,
      type: raw.type,
      value: raw.value,
      startDate: raw.startDate || null,
      endDate: raw.endDate || null,
      active: raw.active,
      branchCode: raw.branchCode || null,
      productIds: this.selectedProducts().map((p) => p.id)
    };
    const mutation = `mutation SaveDiscount($input: SaveDiscountInput!) {
      saveDiscount(input: $input) { discount { id } belowCostProducts }
    }`;
    this.gql.request(mutation, { input }).subscribe({
      next: (res) => {
        this.saveWarning.set(res.saveDiscount?.belowCostProducts ?? []);
        this.closeDialog();
        this.load();
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to save discount");
        this.loading.set(false);
      }
    });
  }
  openDeleteConfirm(d) {
    this.pendingDeleteId.set(String(d.id));
    this.confirmDeleteOpen.set(true);
  }
  cancelDeleteConfirm() {
    this.confirmDeleteOpen.set(false);
    this.pendingDeleteId.set(null);
  }
  confirmDelete() {
    const id = this.pendingDeleteId();
    if (!id)
      return;
    this.confirmDeleteOpen.set(false);
    this.pendingDeleteId.set(null);
    this.loading.set(true);
    this.gql.request("mutation DeleteDiscount($id: ID!) { deleteDiscount(id: $id) }", { id }).subscribe({
      next: () => this.load(),
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to delete discount");
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function DiscountsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DiscountsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DiscountsPage, selectors: [["cis-discounts-page"]], decls: 48, vars: 40, consts: [[1, "flex", "items-center", "justify-between"], [1, "text-xl", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "rounded-xl", "bg-pink-500", "px-3", "py-2", "text-xs", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "disabled"], [1, "mt-3", "rounded-xl", "border", "border-amber-200", "bg-amber-50", "px-4", "py-3", "text-sm", "text-amber-800", "dark:border-amber-700", "dark:bg-amber-900/30", "dark:text-amber-300"], [1, "mt-4", "grid", "grid-cols-1", "gap-4"], [1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-4", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "text-base", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-3", "py-2", "text-xs", "font-semibold", "text-slate-800", "dark:text-slate-200", "hover:bg-slate-200", "dark:hover:bg-slate-600", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "click", "disabled"], [1, "mt-3", "text-sm", "text-[#B81104]", "dark:text-red-400"], [1, "mt-3", "block", 3, "pageSizeChange", "pageIndexChange", "total", "pageSize", "pageIndex"], [1, "mt-3", "overflow-auto", "rounded-xl", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "w-full", "border-collapse", "text-sm"], [1, "bg-slate-50", "dark:bg-slate-700"], [1, "px-3", "py-2", "text-left", "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "border-t", "border-slate-100", "dark:border-slate-700"], [1, "cis-modal-overlay", "fixed", "inset-0", "z-50"], [1, "rounded-xl", "bg-pink-500", "px-3", "py-2", "text-xs", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "click", "disabled"], [1, "font-semibold"], [1, "mt-1", "text-xs"], [1, "px-3", "py-2", "font-semibold", "text-slate-900", "dark:text-slate-300"], [1, "px-3", "py-2", "text-slate-900", "dark:text-slate-300"], [1, "inline-flex", "items-center", "rounded-md", "bg-slate-100", "dark:bg-slate-700", "px-2", "py-0.5", "text-xs", "font-semibold"], [1, "ml-1", "text-xs", "text-slate-500", "dark:text-slate-400"], [1, "px-3", "py-2", "text-xs", "text-slate-600", "dark:text-slate-400"], [1, "px-3", "py-2"], [1, "rounded-md", "bg-emerald-100", "dark:bg-emerald-900/40", "px-2", "py-0.5", "text-xs", "font-bold", "text-emerald-700", "dark:text-emerald-300"], [1, "rounded-md", "bg-sky-100", "dark:bg-sky-900/40", "px-2", "py-0.5", "text-xs", "font-bold", "text-sky-700", "dark:text-sky-300"], [1, "rounded-md", "bg-slate-200", "dark:bg-slate-600", "px-2", "py-0.5", "text-xs", "font-bold", "text-slate-600", "dark:text-slate-300"], [1, "rounded-md", "bg-red-100", "dark:bg-red-900/40", "px-2", "py-0.5", "text-xs", "font-bold", "text-red-700", "dark:text-red-300"], [1, "cis-row-action", 3, "disabled"], [1, "cis-row-action", "cis-row-action-danger", 3, "disabled"], [1, "cis-row-action", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "h-3.5", "w-3.5", "shrink-0"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"], [1, "cis-row-action", "cis-row-action-danger", 3, "click", "disabled"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"], ["colspan", "7", 1, "px-3", "py-6", "text-center", "text-sm", "text-slate-600", "dark:text-slate-400"], [1, "absolute", "inset-0", "bg-slate-900/40", 3, "click"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center", "p-4"], [1, "max-h-[90vh]", "w-full", "max-w-lg", "overflow-y-auto", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700", 3, "click"], [1, "flex", "items-start", "justify-between", "gap-4"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click"], [1, "mt-4", "grid", "gap-3", 3, "ngSubmit", "formGroup"], [1, "grid", "gap-1", "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-300"], ["type", "text", "formControlName", "name", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100"], [1, "grid", "grid-cols-2", "gap-3"], ["formControlName", "type", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100"], ["value", "PERCENT"], ["value", "FIXED"], ["type", "number", "step", "0.01", "min", "0", "formControlName", "value", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100"], ["type", "date", "formControlName", "startDate", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100"], ["type", "date", "formControlName", "endDate", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100"], ["formControlName", "branchCode", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100"], ["value", ""], [3, "value"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "text", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", 3, "input", "value", "placeholder"], [1, "max-h-40", "overflow-y-auto", "rounded-xl", "border", "border-slate-200", "dark:border-slate-600"], [1, "inline-flex", "items-center", "gap-2", "text-sm", "font-semibold", "text-slate-700", "dark:text-slate-200"], ["type", "checkbox", "formControlName", "active", 1, "h-4", "w-4", "accent-primary-600"], [1, "text-sm", "text-[#B81104]", "dark:text-red-400"], [1, "mt-1", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", "hover:bg-slate-200", "dark:hover:bg-slate-600", 3, "click"], ["type", "submit", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "disabled"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-primary-50", "dark:bg-primary-900/40", "px-2", "py-1", "text-xs", "font-semibold", "text-primary-800", "dark:text-primary-200"], ["type", "button", 1, "text-red-500", "hover:text-red-700", 3, "click"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "px-3", "py-2", "text-left", "text-sm", "text-slate-800", "dark:text-slate-200", "hover:bg-slate-50", "dark:hover:bg-slate-700"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "px-3", "py-2", "text-left", "text-sm", "text-slate-800", "dark:text-slate-200", "hover:bg-slate-50", "dark:hover:bg-slate-700", 3, "click"], [1, "text-xs", "text-slate-400"], [1, "w-full", "max-w-sm", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700", 3, "click"], [1, "mt-2", "text-sm", "text-slate-600", "dark:text-slate-400"], [1, "mt-5", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-[#B81104]", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-[#7f0c03]", 3, "click"]], template: function DiscountsPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      \u0275\u0275text(2);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(4, DiscountsPage_Conditional_4_Template, 4, 7, "button", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, DiscountsPage_Conditional_5_Template, 6, 4, "div", 3);
      \u0275\u0275elementStart(6, "div", 4)(7, "section", 5)(8, "div", 0)(9, "h3", 6);
      \u0275\u0275text(10);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 7);
      \u0275\u0275listener("click", function DiscountsPage_Template_button_click_12_listener() {
        return ctx.load();
      });
      \u0275\u0275text(13);
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(15, DiscountsPage_Conditional_15_Template, 3, 3, "div", 8);
      \u0275\u0275elementStart(16, "cis-pager", 9);
      \u0275\u0275twoWayListener("pageSizeChange", function DiscountsPage_Template_cis_pager_pageSizeChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageSize, $event) || (ctx.pageSize = $event);
        return $event;
      })("pageIndexChange", function DiscountsPage_Template_cis_pager_pageIndexChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageIndex, $event) || (ctx.pageIndex = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 10)(18, "table", 11)(19, "thead", 12)(20, "tr")(21, "th", 13);
      \u0275\u0275text(22);
      \u0275\u0275pipe(23, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th", 13);
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "th", 13);
      \u0275\u0275text(28);
      \u0275\u0275pipe(29, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "th", 13);
      \u0275\u0275text(31);
      \u0275\u0275pipe(32, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "th", 13);
      \u0275\u0275text(34);
      \u0275\u0275pipe(35, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "th", 13);
      \u0275\u0275text(37);
      \u0275\u0275pipe(38, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "th", 13);
      \u0275\u0275text(40);
      \u0275\u0275pipe(41, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(42, "tbody");
      \u0275\u0275repeaterCreate(43, DiscountsPage_For_44_Template, 25, 13, "tr", 14, _forTrack0);
      \u0275\u0275conditionalCreate(45, DiscountsPage_Conditional_45_Template, 4, 3, "tr", 14);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275conditionalCreate(46, DiscountsPage_Conditional_46_Template, 70, 59, "div", 15);
      \u0275\u0275conditionalCreate(47, DiscountsPage_Conditional_47_Template, 18, 15, "div", 15);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 20, "nav.discounts"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.perm.canCreate("DISCOUNTS") ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.saveWarning().length ? 5 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 22, "common.list"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 24, "common.refresh"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.error() && !ctx.dialogOpen() ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("total", ctx.visibleDiscounts().length);
      \u0275\u0275twoWayProperty("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 26, "common.name"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 28, "discounts.value"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 30, "discounts.products"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 32, "discounts.validity"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 34, "common.branch"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 36, "common.status"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 38, "common.actions"));
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.displayed());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.visibleDiscounts().length ? 45 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.dialogOpen() ? 46 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.confirmDeleteOpen() ? 47 : -1);
    }
  }, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, RowActionsMenuComponent, PagerComponent, DecimalPipe, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DiscountsPage, [{
    type: Component,
    args: [{ selector: "cis-discounts-page", standalone: true, imports: [CommonModule, ReactiveFormsModule, TranslatePipe, RowActionsMenuComponent, PagerComponent], template: `<div class="flex items-center justify-between">\r
  <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">{{ 'nav.discounts' | translate }}</h2>\r
  @if (perm.canCreate('DISCOUNTS')) {\r
    <button\r
      class="rounded-xl bg-pink-500 px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"\r
      (click)="openCreate()"\r
      [disabled]="loading()"\r
      >\r
      {{ 'common.add' | translate }} {{ 'discounts.discount' | translate }}\r
    </button>\r
  }\r
</div>\r
\r
@if (saveWarning().length) {\r
  <div class="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-300">\r
    <div class="font-semibold">{{ 'discounts.belowCostTitle' | translate }}</div>\r
    <div class="mt-1 text-xs">{{ saveWarning().join(', ') }}</div>\r
  </div>\r
}\r
\r
<div class="mt-4 grid grid-cols-1 gap-4">\r
  <section class="rounded-2xl bg-white dark:bg-slate-800 p-4 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">\r
    <div class="flex items-center justify-between">\r
      <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ 'common.list' | translate }}</h3>\r
      <button\r
        class="rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-70"\r
        (click)="load()"\r
        [disabled]="loading()"\r
        >\r
        {{ 'common.refresh' | translate }}\r
      </button>\r
    </div>\r
\r
    @if (error() && !dialogOpen()) {\r
      <div class="mt-3 text-sm text-[#B81104] dark:text-red-400">{{ error()! | translate }}</div>\r
    }\r
\r
    <cis-pager class="mt-3 block" [total]="visibleDiscounts().length" [(pageSize)]="pageSize" [(pageIndex)]="pageIndex" />\r
\r
    <div class="mt-3 overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">\r
      <table class="w-full border-collapse text-sm">\r
        <thead class="bg-slate-50 dark:bg-slate-700">\r
          <tr>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'common.name' | translate }}</th>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'discounts.value' | translate }}</th>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'discounts.products' | translate }}</th>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'discounts.validity' | translate }}</th>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'common.branch' | translate }}</th>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'common.status' | translate }}</th>\r
            <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'common.actions' | translate }}</th>\r
          </tr>\r
        </thead>\r
        <tbody>\r
          @for (d of displayed(); track d.id) {\r
            <tr class="border-t border-slate-100 dark:border-slate-700">\r
              <td class="px-3 py-2 font-semibold text-slate-900 dark:text-slate-300">{{ d.name }}</td>\r
              <td class="px-3 py-2 text-slate-900 dark:text-slate-300">\r
                @if (d.type === 'PERCENT') {\r
                  {{ d.value }}%\r
                } @else {\r
                  {{ d.value | number: '1.0-2' }}\r
                }\r
              </td>\r
              <td class="px-3 py-2 text-slate-900 dark:text-slate-300">\r
                <span class="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-700 px-2 py-0.5 text-xs font-semibold">{{ d.products.length }}</span>\r
                <span class="ml-1 text-xs text-slate-500 dark:text-slate-400">{{ d.products[0]?.name }}{{ d.products.length > 1 ? '\u2026' : '' }}</span>\r
              </td>\r
              <td class="px-3 py-2 text-xs text-slate-600 dark:text-slate-400">\r
                {{ d.startDate || '\u2026' }} \u2192 {{ d.endDate || '\u2026' }}\r
              </td>\r
              <td class="px-3 py-2 text-xs text-slate-600 dark:text-slate-400">{{ d.branchCode || ('discounts.allBranches' | translate) }}</td>\r
              <td class="px-3 py-2">\r
                @switch (statusOf(d)) {\r
                  @case ('active') {\r
                    <span class="rounded-md bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">{{ 'discounts.statusActive' | translate }}</span>\r
                  }\r
                  @case ('scheduled') {\r
                    <span class="rounded-md bg-sky-100 dark:bg-sky-900/40 px-2 py-0.5 text-xs font-bold text-sky-700 dark:text-sky-300">{{ 'discounts.statusScheduled' | translate }}</span>\r
                  }\r
                  @case ('expired') {\r
                    <span class="rounded-md bg-slate-200 dark:bg-slate-600 px-2 py-0.5 text-xs font-bold text-slate-600 dark:text-slate-300">{{ 'discounts.statusExpired' | translate }}</span>\r
                  }\r
                  @case ('inactive') {\r
                    <span class="rounded-md bg-red-100 dark:bg-red-900/40 px-2 py-0.5 text-xs font-bold text-red-700 dark:text-red-300">{{ 'common.inactive' | translate }}</span>\r
                  }\r
                }\r
              </td>\r
              <td class="px-3 py-2">\r
                <cis-row-actions>\r
                  @if (perm.canEdit('DISCOUNTS')) {\r
                    <button class="cis-row-action" (click)="openEdit(d)" [disabled]="loading()">\r
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>\r
                      {{ 'common.edit' | translate }}\r
                    </button>\r
                  }\r
                  @if (perm.canDelete('DISCOUNTS')) {\r
                    <button class="cis-row-action cis-row-action-danger" (click)="openDeleteConfirm(d)" [disabled]="loading()">\r
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>\r
                      {{ 'common.delete' | translate }}\r
                    </button>\r
                  }\r
                </cis-row-actions>\r
              </td>\r
            </tr>\r
          }\r
          @if (!visibleDiscounts().length) {\r
            <tr class="border-t border-slate-100 dark:border-slate-700">\r
              <td class="px-3 py-6 text-center text-sm text-slate-600 dark:text-slate-400" colspan="7">{{ 'common.noData' | translate }}</td>\r
            </tr>\r
          }\r
        </tbody>\r
      </table>\r
    </div>\r
  </section>\r
</div>\r
\r
@if (dialogOpen()) {\r
  <div class="cis-modal-overlay fixed inset-0 z-50">\r
    <div class="absolute inset-0 bg-slate-900/40" (click)="closeDialog()"></div>\r
    <div class="absolute inset-0 flex items-center justify-center p-4">\r
      <div class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">\r
        <div class="flex items-start justify-between gap-4">\r
          <div class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ editingId() ? ('common.edit' | translate) : ('common.add' | translate) }} {{ 'discounts.discount' | translate }}</div>\r
          <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="closeDialog()">\u2715</button>\r
        </div>\r
        <form class="mt-4 grid gap-3" [formGroup]="form" (ngSubmit)="save()">\r
          <label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
            {{ 'common.name' | translate }} *\r
            <input type="text" formControlName="name" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" />\r
          </label>\r
\r
          <div class="grid grid-cols-2 gap-3">\r
            <label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
              {{ 'discounts.type' | translate }} *\r
              <select formControlName="type" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100">\r
                <option value="PERCENT">{{ 'discounts.typePercent' | translate }}</option>\r
                <option value="FIXED">{{ 'discounts.typeFixed' | translate }}</option>\r
              </select>\r
            </label>\r
            <label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
              {{ 'discounts.value' | translate }} *\r
              <input type="number" step="0.01" min="0" formControlName="value" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" />\r
            </label>\r
          </div>\r
\r
          <div class="grid grid-cols-2 gap-3">\r
            <label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
              {{ 'discounts.startDate' | translate }}\r
              <input type="date" formControlName="startDate" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" />\r
            </label>\r
            <label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
              {{ 'discounts.endDate' | translate }}\r
              <input type="date" formControlName="endDate" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" />\r
            </label>\r
          </div>\r
\r
          <label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
            {{ 'common.branch' | translate }}\r
            <select formControlName="branchCode" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100">\r
              <option value="">{{ 'discounts.allBranches' | translate }}</option>\r
              @for (b of branches(); track b.code) {\r
                <option [value]="b.code">{{ b.name }} ({{ b.code }})</option>\r
              }\r
            </select>\r
          </label>\r
\r
          <div class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">\r
            {{ 'discounts.products' | translate }} *\r
            @if (selectedProducts().length) {\r
              <div class="flex flex-wrap gap-1.5">\r
                @for (p of selectedProducts(); track p.id) {\r
                  <span class="inline-flex items-center gap-1 rounded-lg bg-primary-50 dark:bg-primary-900/40 px-2 py-1 text-xs font-semibold text-primary-800 dark:text-primary-200">\r
                    {{ p.name }}\r
                    <button type="button" class="text-red-500 hover:text-red-700" (click)="removeProduct(p)">\u2715</button>\r
                  </span>\r
                }\r
              </div>\r
            }\r
            <input\r
              type="text"\r
              [value]="productQuery()"\r
              (input)="productQuery.set($any($event.target).value)"\r
              placeholder="{{ 'discounts.searchProducts' | translate }}"\r
              class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" />\r
            @if (pickerResults().length) {\r
              <div class="max-h-40 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-600">\r
                @for (p of pickerResults(); track p.id) {\r
                  <button type="button" class="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700" (click)="addProduct(p)">\r
                    <span>{{ p.name }}</span>\r
                    <span class="text-xs text-slate-400">{{ p.sku }}</span>\r
                  </button>\r
                }\r
              </div>\r
            }\r
          </div>\r
\r
          <label class="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">\r
            <input type="checkbox" formControlName="active" class="h-4 w-4 accent-primary-600" />\r
            {{ 'common.active' | translate }}\r
          </label>\r
\r
          @if (error()) {\r
            <div class="text-sm text-[#B81104] dark:text-red-400">{{ error()! | translate }}</div>\r
          }\r
\r
          <div class="mt-1 flex items-center justify-end gap-2">\r
            <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600" (click)="closeDialog()">\r
              {{ 'common.cancel' | translate }}\r
            </button>\r
            <button class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70" type="submit" [disabled]="form.invalid || loading()">\r
              {{ loading() ? ('common.saving' | translate) : ('common.save' | translate) }}\r
            </button>\r
          </div>\r
        </form>\r
      </div>\r
    </div>\r
  </div>\r
}\r
\r
@if (confirmDeleteOpen()) {\r
  <div class="cis-modal-overlay fixed inset-0 z-50">\r
    <div class="absolute inset-0 bg-slate-900/40" (click)="cancelDeleteConfirm()"></div>\r
    <div class="absolute inset-0 flex items-center justify-center p-4">\r
      <div class="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">\r
        <div class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ 'common.delete' | translate }} {{ 'discounts.discount' | translate }}?</div>\r
        <div class="mt-2 text-sm text-slate-600 dark:text-slate-400">{{ 'common.deleteConfirm' | translate }}</div>\r
        <div class="mt-5 flex items-center justify-end gap-2">\r
          <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600" (click)="cancelDeleteConfirm()">\r
            {{ 'common.cancel' | translate }}\r
          </button>\r
          <button type="button" class="rounded-xl bg-[#B81104] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7f0c03]" (click)="confirmDelete()">\r
            {{ 'common.delete' | translate }}\r
          </button>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
}\r
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DiscountsPage, { className: "DiscountsPage", filePath: "app/features/discounts/discounts.page.ts", lineNumber: 33 });
})();
export {
  DiscountsPage
};
//# sourceMappingURL=chunk-HJZ5L4FT.js.map
