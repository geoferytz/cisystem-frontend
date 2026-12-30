import {
  BarcodeScannerComponent,
  PwaService,
  ReceiptDialogComponent,
  ReturnDialogComponent
} from "./chunk-FP4XX47D.js";
import "./chunk-S5QBJLZ2.js";
import {
  CurrencyInputDirective
} from "./chunk-2ASZAHQT.js";
import {
  takeUntilDestroyed
} from "./chunk-V7QCAAYC.js";
import {
  ConfirmDialogComponent
} from "./chunk-FYMQAUSK.js";
import {
  ModalComponent
} from "./chunk-BBD5LARU.js";
import {
  MoneyPipe
} from "./chunk-PU3GLBLC.js";
import {
  RouterLink
} from "./chunk-HQY3GGCP.js";
import {
  RowActionsMenuComponent
} from "./chunk-BMVW5DEO.js";
import {
  PermissionService
} from "./chunk-XHETWVNB.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-M3DWOT55.js";
import {
  PagerComponent
} from "./chunk-MF6D255J.js";
import {
  TranslatePipe,
  TranslationService
} from "./chunk-R3N3EUHE.js";
import {
  BranchContext,
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  DestroyRef,
  GraphqlService,
  HostListener,
  ToastService,
  UpperCasePipe,
  ViewChild,
  computed,
  effect,
  finalize,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-YVWVIYO4.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-Y5RQAIA6.js";

// src/app/shared/utils/date.utils.ts
function toIsoDate(value) {
  const yyyy = value.getFullYear();
  const mm = String(value.getMonth() + 1).padStart(2, "0");
  const dd = String(value.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// src/app/features/counter/counter.page.ts
var _c0 = ["saleWorkspace"];
function CounterPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.actionError());
  }
}
function CounterPage_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function CounterPage_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openExpense());
    });
    \u0275\u0275elementStart(1, "span", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 11);
    \u0275\u0275element(3, "path", 66);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span")(5, "strong");
    \u0275\u0275text(6, "New Expenses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8, "Record an expense without leaving the counter.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 13);
    \u0275\u0275text(10, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.busy() || !ctx_r0.canExpense());
  }
}
function CounterPage_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 16)(1, "span", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 11);
    \u0275\u0275element(3, "path", 67);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span")(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8, "Tap here to open the expenses page.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 13);
    \u0275\u0275text(10, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.expenseSuccess());
  }
}
function CounterPage_Conditional_28_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 67);
  }
}
function CounterPage_Conditional_28_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "path", 69)(2, "path", 70)(3, "path", 71);
    \u0275\u0275elementContainerEnd();
  }
}
function CounterPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 68)(1, "span", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 11);
    \u0275\u0275conditionalCreate(3, CounterPage_Conditional_28_Conditional_3_Template, 1, 0, ":svg:path", 67);
    \u0275\u0275conditionalCreate(4, CounterPage_Conditional_28_Conditional_4_Template, 4, 0, ":svg:ng-container");
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "small");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 13);
    \u0275\u0275text(11, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("success-state", !!ctx_r0.success());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.success() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.success() ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.success() || "View Sales");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.success() ? "Tap here to open the sales page." : "See all sales, customers and debts.");
  }
}
function CounterPage_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function CounterPage_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.printLastSale());
    });
    \u0275\u0275elementStart(1, "span", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 11);
    \u0275\u0275element(3, "path", 73)(4, "path", 74)(5, "rect", 75);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "span")(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 13);
    \u0275\u0275text(13, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 2, "sales.printReceipt"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(((tmp_2_0 = ctx_r0.lastSale()) == null ? null : tmp_2_0.referenceNumber) || "#" + ((tmp_2_0 = ctx_r0.lastSale()) == null ? null : tmp_2_0.id));
  }
}
function CounterPage_Conditional_56_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r5 = ctx.$implicit;
    \u0275\u0275property("value", b_r5.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", b_r5.name, " (", b_r5.code, ")");
  }
}
function CounterPage_Conditional_56_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 88);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_For_33_Template_button_click_0_listener() {
      const name_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.category.set(name_r7);
      return \u0275\u0275resetView(ctx_r0.visibleLimit.set(36));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const name_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.category() === name_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(name_r7);
  }
}
function CounterPage_Conditional_56_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.catalogError());
  }
}
function CounterPage_Conditional_56_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90);
    \u0275\u0275text(1, "Loading your product catalog\u2026");
    \u0275\u0275elementEnd();
  }
}
function CounterPage_Conditional_56_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 115);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_36_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      \u0275\u0275nextContext();
      const cartPanel_r9 = \u0275\u0275reference(41);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.viewCart(cartPanel_r9));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("View cart (", ctx_r0.itemCount(), ") \xB7 ", \u0275\u0275pipeBind1(2, 2, ctx_r0.total()));
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 120);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx, " in cart");
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", product_r11.brand);
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 122);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "common.expiry"), ": ", product_r11.expiryDate, " ");
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 130);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r11.discountName);
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 123)(1, "span", 129);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_14_Conditional_6_Template, 2, 1, "span", 130);
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, product_r11.sellingPrice));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, product_r11.discountedPrice), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(product_r11.discountName ? 6 : -1);
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 123);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r11.sellingPrice === null ? "Price not set" : \u0275\u0275pipeBind1(2, 1, product_r11.sellingPrice));
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("text-[#B81104]", product_r11.daysToExpiry <= 7)("dark:text-red-400", product_r11.daysToExpiry <= 7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(2, 7, "common.expiresIn"), " ", product_r11.daysToExpiry, " ", \u0275\u0275pipeBind1(3, 9, "common.days"), " ");
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "common.suggested"), " ", \u0275\u0275pipeBind1(3, 4, product_r11.suggestedSellingPrice), " ");
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 131);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_37_For_2_Conditional_21_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const product_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.addProduct(product_r11, true);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !ctx_r0.canAddDiscounted(product_r11));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Add ", \u0275\u0275pipeBind1(2, 2, product_r11.suggestedSellingPrice));
  }
}
function CounterPage_Conditional_56_Conditional_37_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 117);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_37_For_2_Template_button_click_0_listener() {
      const product_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.addProduct(product_r11));
    });
    \u0275\u0275elementStart(1, "span", 118)(2, "span", 119);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_5_Template, 2, 1, "span", 120);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small", 121);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275text(11);
    \u0275\u0275conditionalCreate(12, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_12_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_13_Template, 3, 4, "span", 122);
    \u0275\u0275conditionalCreate(14, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_14_Template, 7, 7)(15, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_15_Template, 3, 3, "span", 123);
    \u0275\u0275conditionalCreate(16, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_16_Template, 4, 11, "small", 124);
    \u0275\u0275conditionalCreate(17, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_17_Template, 4, 6, "span", 125);
    \u0275\u0275elementStart(18, "span", 126)(19, "small");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, CounterPage_Conditional_56_Conditional_37_For_2_Conditional_21_Template, 3, 4, "button", 127);
    \u0275\u0275elementStart(22, "span", 128);
    \u0275\u0275text(23, "+");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const product_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("in-cart", ctx_r0.quantityByProduct().has(product_r11.id));
    \u0275\u0275property("disabled", !ctx_r0.canAdd(product_r11));
    \u0275\u0275attribute("aria-label", "Add " + product_r11.name + " to cart");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 18, product_r11.name.slice(0, 2)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_18_0 = ctx_r0.quantityByProduct().get(product_r11.id)) ? 5 : -1, tmp_18_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r11.category || "Uncategorized");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r11.sku);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r11.brand ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r11.expiryDate ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r11.discountedPrice !== null ? 14 : 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(product_r11.daysToExpiry !== null ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r11.suggestedSellingPrice !== null ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("out-of-stock", product_r11.availableQuantity === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r11.availableQuantity > 0 ? product_r11.availableQuantity + " available" : "Out of stock");
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r11.suggestedSellingPrice !== null ? 21 : -1);
  }
}
function CounterPage_Conditional_56_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275repeaterCreate(1, CounterPage_Conditional_56_Conditional_37_For_2_Template, 24, 20, "button", 116, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.visibleProducts());
  }
}
function CounterPage_Conditional_56_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93)(1, "h3");
    \u0275\u0275text(2, "No products found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Try another search or category.");
    \u0275\u0275elementEnd()();
  }
}
function CounterPage_Conditional_56_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 132);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_39_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.visibleLimit.set(ctx_r0.visibleLimit() + 36));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Show more products (", ctx_r0.filteredProducts().length - ctx_r0.visibleLimit(), " remaining)");
  }
}
function CounterPage_Conditional_56_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 133);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_49_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openFindSale());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", \u0275\u0275interpolate(\u0275\u0275pipeBind1(1, 4, "returns.action")))("disabled", ctx_r0.busy());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u21A9 ", \u0275\u0275pipeBind1(3, 6, "returns.tabReturn"));
  }
}
function CounterPage_Conditional_56_For_64_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", c_r15.phone);
  }
}
function CounterPage_Conditional_56_For_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 101);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, CounterPage_Conditional_56_For_64_Conditional_2_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r15 = ctx.$implicit;
    \u0275\u0275property("ngValue", c_r15.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r15.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r15.phone ? 2 : -1);
  }
}
function CounterPage_Conditional_56_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", ctx_r0.customerName(ctx_r0.headerForm.controls.customerId.value), " \xB7 ", \u0275\u0275pipeBind1(2, 3, "customers.debt"), ": ", \u0275\u0275pipeBind1(3, 5, ctx_r0.customerDebt()), " ");
  }
}
function CounterPage_Conditional_56_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 103);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 81);
    \u0275\u0275element(2, "rect", 134)(3, "path", 135);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "input", 136);
    \u0275\u0275listener("change", function CounterPage_Conditional_56_Conditional_67_Template_input_change_4_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setSaleDate($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 137);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_67_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.saleDateOpen.set(false));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(6, "svg", 138);
    \u0275\u0275element(7, "path", 139);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("max", ctx_r0.todayIso)("value", ctx_r0.saleDate() || ctx_r0.todayIso)("disabled", ctx_r0.busy());
  }
}
function CounterPage_Conditional_56_Conditional_68_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 144);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_68_Conditional_12_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext(3);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r0.setSaleDate(""));
    })("keydown.enter", function CounterPage_Conditional_56_Conditional_68_Conditional_12_Template_span_keydown_enter_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext(3);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r0.setSaleDate(""));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 138);
    \u0275\u0275element(2, "path", 139);
    \u0275\u0275elementEnd()();
  }
}
function CounterPage_Conditional_56_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 140);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_68_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.saleDateOpen.set(true));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 81);
    \u0275\u0275element(3, "rect", 134)(4, "path", 135);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span", 141);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 142);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, CounterPage_Conditional_56_Conditional_68_Conditional_12_Template, 3, 0, "span", 143);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("backdated", ctx_r0.saleDate());
    \u0275\u0275property("disabled", ctx_r0.busy())("title", \u0275\u0275pipeBind1(1, 7, "counter.changeDate"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 9, "counter.changeDate"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.saleDate() ? \u0275\u0275pipeBind2(10, 11, ctx_r0.saleDate(), "dd MMM yyyy") : \u0275\u0275pipeBind1(11, 14, "counter.today"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.saleDate() ? 12 : -1);
  }
}
function CounterPage_Conditional_56_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 145);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_69_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.newCustomerOpen.set(true));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 81);
    \u0275\u0275element(2, "circle", 146)(3, "path", 147);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span", 141);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "counter.newCustomer"));
  }
}
function CounterPage_Conditional_56_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275element(1, "input", 148);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275element(3, "input", 149);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementStart(5, "div", 150)(6, "button", 42);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_75_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.newCustomerOpen.set(false));
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 43);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Conditional_75_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.createCustomerInline());
    });
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r0.newCustomerForm);
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", \u0275\u0275interpolate1("", \u0275\u0275pipeBind1(2, 9, "customers.name"), " *"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind1(4, 11, "customers.phone")));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.newCustomerBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 13, "common.cancel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.newCustomerBusy() || ctx_r0.newCustomerForm.invalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.newCustomerBusy() ? "\u2026" : \u0275\u0275pipeBind1(11, 15, "customers.createInline"));
  }
}
function CounterPage_Conditional_56_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 151);
    \u0275\u0275element(2, "path", 152);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Your cart is ready");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Select a product to start this sale.");
    \u0275\u0275elementEnd()();
  }
}
function CounterPage_Conditional_56_For_79_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 154);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r22 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 2, "common.expiry"), ": ", line_r22.expiryDate);
  }
}
function CounterPage_Conditional_56_For_79_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 156);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r22 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, line_r22.originalPrice));
  }
}
function CounterPage_Conditional_56_For_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 109)(1, "div", 153)(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275conditionalCreate(7, CounterPage_Conditional_56_For_79_Conditional_7_Template, 3, 4, "span", 154);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 155);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_For_79_Template_button_click_8_listener() {
      const line_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeProduct(line_r22.productId));
    });
    \u0275\u0275text(9, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275conditionalCreate(11, CounterPage_Conditional_56_For_79_Conditional_11_Template, 3, 3, "span", 156);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 157)(15, "div", 158)(16, "button", 159);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_For_79_Template_button_click_16_listener() {
      const line_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setQuantity(line_r22.productId, line_r22.quantity - 1));
    });
    \u0275\u0275text(17, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 160);
    \u0275\u0275listener("change", function CounterPage_Conditional_56_For_79_Template_input_change_18_listener($event) {
      const line_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setQuantity(line_r22.productId, $event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 159);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_For_79_Template_button_click_19_listener() {
      const line_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setQuantity(line_r22.productId, line_r22.quantity + 1));
    });
    \u0275\u0275text(20, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "money");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r22 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(line_r22.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", line_r22.sku, " \xB7 ", line_r22.location);
    \u0275\u0275advance();
    \u0275\u0275conditional(line_r22.expiryDate ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275attribute("aria-label", "Remove " + line_r22.productName);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(line_r22.originalPrice ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(13, 16, line_r22.unitPrice), " each");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.busy() || line_r22.quantity <= 1);
    \u0275\u0275attribute("aria-label", "Decrease " + line_r22.productName + " quantity");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", line_r22.quantity)("readonly", ctx_r0.busy());
    \u0275\u0275attribute("aria-label", line_r22.productName + " quantity");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275attribute("aria-label", "Increase " + line_r22.productName + " quantity");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 18, line_r22.quantity * line_r22.unitPrice));
  }
}
function CounterPage_Conditional_56_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275text(1, "Some items no longer have enough stock. Adjust quantities or hold this cart.");
    \u0275\u0275elementEnd();
  }
}
function CounterPage_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 20, 0)(2, "div", 76)(3, "div", 77)(4, "div")(5, "h2");
    \u0275\u0275text(6, "Choose products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Prices come from your product settings.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 42);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeSale());
    });
    \u0275\u0275text(10, "Close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 78)(12, "label", 79)(13, "span", 80);
    \u0275\u0275text(14, "Search products");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(15, "svg", 81);
    \u0275\u0275element(16, "circle", 82)(17, "path", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(18, "input", 84);
    \u0275\u0275listener("input", function CounterPage_Conditional_56_Template_input_input_18_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setSearch($event.target.value));
    })("keydown.enter", function CounterPage_Conditional_56_Template_input_keydown_enter_18_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.onSearchEnter();
      return \u0275\u0275resetView($event.preventDefault());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "label", 85);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementStart(22, "select", 86);
    \u0275\u0275listener("change", function CounterPage_Conditional_56_Template_select_change_22_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.changeLocation());
    });
    \u0275\u0275repeaterCreate(23, CounterPage_Conditional_56_For_24_Template, 2, 3, "option", 49, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "button", 42);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.scannerOpen.set(true));
    });
    \u0275\u0275text(26, "Scan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 42);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadProducts());
    });
    \u0275\u0275text(28, "Refresh");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 87)(30, "button", 88);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.category.set("");
      return \u0275\u0275resetView(ctx_r0.visibleLimit.set(36));
    });
    \u0275\u0275text(31, "All products");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(32, CounterPage_Conditional_56_For_33_Template, 2, 3, "button", 89, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(34, CounterPage_Conditional_56_Conditional_34_Template, 2, 1, "div", 7);
    \u0275\u0275conditionalCreate(35, CounterPage_Conditional_56_Conditional_35_Template, 2, 0, "div", 90);
    \u0275\u0275conditionalCreate(36, CounterPage_Conditional_56_Conditional_36_Template, 3, 4, "button", 91);
    \u0275\u0275conditionalCreate(37, CounterPage_Conditional_56_Conditional_37_Template, 3, 0, "div", 92);
    \u0275\u0275conditionalCreate(38, CounterPage_Conditional_56_Conditional_38_Template, 5, 0, "div", 93);
    \u0275\u0275conditionalCreate(39, CounterPage_Conditional_56_Conditional_39_Template, 2, 1, "button", 94);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "aside", 95, 1)(42, "div", 77)(43, "div")(44, "h2");
    \u0275\u0275text(45, "Sales cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "p");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 96);
    \u0275\u0275conditionalCreate(49, CounterPage_Conditional_56_Conditional_49_Template, 4, 8, "button", 97);
    \u0275\u0275elementStart(50, "span", 98);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(52, "form", 99)(53, "label");
    \u0275\u0275text(54);
    \u0275\u0275pipe(55, "translate");
    \u0275\u0275elementStart(56, "small");
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "select", 100)(60, "option", 101);
    \u0275\u0275text(61);
    \u0275\u0275pipe(62, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(63, CounterPage_Conditional_56_For_64_Template, 3, 3, "option", 101, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(65, CounterPage_Conditional_56_Conditional_65_Template, 4, 7, "div", 38);
    \u0275\u0275elementStart(66, "div", 102);
    \u0275\u0275conditionalCreate(67, CounterPage_Conditional_56_Conditional_67_Template, 8, 3, "div", 103)(68, CounterPage_Conditional_56_Conditional_68_Template, 13, 16, "button", 104);
    \u0275\u0275conditionalCreate(69, CounterPage_Conditional_56_Conditional_69_Template, 7, 4, "button", 105);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "label");
    \u0275\u0275text(71, "Reference ");
    \u0275\u0275elementStart(72, "small");
    \u0275\u0275text(73, "(optional \u2014 auto)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(74, "input", 106);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(75, CounterPage_Conditional_56_Conditional_75_Template, 12, 17, "div", 107);
    \u0275\u0275conditionalCreate(76, CounterPage_Conditional_56_Conditional_76_Template, 7, 0, "div", 93);
    \u0275\u0275elementStart(77, "div", 108);
    \u0275\u0275repeaterCreate(78, CounterPage_Conditional_56_For_79_Template, 24, 20, "article", 109, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "div", 110);
    \u0275\u0275conditionalCreate(81, CounterPage_Conditional_56_Conditional_81_Template, 2, 0, "div", 54);
    \u0275\u0275elementStart(82, "div", 111)(83, "span");
    \u0275\u0275text(84, "Total to charge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "strong", 27);
    \u0275\u0275text(86);
    \u0275\u0275pipe(87, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "p", 40);
    \u0275\u0275text(89, "Stock is checked again at checkout. Held carts do not reserve stock.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "button", 112);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_90_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveCart(true));
    });
    \u0275\u0275text(91);
    \u0275\u0275pipe(92, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "button", 113);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_93_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveCart());
    });
    \u0275\u0275text(94, "Hold sale for later");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "button", 114);
    \u0275\u0275listener("click", function CounterPage_Conditional_56_Template_button_click_95_listener() {
      \u0275\u0275restoreView(_r4);
      const saleWorkspace_r23 = \u0275\u0275reference(1);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.viewProducts(saleWorkspace_r23));
    });
    \u0275\u0275text(96, "Back to products");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance(9);
    \u0275\u0275property("value", ctx_r0.search());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 35, "common.branch"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formControl", ctx_r0.location)("disabled", ctx_r0.lines().length > 0 || ctx_r0.busy() || ctx_r0.branchCtx.locked());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.branchCtx.options());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.catalogLoading() || ctx_r0.busy());
    \u0275\u0275advance(3);
    \u0275\u0275classProp("selected", !ctx_r0.category());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.productCategories());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.catalogError() ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.catalogLoading() ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.lines().length ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.catalogLoading() ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.catalogLoading() && !ctx_r0.catalogError() && !ctx_r0.filteredProducts().length ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.filteredProducts().length > ctx_r0.visibleLimit() ? 39 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.cartVersion() === null ? "New transaction" : "Resumed held sale");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.canReturn() ? 49 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.itemCount());
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.headerForm);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(55, 37, "common.customer"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("(optional \u2014 ", \u0275\u0275pipeBind1(58, 39, "customers.walkIn"), " if empty)");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(62, 41, "customers.walkIn"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.customers());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.customerDebt() != null && ctx_r0.headerForm.controls.customerId.value ? 65 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.saleDateOpen() ? 67 : 68);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.newCustomerOpen() ? 69 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("readonly", ctx_r0.busy());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.newCustomerOpen() ? 75 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.lines().length ? 76 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.lines());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.stockIssues() && ctx_r0.lines().length && !ctx_r0.catalogLoading() ? 81 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(87, 43, ctx_r0.total()));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.busy() || !ctx_r0.lines().length || !ctx_r0.pwa.online() || ctx_r0.stockIssues() || ctx_r0.catalogLoading() || !!ctx_r0.catalogError());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.busy() ? "Please wait\u2026" : "Charge " + \u0275\u0275pipeBind1(92, 45, ctx_r0.total()));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy() || !ctx_r0.lines().length || !ctx_r0.pwa.online());
  }
}
function CounterPage_Conditional_57_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.pendingError());
  }
}
function CounterPage_Conditional_57_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90);
    \u0275\u0275text(1, "Loading pending sales\u2026");
    \u0275\u0275elementEnd();
  }
}
function CounterPage_Conditional_57_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "cis-pager", 165);
    \u0275\u0275twoWayListener("pageSizeChange", function CounterPage_Conditional_57_Conditional_20_Template_cis_pager_pageSizeChange_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.pendingPageSize, $event) || (ctx_r0.pendingPageSize = $event);
      return \u0275\u0275resetView($event);
    })("pageIndexChange", function CounterPage_Conditional_57_Conditional_20_Template_cis_pager_pageIndexChange_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.pendingPageIndex, $event) || (ctx_r0.pendingPageIndex = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("total", ctx_r0.filteredPending().length);
    \u0275\u0275twoWayProperty("pageSize", ctx_r0.pendingPageSize)("pageIndex", ctx_r0.pendingPageIndex);
  }
}
function CounterPage_Conditional_57_Conditional_21_For_18_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 172);
    \u0275\u0275listener("click", function CounterPage_Conditional_57_Conditional_21_For_18_Conditional_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const cart_r27 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.cancelTarget.set(cart_r27));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 169);
    \u0275\u0275element(2, "path", 173);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "Cancel");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function CounterPage_Conditional_57_Conditional_21_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td")(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "span", 167);
    \u0275\u0275text(20, "On hold");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td")(22, "cis-row-actions")(23, "button", 168);
    \u0275\u0275listener("click", function CounterPage_Conditional_57_Conditional_21_For_18_Template_button_click_23_listener() {
      const cart_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openSale(cart_r27));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(24, "svg", 169);
    \u0275\u0275element(25, "path", 170);
    \u0275\u0275elementEnd();
    \u0275\u0275text(26, "Resume");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, CounterPage_Conditional_57_Conditional_21_For_18_Conditional_27_Template, 4, 1, "button", 171);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cart_r27 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(cart_r27.customer || "Walk-in customer");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cart_r27.referenceNumber || "#" + cart_r27.id.slice(0, 8));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", cart_r27.lines.length, " products");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 7, cart_r27.updatedAt, "dd MMM, HH:mm"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 10, cart_r27.total));
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r0.busy() || !ctx_r0.canSell());
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.canDeleteCarts() ? 27 : -1);
  }
}
function CounterPage_Conditional_57_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 164)(1, "table", 166)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Sale / customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Last saved");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, CounterPage_Conditional_57_Conditional_21_For_18_Template, 28, 12, "tr", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r0.displayedPending());
  }
}
function CounterPage_Conditional_57_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93)(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.pendingSearch() ? "No matching sales" : "All caught up");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.pendingSearch() ? "Try a different customer or reference." : "No held sales right now. Start a new sale and hold it here whenever you need.");
  }
}
function CounterPage_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 21)(1, "div", 77)(2, "div")(3, "h2");
    \u0275\u0275text(4, "Pending sales ");
    \u0275\u0275elementStart(5, "span", 98);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Held carts from all cashiers. Resume a sale when the customer is ready.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 42);
    \u0275\u0275listener("click", function CounterPage_Conditional_57_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadPending());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "label", 161)(12, "span", 80);
    \u0275\u0275text(13, "Search pending sales");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(14, "svg", 81);
    \u0275\u0275element(15, "circle", 82)(16, "path", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(17, "input", 162);
    \u0275\u0275listener("input", function CounterPage_Conditional_57_Template_input_input_17_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.pendingSearch.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(18, CounterPage_Conditional_57_Conditional_18_Template, 2, 1, "div", 7);
    \u0275\u0275conditionalCreate(19, CounterPage_Conditional_57_Conditional_19_Template, 2, 0, "div", 90);
    \u0275\u0275conditionalCreate(20, CounterPage_Conditional_57_Conditional_20_Template, 1, 3, "cis-pager", 163);
    \u0275\u0275conditionalCreate(21, CounterPage_Conditional_57_Conditional_21_Template, 19, 0, "div", 164);
    \u0275\u0275conditionalCreate(22, CounterPage_Conditional_57_Conditional_22_Template, 5, 2, "div", 93);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.pending().length);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.pendingLoading() || ctx_r0.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.pendingLoading() ? "Refreshing\u2026" : "Refresh list");
    \u0275\u0275advance(7);
    \u0275\u0275property("value", ctx_r0.pendingSearch());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.pendingError() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.pendingLoading() && !ctx_r0.pending().length ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.filteredPending().length ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.filteredPending().length ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.pendingLoading() && !ctx_r0.pendingError() && !ctx_r0.filteredPending().length ? 22 : -1);
  }
}
function CounterPage_Conditional_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, ctx_r0.debtPreview()), " ", \u0275\u0275pipeBind1(3, 4, "customers.debtNote"), " ");
  }
}
function CounterPage_Conditional_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.discountError());
  }
}
function CounterPage_Conditional_107_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, "Select a registered customer to sell on debt.");
    \u0275\u0275elementEnd();
  }
}
function CounterPage_Conditional_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.actionError());
  }
}
function CounterPage_For_129_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r29 = ctx.$implicit;
    \u0275\u0275property("value", item_r29.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r29.name);
  }
}
function CounterPage_Conditional_147_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 54);
    \u0275\u0275text(1, "No expense categories are available. Ask an administrator to create a category, then ");
    \u0275\u0275elementStart(2, "button", 88);
    \u0275\u0275listener("click", function CounterPage_Conditional_147_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadExpenseCategories());
    });
    \u0275\u0275text(3, "retry");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ".");
    \u0275\u0275elementEnd();
  }
}
function CounterPage_Conditional_148_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Choose a date and category, and enter an amount greater than zero.");
    \u0275\u0275elementEnd();
  }
}
function CounterPage_Conditional_149_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.expenseError());
  }
}
function CounterPage_Conditional_165_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.findSaleError());
  }
}
var CART_FIELDS = "id version customer referenceNumber createdAt updatedAt createdBy total lines { productId sku productName quantity unitPrice originalPrice location }";
var CounterPage = class _CounterPage {
  perm = inject(PermissionService);
  pwa = inject(PwaService);
  gql = inject(GraphqlService);
  fb = inject(FormBuilder);
  destroyRef = inject(DestroyRef);
  workspace;
  workspaceOpen = signal(false, ...ngDevMode ? [{ debugName: "workspaceOpen" }] : []);
  products = signal([], ...ngDevMode ? [{ debugName: "products" }] : []);
  pending = signal([], ...ngDevMode ? [{ debugName: "pending" }] : []);
  categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : []);
  lines = signal([], ...ngDevMode ? [{ debugName: "lines" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  catalogLoading = signal(false, ...ngDevMode ? [{ debugName: "catalogLoading" }] : []);
  pendingLoading = signal(false, ...ngDevMode ? [{ debugName: "pendingLoading" }] : []);
  categoriesLoading = signal(false, ...ngDevMode ? [{ debugName: "categoriesLoading" }] : []);
  catalogError = signal(null, ...ngDevMode ? [{ debugName: "catalogError" }] : []);
  pendingError = signal(null, ...ngDevMode ? [{ debugName: "pendingError" }] : []);
  actionError = signal(null, ...ngDevMode ? [{ debugName: "actionError" }] : []);
  expenseError = signal(null, ...ngDevMode ? [{ debugName: "expenseError" }] : []);
  success = signal(null, ...ngDevMode ? [{ debugName: "success" }] : []);
  expenseSuccess = signal(null, ...ngDevMode ? [{ debugName: "expenseSuccess" }] : []);
  customerDebt = signal(null, ...ngDevMode ? [{ debugName: "customerDebt" }] : []);
  lastSale = signal(null, ...ngDevMode ? [{ debugName: "lastSale" }] : []);
  receiptOpen = signal(false, ...ngDevMode ? [{ debugName: "receiptOpen" }] : []);
  receiptOrder = signal(null, ...ngDevMode ? [{ debugName: "receiptOrder" }] : []);
  lastDebtCustomerId = null;
  // ---- Returns / exchange from the counter
  toast = inject(ToastService);
  i18n = inject(TranslationService);
  findSaleOpen = signal(false, ...ngDevMode ? [{ debugName: "findSaleOpen" }] : []);
  findSaleQuery = signal("", ...ngDevMode ? [{ debugName: "findSaleQuery" }] : []);
  findSaleBusy = signal(false, ...ngDevMode ? [{ debugName: "findSaleBusy" }] : []);
  findSaleError = signal(null, ...ngDevMode ? [{ debugName: "findSaleError" }] : []);
  returnOrderId = signal(null, ...ngDevMode ? [{ debugName: "returnOrderId" }] : []);
  canReturn() {
    return this.perm.canCreate("RETURNS") || this.perm.canCreate("COUNTER") || this.perm.canCreate("SALES");
  }
  openFindSale() {
    this.findSaleQuery.set("");
    this.findSaleError.set(null);
    this.findSaleOpen.set(true);
  }
  findSale() {
    const q = this.findSaleQuery().trim();
    if (!q || this.findSaleBusy())
      return;
    this.findSaleBusy.set(true);
    this.findSaleError.set(null);
    this.gql.request("query FindSaleForReturn($branch: String) { salesOrders(branch: $branch) { id referenceNumber } }", { branch: this.location.value.trim() || this.branchCtx.writeBranch() }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.findSaleBusy.set(false))).subscribe({
      next: (res) => {
        const needle = q.toLowerCase().replace(/^#/, "");
        const match = res.salesOrders.find((o) => (o.referenceNumber ?? "").toLowerCase() === needle) ?? res.salesOrders.find((o) => String(o.id) === needle);
        if (!match) {
          this.findSaleError.set(this.i18n.translate("returns.saleNotFound"));
          return;
        }
        this.findSaleOpen.set(false);
        this.returnOrderId.set(String(match.id));
      },
      error: (error) => this.findSaleError.set(this.message(error, "Could not search sales."))
    });
  }
  onReturnCompleted(r) {
    this.toast.success(`${this.i18n.translate(r.isExchange ? "returns.exchangeDone" : "returns.returnDone")} \u2014 ${r.reference}`);
    this.loadProducts();
  }
  dirty = signal(false, ...ngDevMode ? [{ debugName: "dirty" }] : []);
  search = signal("", ...ngDevMode ? [{ debugName: "search" }] : []);
  category = signal("", ...ngDevMode ? [{ debugName: "category" }] : []);
  visibleLimit = signal(36, ...ngDevMode ? [{ debugName: "visibleLimit" }] : []);
  pendingSearch = signal("", ...ngDevMode ? [{ debugName: "pendingSearch" }] : []);
  checkoutOpen = signal(false, ...ngDevMode ? [{ debugName: "checkoutOpen" }] : []);
  expenseOpen = signal(false, ...ngDevMode ? [{ debugName: "expenseOpen" }] : []);
  scannerOpen = signal(false, ...ngDevMode ? [{ debugName: "scannerOpen" }] : []);
  cancelTarget = signal(null, ...ngDevMode ? [{ debugName: "cancelTarget" }] : []);
  discardTarget = signal(null, ...ngDevMode ? [{ debugName: "discardTarget" }] : []);
  leaveResolve = null;
  cartId = signal(crypto.randomUUID(), ...ngDevMode ? [{ debugName: "cartId" }] : []);
  cartVersion = signal(null, ...ngDevMode ? [{ debugName: "cartVersion" }] : []);
  location = new FormControl("MAIN", { nonNullable: true });
  branchCtx = inject(BranchContext);
  syncLocation = effect(() => {
    const code = this.branchCtx.writeBranch();
    if (code && this.location.value !== code && !this.lines().length) {
      this.location.setValue(code);
    }
  }, ...ngDevMode ? [{ debugName: "syncLocation" }] : []);
  headerForm = this.fb.nonNullable.group({ customer: ["", Validators.maxLength(200)], customerId: [null], referenceNumber: ["", Validators.maxLength(120)] });
  customers = signal([], ...ngDevMode ? [{ debugName: "customers" }] : []);
  newCustomerOpen = signal(false, ...ngDevMode ? [{ debugName: "newCustomerOpen" }] : []);
  newCustomerBusy = signal(false, ...ngDevMode ? [{ debugName: "newCustomerBusy" }] : []);
  newCustomerForm = this.fb.nonNullable.group({ name: ["", [Validators.required, Validators.maxLength(200)]], phone: ["", [Validators.maxLength(40)]] });
  paymentMethod = signal("CASH", ...ngDevMode ? [{ debugName: "paymentMethod" }] : []);
  canSell = () => this.perm.canCreate("COUNTER") || this.perm.canCreate("SALES");
  canViewSales = () => this.perm.canView("COUNTER") || this.perm.canView("SALES");
  canDeleteCarts = () => this.perm.canDelete("COUNTER") || this.perm.canDelete("SALES");
  canExpense = () => this.perm.canCreate("COUNTER") || this.perm.canCreate("EXPENSES");
  amountReceived = signal(null, ...ngDevMode ? [{ debugName: "amountReceived" }] : []);
  /** Back-dated sale day (yyyy-MM-dd); '' means the sale is recorded at the current date/time. */
  saleDate = signal("", ...ngDevMode ? [{ debugName: "saleDate" }] : []);
  saleDateOpen = signal(false, ...ngDevMode ? [{ debugName: "saleDateOpen" }] : []);
  todayIso = (() => {
    const n = /* @__PURE__ */ new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  })();
  setSaleDate(value) {
    this.saleDate.set(value && value < this.todayIso ? value : "");
    this.saleDateOpen.set(false);
  }
  /** Chosen day combined with the current time of day, so same-day ordering stays natural. */
  saleSoldAt() {
    const v = this.saleDate();
    if (!v)
      return null;
    const [y, m, d] = v.split("-").map(Number);
    const now = /* @__PURE__ */ new Date();
    return new Date(y, m - 1, d, now.getHours(), now.getMinutes(), now.getSeconds()).toISOString();
  }
  debtPreview = computed(() => {
    const r = this.amountReceived();
    if (r == null)
      return 0;
    return Math.round(Math.max(0, this.payable() - r) * 1e4) / 1e4;
  }, ...ngDevMode ? [{ debugName: "debtPreview" }] : []);
  discountControl = this.fb.nonNullable.control(0);
  discountAmount = signal(0, ...ngDevMode ? [{ debugName: "discountAmount" }] : []);
  payable = computed(() => Math.round(Math.max(0, this.total() - this.discountAmount()) * 1e4) / 1e4, ...ngDevMode ? [{ debugName: "payable" }] : []);
  discountError = computed(() => {
    const d = this.discountAmount();
    if (d < 0)
      return "Discount cannot be negative.";
    if (d > this.total())
      return "Discount cannot exceed the sale total.";
    return null;
  }, ...ngDevMode ? [{ debugName: "discountError" }] : []);
  expenseForm = this.fb.nonNullable.group({
    date: [toIsoDate(/* @__PURE__ */ new Date()), Validators.required],
    categoryId: ["", Validators.required],
    description: ["", Validators.maxLength(1e3)],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    paymentMethod: ["CASH", Validators.required]
  });
  productCategories = computed(() => [...new Set(this.products().map((p) => p.category || "Uncategorized"))].sort(), ...ngDevMode ? [{ debugName: "productCategories" }] : []);
  filteredProducts = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.products().filter((p) => (p.availableQuantity ?? 0) > 0 && (!this.category() || (p.category || "Uncategorized") === this.category()) && (!query || [p.name, p.sku, p.barcode, p.brand].some((value) => value?.toLowerCase().includes(query))));
  }, ...ngDevMode ? [{ debugName: "filteredProducts" }] : []);
  visibleProducts = computed(() => this.filteredProducts().slice(0, this.visibleLimit()), ...ngDevMode ? [{ debugName: "visibleProducts" }] : []);
  quantityByProduct = computed(() => new Map(this.lines().map((line) => [line.productId, line.quantity])), ...ngDevMode ? [{ debugName: "quantityByProduct" }] : []);
  itemCount = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0), ...ngDevMode ? [{ debugName: "itemCount" }] : []);
  total = computed(() => Math.round(this.lines().reduce((sum, line) => sum + line.quantity * line.unitPrice, 0) * 1e4) / 1e4, ...ngDevMode ? [{ debugName: "total" }] : []);
  pendingValue = computed(() => this.pending().reduce((sum, cart) => sum + cart.total, 0), ...ngDevMode ? [{ debugName: "pendingValue" }] : []);
  filteredPending = computed(() => {
    const query = this.pendingSearch().trim().toLowerCase();
    return this.pending().filter((cart) => !query || [cart.id, cart.customer, cart.referenceNumber, ...cart.lines.map((l) => l.productName)].some((value) => value?.toLowerCase().includes(query)));
  }, ...ngDevMode ? [{ debugName: "filteredPending" }] : []);
  pendingPageSize = signal(10, ...ngDevMode ? [{ debugName: "pendingPageSize" }] : []);
  pendingPageIndex = signal(0, ...ngDevMode ? [{ debugName: "pendingPageIndex" }] : []);
  displayedPending = computed(() => {
    const size = this.pendingPageSize();
    const start = this.pendingPageIndex() * size;
    return this.filteredPending().slice(start, start + size);
  }, ...ngDevMode ? [{ debugName: "displayedPending" }] : []);
  stockIssues = computed(() => {
    const byId = new Map(this.products().map((p) => [p.id, p]));
    return this.lines().some((line) => !byId.has(line.productId) || line.quantity > byId.get(line.productId).availableQuantity);
  }, ...ngDevMode ? [{ debugName: "stockIssues" }] : []);
  constructor() {
    this.perm.load();
    this.loadCustomers();
    this.headerForm.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.dirty.set(true);
      const v = this.headerForm.getRawValue();
      if (v.customerId && v.customer !== this.customerName(v.customerId)) {
        this.headerForm.controls.customer.setValue(this.customerName(v.customerId), { emitEvent: false });
      }
      if (v.customerId !== this.lastDebtCustomerId) {
        this.lastDebtCustomerId = v.customerId;
        this.loadCustomerDebt(v.customerId);
      }
    });
    this.discountControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((v) => this.discountAmount.set(Number(v) || 0));
    effect(() => {
      const canSell = this.canSell();
      const canViewSales = this.canViewSales();
      const canExpense = this.canExpense();
      untracked(() => {
        if (canSell)
          this.loadProducts();
        if (canViewSales)
          this.loadPending();
        if (canExpense)
          this.loadExpenseCategories();
      });
    });
  }
  loadProducts() {
    this.catalogLoading.set(true);
    this.catalogError.set(null);
    this.gql.request(`query CounterProducts($location: String) {
      counterProducts(location: $location) { id sku barcode name brand category unitOfMeasure sellingPrice availableQuantity batchNumber expiryDate daysToExpiry suggestedSellingPrice discountedPrice discountName }
    }`, { location: this.location.value.trim() || this.branchCtx.writeBranch() }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.catalogLoading.set(false))).subscribe({
      next: (data) => this.products.set(data.counterProducts),
      error: (error) => this.catalogError.set(this.message(error, "Could not load products. Please retry."))
    });
  }
  loadPending() {
    if (!this.canViewSales())
      return;
    this.pendingLoading.set(true);
    this.pendingError.set(null);
    const branch = this.location.value.trim() || this.branchCtx.writeBranch();
    this.gql.request(`query PendingCounterCarts($branch: String) { pendingCounterCarts(branch: $branch) { ${CART_FIELDS} } }`, { branch }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.pendingLoading.set(false))).subscribe({
      next: (data) => this.pending.set(data.pendingCounterCarts),
      error: (error) => this.pendingError.set(this.message(error, "Could not load pending sales. Please retry."))
    });
  }
  loadExpenseCategories() {
    this.categoriesLoading.set(true);
    this.gql.request("query CounterExpenseCategories { counterExpenseCategories { id name } }").pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.categoriesLoading.set(false))).subscribe({
      next: (data) => this.categories.set(data.counterExpenseCategories),
      error: (error) => this.expenseError.set(this.message(error, "Could not load expense categories."))
    });
  }
  openSale(cart = "new") {
    if (this.busy() || !this.canSell())
      return;
    if (this.dirty() && this.lines().length) {
      this.discardTarget.set(cart);
      return;
    }
    this.startSale(cart);
  }
  startSale(cart) {
    this.actionError.set(null);
    this.success.set(null);
    this.expenseSuccess.set(null);
    this.search.set("");
    this.category.set("");
    this.visibleLimit.set(36);
    if (cart === "new")
      this.resetCart();
    else
      this.applyCart(cart);
    this.workspaceOpen.set(true);
    this.loadProducts();
    setTimeout(() => this.scrollTo(this.workspace?.nativeElement));
  }
  viewCart(panel) {
    this.scrollTo(panel);
  }
  viewProducts(section) {
    this.scrollTo(section);
  }
  scrollTo(element) {
    element?.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  closeSale() {
    if (this.busy())
      return;
    if (this.dirty() && this.lines().length)
      this.discardTarget.set("close");
    else
      this.workspaceOpen.set(false);
  }
  confirmDiscard() {
    const target = this.discardTarget();
    this.discardTarget.set(null);
    if (!target)
      return;
    if (target === "leave") {
      this.resolveLeave(true);
      return;
    }
    if (target === "close") {
      this.resetCart();
      this.workspaceOpen.set(false);
    } else
      this.startSale(target);
  }
  cancelDiscard() {
    const target = this.discardTarget();
    this.discardTarget.set(null);
    if (target === "leave")
      this.resolveLeave(false);
  }
  resolveLeave(value) {
    const resolve = this.leaveResolve;
    this.leaveResolve = null;
    resolve?.(value);
  }
  changeLocation() {
    if (this.lines().length || this.busy())
      return;
    this.products.set([]);
    this.loadProducts();
  }
  setSearch(value) {
    this.search.set(value);
    this.visibleLimit.set(36);
  }
  onSearchEnter() {
    const query = this.search().trim().toLowerCase();
    if (!query)
      return;
    const matches = this.filteredProducts();
    const exact = matches.find((p) => p.barcode?.toLowerCase() === query || p.sku.toLowerCase() === query);
    const product = exact ?? (matches.length === 1 ? matches[0] : void 0);
    if (product)
      this.addScannedProduct(product);
  }
  onScanned(code) {
    const query = code.trim().toLowerCase();
    const product = this.products().find((p) => p.barcode?.toLowerCase() === query || p.sku.toLowerCase() === query);
    if (!product) {
      this.actionError.set(`No product matches barcode "${code.trim()}". Add the barcode to the product first.`);
      return;
    }
    this.addScannedProduct(product);
  }
  addScannedProduct(product) {
    if (!this.canAdd(product)) {
      this.actionError.set(product.availableQuantity === 0 ? `'${product.name}' is out of stock.` : product.sellingPrice === null ? `'${product.name}' has no selling price set.` : `'${product.name}' cannot be added right now.`);
      return;
    }
    this.addProduct(product);
    this.search.set("");
  }
  canAdd(product) {
    const price = product.discountedPrice ?? product.sellingPrice;
    return !this.busy() && !this.catalogLoading() && !this.catalogError() && price !== null && Number.isFinite(price) && price >= 0 && (this.quantityByProduct().get(product.id) || 0) < product.availableQuantity;
  }
  canAddDiscounted(product) {
    return this.canAdd(product) && product.suggestedSellingPrice !== null && Number.isFinite(product.suggestedSellingPrice) && product.suggestedSellingPrice >= 0;
  }
  addProduct(product, discounted = false) {
    if (discounted ? !this.canAddDiscounted(product) : !this.canAdd(product))
      return;
    const existing = this.lines().find((line) => line.productId === product.id);
    const basePrice = product.discountedPrice ?? product.sellingPrice;
    const unitPrice = discounted ? Math.min(product.suggestedSellingPrice, basePrice) : basePrice;
    if (existing) {
      if (Math.abs(existing.unitPrice - unitPrice) > 1e-4) {
        this.actionError.set("This product is already in the cart at a different price. Remove it first.");
        return;
      }
      this.setQuantity(product.id, existing.quantity + 1);
    } else {
      if (this.lines().length >= 100) {
        this.actionError.set("A cart can contain up to 100 different products.");
        return;
      }
      this.lines.update((lines) => [...lines, {
        productId: product.id,
        sku: product.sku,
        productName: product.name,
        quantity: 1,
        unitPrice,
        originalPrice: unitPrice < product.sellingPrice ? product.sellingPrice : null,
        expiryDate: product.expiryDate,
        location: this.location.value.trim() || this.branchCtx.writeBranch()
      }]);
      this.dirty.set(true);
      this.actionError.set(null);
    }
  }
  setQuantity(productId, value) {
    if (this.busy())
      return;
    const quantity = Number(value);
    const product = this.products().find((p) => p.id === productId);
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1e6) {
      this.actionError.set("Enter a valid whole-number quantity.");
      return;
    }
    if (!product || quantity > product.availableQuantity) {
      this.actionError.set("This quantity exceeds the currently available stock.");
      return;
    }
    this.lines.update((lines) => lines.map((line) => line.productId === productId ? __spreadProps(__spreadValues({}, line), { quantity }) : line));
    this.dirty.set(true);
    this.actionError.set(null);
  }
  removeProduct(productId) {
    if (this.busy())
      return;
    this.lines.update((lines) => lines.filter((line) => line.productId !== productId));
    this.dirty.set(true);
  }
  saveCart(checkout = false) {
    if (this.busy() || !this.canSell() || !this.pwa.online() || !this.lines().length)
      return;
    this.headerForm.markAllAsTouched();
    if (this.headerForm.invalid)
      return;
    if (checkout && (this.stockIssues() || this.catalogLoading() || this.catalogError())) {
      this.actionError.set("Refresh products and check stock before checkout.");
      return;
    }
    this.busy.set(true);
    this.actionError.set(null);
    const header = this.headerForm.getRawValue();
    this.gql.request(`mutation SaveCounterCart($input: SaveCounterCartInput!) { saveCounterCart(input: $input) { ${CART_FIELDS} } }`, {
      input: {
        id: this.cartId(),
        version: this.cartVersion(),
        customer: header.customer.trim() || null,
        referenceNumber: header.referenceNumber.trim() || null,
        lines: this.lines().map(({ productId, quantity, location }) => ({ productId, quantity, location }))
      }
    }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false))).subscribe({
      next: (data) => {
        this.applyCart(data.saveCounterCart);
        this.loadPending();
        if (checkout)
          this.checkoutOpen.set(true);
        else {
          this.success.set("Sale held. Any authorized cashier can resume it from pending sales.");
          this.resetCart();
          this.workspaceOpen.set(false);
        }
      },
      error: (error) => this.actionError.set(this.message(error, "Could not hold this sale. Your cart has been kept."))
    });
  }
  completeSale() {
    if (this.busy() || !this.checkoutOpen() || this.cartVersion() === null || !this.pwa.online())
      return;
    if (this.discountError()) {
      this.actionError.set(this.discountError());
      return;
    }
    const customerId = this.headerForm.controls.customerId.value;
    const received = this.amountReceived();
    if (received != null && (!Number.isFinite(received) || received < 0)) {
      this.actionError.set("Amount received cannot be negative.");
      return;
    }
    if (this.debtPreview() > 0 && !customerId) {
      this.actionError.set("Select a registered customer to sell on debt.");
      return;
    }
    this.busy.set(true);
    this.actionError.set(null);
    this.gql.request("mutation CheckoutCounterCart($input: CheckoutCounterCartInput!) { checkoutCounterCart(input: $input) { id referenceNumber soldAt soldBy customer paymentMethod amountReceived discount returnedValue lines { productName quantity unitPrice originalPrice returnedQuantity } } }", {
      input: {
        id: this.cartId(),
        version: this.cartVersion(),
        expectedTotal: this.total(),
        discount: this.discountAmount() || null,
        customerId,
        paymentMethod: this.paymentMethod(),
        amountReceived: received,
        soldAt: this.saleSoldAt()
      }
    }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false))).subscribe({
      next: (data) => {
        const sale = __spreadProps(__spreadValues({}, data.checkoutCounterCart), { customerPhone: this.customers().find((c) => Number(c.id) === Number(customerId))?.phone ?? null });
        this.lastSale.set(sale);
        this.success.set(`Sale #${data.checkoutCounterCart.id} completed. Stock has been updated.`);
        this.checkoutOpen.set(false);
        this.workspaceOpen.set(false);
        this.resetCart();
        this.loadPending();
        this.loadProducts();
        this.receiptOrder.set(sale);
        this.receiptOpen.set(true);
      },
      error: (error) => this.actionError.set(this.message(error, "Checkout failed. Your held cart is safe; retrying will not duplicate this sale."))
    });
  }
  cancelHeldCart() {
    const cart = this.cancelTarget();
    if (!cart || this.busy() || !this.pwa.online() || !this.canDeleteCarts())
      return;
    this.busy.set(true);
    this.cancelTarget.set(null);
    this.gql.request("mutation CancelCounterCart($input: CounterCartVersionInput!) { cancelCounterCart(input: $input) }", { input: { id: cart.id, version: cart.version } }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false))).subscribe({
      next: () => {
        this.loadPending();
        this.success.set("Held sale cancelled. No stock was changed.");
      },
      error: (error) => this.actionError.set(this.message(error, "Could not cancel the held sale."))
    });
  }
  printLastSale() {
    const sale = this.lastSale();
    if (sale) {
      this.receiptOrder.set(sale);
      this.receiptOpen.set(true);
    }
  }
  openExpense() {
    if (this.busy() || !this.canExpense())
      return;
    this.expenseError.set(null);
    this.expenseForm.reset({ date: toIsoDate(/* @__PURE__ */ new Date()), categoryId: "", description: "", amount: 0, paymentMethod: "CASH" });
    this.expenseOpen.set(true);
    this.loadExpenseCategories();
  }
  saveExpense() {
    if (this.busy() || !this.pwa.online() || !this.canExpense())
      return;
    this.expenseForm.markAllAsTouched();
    if (this.expenseForm.invalid)
      return;
    const value = this.expenseForm.getRawValue();
    if (!Number.isFinite(value.amount) || !this.categories().some((c) => c.id === value.categoryId))
      return;
    this.busy.set(true);
    this.expenseError.set(null);
    this.gql.request("mutation CounterCreateExpense($input: CreateExpenseInput!) { createExpense(input: $input) { id } }", {
      input: __spreadProps(__spreadValues({}, value), { description: value.description.trim() || null, branch: this.location.value.trim() || this.branchCtx.writeBranch() })
    }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false))).subscribe({
      next: () => {
        this.expenseOpen.set(false);
        this.expenseSuccess.set("Expense recorded successfully.");
      },
      error: (error) => this.expenseError.set(this.message(error, "Could not record this expense."))
    });
  }
  canDeactivate() {
    if (this.busy())
      return false;
    if (!(this.dirty() && this.lines().length))
      return true;
    this.discardTarget.set("leave");
    return new Promise((resolve) => {
      this.leaveResolve = resolve;
    });
  }
  beforeUnload(event) {
    if (this.busy() || this.dirty() && this.lines().length) {
      event.preventDefault();
      event.returnValue = "";
    }
  }
  applyCart(cart) {
    this.cartId.set(cart.id);
    this.cartVersion.set(cart.version);
    this.lines.set(cart.lines.map((line) => __spreadValues({}, line)));
    this.location.setValue(cart.lines[0]?.location || this.branchCtx.writeBranch());
    const match = cart.customer ? this.customers().find((c) => c.name === cart.customer) : null;
    this.headerForm.reset({ customer: cart.customer || "", customerId: match ? Number(match.id) : null, referenceNumber: cart.referenceNumber || "" }, { emitEvent: false });
    this.lastDebtCustomerId = match ? Number(match.id) : null;
    this.loadCustomerDebt(this.lastDebtCustomerId);
    this.paymentMethod.set("CASH");
    this.amountReceived.set(null);
    this.saleDate.set("");
    this.saleDateOpen.set(false);
    this.discountControl.setValue(0, { emitEvent: false });
    this.discountAmount.set(0);
    this.dirty.set(false);
  }
  resetCart() {
    this.cartId.set(crypto.randomUUID());
    this.cartVersion.set(null);
    this.lines.set([]);
    this.headerForm.reset({ customer: "", customerId: null, referenceNumber: "" }, { emitEvent: false });
    this.lastDebtCustomerId = null;
    this.customerDebt.set(null);
    this.paymentMethod.set("CASH");
    this.amountReceived.set(null);
    this.discountControl.setValue(0, { emitEvent: false });
    this.discountAmount.set(0);
    this.dirty.set(false);
  }
  loadCustomerDebt(customerId) {
    if (customerId == null) {
      this.customerDebt.set(null);
      return;
    }
    this.gql.request("query CustomerDebt($customerId: ID!) { customerDebt(customerId: $customerId) }", { customerId: String(customerId) }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (r) => {
        if (this.lastDebtCustomerId === customerId)
          this.customerDebt.set(r.customerDebt > 0 ? r.customerDebt : null);
      },
      error: () => this.customerDebt.set(null)
    });
  }
  customerName(id) {
    const c = this.customers().find((x) => Number(x.id) === Number(id));
    return c?.name || "";
  }
  loadCustomers() {
    this.gql.request("query Customers($query: String) { customers(query: $query) { id name phone } }", { query: null }).subscribe({
      next: (res) => this.customers.set(res.customers ?? []),
      error: () => {
      }
    });
  }
  createCustomerInline() {
    if (this.newCustomerBusy() || this.newCustomerForm.invalid) {
      this.newCustomerForm.markAllAsTouched();
      return;
    }
    this.newCustomerBusy.set(true);
    const v = this.newCustomerForm.getRawValue();
    this.gql.request("mutation CreateCustomer($input: CreateCustomerInput!) { createCustomer(input: $input) { id name } }", { input: { name: v.name.trim(), phone: v.phone.trim() || null } }).subscribe({
      next: (res) => {
        const c = res.createCustomer;
        this.customers.update((list) => [c, ...list]);
        this.headerForm.controls.customerId.setValue(Number(c.id));
        this.headerForm.controls.customer.setValue(c.name, { emitEvent: false });
        this.newCustomerForm.reset({ name: "", phone: "" });
        this.newCustomerOpen.set(false);
        this.newCustomerBusy.set(false);
      },
      error: (e) => {
        this.newCustomerBusy.set(false);
        this.actionError.set(this.message(e, "Failed to register customer"));
      }
    });
  }
  message(error, fallback) {
    return error instanceof Error ? error.message : fallback;
  }
  static \u0275fac = function CounterPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CounterPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CounterPage, selectors: [["cis-counter-page"]], viewQuery: function CounterPage_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.workspace = _t.first);
    }
  }, hostBindings: function CounterPage_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("beforeunload", function CounterPage_beforeunload_HostBindingHandler($event) {
        return ctx.beforeUnload($event);
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 175, vars: 97, consts: [["saleWorkspace", ""], ["cartPanel", ""], [1, "counter-page"], [1, "counter-heading"], [1, "counter-eyebrow"], [1, "text-xl"], [1, "counter-connection"], ["role", "alert", 1, "counter-notice", "error"], ["aria-label", "Counter actions", 1, "counter-actions"], ["type", "button", "data-counter-action", "sale", 1, "counter-action", "sale-action", 3, "click", "disabled"], [1, "counter-action-icon"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.7", "aria-hidden", "true"], ["d", "M3 3h2l3 12h10l3-9H6M9 20h.01M18 20h.01M12 8h5m-2.5-2.5v5"], ["aria-hidden", "true", 1, "counter-arrow"], [1, "counter-action-pair"], ["type", "button", "data-counter-action", "expense", 1, "counter-action", "expense-action", 3, "disabled"], ["routerLink", "/expenses", "role", "status", 1, "counter-action", "expense-action", "success-state"], ["routerLink", "/sales", "role", "status", 1, "counter-action", "viewsales-action", 3, "success-state"], ["type", "button", 1, "counter-action"], ["aria-label", "Counter overview", 1, "counter-overview"], ["aria-label", "New sale workspace", 1, "counter-workspace", "scroll-mt-28"], ["aria-label", "Pending sales", 1, "counter-panel", "counter-pending"], ["title", "Complete this sale", "maxWidthClass", "max-w-md", 3, "close", "open"], [1, "counter-checkout-summary"], [1, "counter-discount"], ["cisCurrencyInput", "", "type", "text", "inputmode", "decimal", "placeholder", "0", 3, "formControl", "readonly"], [1, "counter-checkout-summary", "payable"], ["aria-live", "polite"], [1, "counter-payment-row"], [3, "ngModelChange", "ngModel", "disabled"], ["value", "CASH"], ["value", "M-PESA"], ["value", "AIRTEL_MONEY"], ["value", "TIGO_PESA"], ["value", "CARD"], ["value", "BANK"], ["value", "OTHER"], ["cisCurrencyInput", "", "type", "text", "inputmode", "decimal", 3, "ngModelChange", "ngModel", "readonly", "placeholder"], ["role", "status", 1, "counter-notice", "warning"], ["role", "alert", 1, "counter-notice", "warning"], [1, "counter-hint"], [1, "counter-modal-actions"], ["type", "button", 1, "counter-button", "secondary", 3, "click", "disabled"], ["type", "button", 1, "counter-button", "primary", 3, "click", "disabled"], ["title", "New Expenses", "maxWidthClass", "max-w-lg", 3, "close", "open"], [1, "counter-expense-form", 3, "ngSubmit", "formGroup"], ["type", "date", "formControlName", "date", 3, "readonly"], ["formControlName", "categoryId"], ["value", ""], [3, "value"], ["cisCurrencyInput", "", "type", "text", "inputmode", "decimal", "formControlName", "amount", 3, "readonly"], ["formControlName", "paymentMethod"], ["value", "MPESA"], ["formControlName", "description", "rows", "3", "maxlength", "1000", "placeholder", "What was this expense for?", 3, "readonly"], [1, "counter-notice", "warning"], ["type", "submit", 1, "counter-button", "primary", 3, "disabled"], ["title", "Discard unsaved cart changes?", "message", "Your unsaved changes will be lost. To keep this cart, go back and choose Hold sale for later.", "confirmText", "Discard changes", "cancelText", "Keep editing", 3, "confirm", "cancel", "open"], ["title", "Scan product barcode", 3, "scanned", "close", "open"], ["title", "Cancel this held sale?", "message", "The cart will be removed from pending sales. No inventory or completed sales will be changed.", "confirmText", "Cancel held sale", "cancelText", "Keep sale", 3, "confirm", "cancel", "open"], ["maxWidthClass", "max-w-md", 3, "close", "open", "title"], [1, "mt-3", "grid", "gap-3", 3, "ngSubmit"], ["type", "text", "name", "ref", "placeholder", "211026-0002", "autofocus", "", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "counter-button", "secondary", 3, "click"], [3, "close", "completed", "open", "salesOrderId", "isAdmin", "location"], [3, "close", "open", "order"], ["type", "button", "data-counter-action", "expense", 1, "counter-action", "expense-action", 3, "click", "disabled"], ["d", "M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 7h6M9 11h6M9 15h3"], ["d", "m5 13 4 4L19 7"], ["routerLink", "/sales", "role", "status", 1, "counter-action", "viewsales-action"], ["d", "M12 8c-1.5 0-3 .5-3 2s1.5 2 3 2 3 .5 3 2-1.5 2-3 2"], ["d", "M12 6v2m0 10v2"], ["d", "M20 12a8 8 0 11-16 0 8 8 0 0116 0z"], ["type", "button", 1, "counter-action", 3, "click"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M6 9V4a1 1 0 011-1h10a1 1 0 011 1v5"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"], ["x", "6", "y", "14", "width", "12", "height", "7", "rx", "1"], [1, "counter-catalog", "counter-panel"], [1, "counter-section-heading"], [1, "counter-catalog-tools"], [1, "counter-search"], [1, "sr-only"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true"], ["cx", "10.5", "cy", "10.5", "r", "6.5"], ["d", "m16 16 5 5"], ["type", "search", "placeholder", "Search name, SKU, barcode, or brand", 3, "input", "keydown.enter", "value"], [1, "counter-location"], ["aria-label", "Branch", 3, "change", "formControl", "disabled"], ["aria-label", "Product category", 1, "counter-category-tabs"], ["type", "button", 3, "click"], ["type", "button", 3, "selected"], ["role", "status", 1, "counter-empty"], ["type", "button", 1, "counter-viewcart", "sticky", "top-24", "z-10", "mb-3", "w-full", "rounded-xl", "bg-primary-500", "px-4", "py-3", "text-sm", "font-semibold", "text-white", "shadow-lg", "min-[1101px]:hidden"], [1, "counter-product-grid"], [1, "counter-empty"], ["type", "button", 1, "counter-button", "secondary", "counter-load-more"], ["aria-label", "Sales cart", 1, "counter-cart", "counter-panel", "scroll-mt-28"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "counter-button", "secondary", 3, "disabled", "title"], [1, "counter-count"], [1, "counter-customer-form", 3, "formGroup"], ["formControlName", "customerId", 3, "disabled"], [3, "ngValue"], [1, "counter-new-customer"], [1, "counter-chip", "editing"], ["type", "button", 1, "counter-chip", 3, "backdated", "disabled", "title"], ["type", "button", 1, "counter-chip", 3, "disabled"], ["formControlName", "referenceNumber", "maxlength", "120", "placeholder", "Auto (e.g. 201026-0001)", 3, "readonly"], [1, "counter-new-customer-form", 3, "formGroup"], [1, "counter-cart-lines"], [1, "counter-cart-line"], [1, "counter-cart-footer"], [1, "counter-total"], ["type", "button", 1, "counter-button", "primary", "counter-charge", 3, "click", "disabled"], ["type", "button", 1, "counter-button", "secondary", "counter-charge", 3, "click", "disabled"], ["type", "button", 1, "counter-button", "secondary", "counter-charge", "min-[1101px]:hidden", 3, "click"], ["type", "button", 1, "counter-viewcart", "sticky", "top-24", "z-10", "mb-3", "w-full", "rounded-xl", "bg-primary-500", "px-4", "py-3", "text-sm", "font-semibold", "text-white", "shadow-lg", "min-[1101px]:hidden", 3, "click"], ["type", "button", 1, "counter-product", 3, "in-cart", "disabled"], ["type", "button", 1, "counter-product", 3, "click", "disabled"], [1, "counter-product-top"], ["aria-hidden", "true", 1, "counter-product-monogram"], [1, "counter-product-count"], [1, "counter-product-category"], [1, "inline-flex", "w-fit", "items-center", "gap-1", "rounded-lg", "bg-amber-100", "px-2", "py-1", "text-xs", "font-semibold", "text-amber-700", "dark:bg-amber-900/50", "dark:text-amber-300"], [1, "counter-product-price"], [3, "text-[#B81104]", "dark:text-red-400"], [1, "counter-product-price", 2, "font-size", "0.8rem", "color", "rgb(var(--p-500))"], [1, "counter-product-bottom"], ["type", "button", 1, "counter-button", "secondary", 2, "padding", "0.25rem 0.5rem", "font-size", "0.7rem", 3, "disabled"], ["aria-hidden", "true", 1, "counter-add"], [2, "text-decoration", "line-through", "font-size", "0.75em", "font-weight", "500", "opacity", "0.6"], [1, "inline-flex", "w-fit", "items-center", "rounded-md", "bg-rose-100", "px-1.5", "py-0.5", "text-[10px]", "font-bold", "text-rose-700", "dark:bg-rose-900/40", "dark:text-rose-300"], ["type", "button", 1, "counter-button", "secondary", 2, "padding", "0.25rem 0.5rem", "font-size", "0.7rem", 3, "click", "disabled"], ["type", "button", 1, "counter-button", "secondary", "counter-load-more", 3, "click"], ["type", "button", 1, "counter-button", "secondary", 3, "click", "disabled", "title"], ["x", "3", "y", "5", "width", "18", "height", "16", "rx", "3"], ["d", "M16 3v4M8 3v4M3 10h18"], ["type", "date", "aria-label", "Sale date", 3, "change", "max", "value", "disabled"], ["type", "button", "aria-label", "Cancel", 1, "counter-chip-x", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "aria-hidden", "true"], ["d", "M6 6l12 12M18 6L6 18"], ["type", "button", 1, "counter-chip", 3, "click", "disabled", "title"], [1, "counter-chip-label"], [1, "counter-chip-value"], ["role", "button", "tabindex", "0", "aria-label", "Reset to today", 1, "counter-chip-x"], ["role", "button", "tabindex", "0", "aria-label", "Reset to today", 1, "counter-chip-x", 3, "click", "keydown.enter"], ["type", "button", 1, "counter-chip", 3, "click", "disabled"], ["cx", "9", "cy", "8", "r", "4"], ["d", "M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"], ["formControlName", "name", "maxlength", "200", 3, "placeholder"], ["formControlName", "phone", "maxlength", "40", 3, "placeholder"], [1, "counter-new-customer-actions"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5", "aria-hidden", "true"], ["d", "M3 3h2l3 12h10l3-9H6M9 20h.01M18 20h.01"], [1, "counter-line-title"], [1, "ml-1", "inline-flex", "items-center", "rounded-md", "bg-amber-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-amber-700", "dark:bg-amber-900/40", "dark:text-amber-300"], ["type", "button", 1, "counter-remove", 3, "click", "disabled"], [2, "text-decoration", "line-through", "opacity", "0.6"], [1, "counter-line-bottom"], [1, "counter-stepper"], ["type", "button", 3, "click", "disabled"], ["type", "number", "min", "1", "step", "1", 3, "change", "value", "readonly"], [1, "counter-search", "counter-pending-search"], ["type", "search", "placeholder", "Search customer, reference, or product", 3, "input", "value"], [1, "mt-2", "block", 3, "total", "pageSize", "pageIndex"], [1, "counter-pending-table"], [1, "mt-2", "block", 3, "pageSizeChange", "pageIndexChange", "total", "pageSize", "pageIndex"], [1, "w-full", "border-collapse", "text-sm"], [1, "counter-status"], ["type", "button", 1, "cis-row-action", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "h-3.5", "w-3.5", "shrink-0"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M6 4l14 8-14 8V4z"], ["type", "button", 1, "cis-row-action", "cis-row-action-danger", 3, "disabled"], ["type", "button", 1, "cis-row-action", "cis-row-action-danger", 3, "click", "disabled"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"]], template: function CounterPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "header", 3)(2, "div")(3, "div", 4);
      \u0275\u0275text(4, "POINT OF SALE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h2", 5);
      \u0275\u0275text(6, "Counter");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "A clear workspace for every sale, every customer, every day.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "span", 6);
      \u0275\u0275element(10, "span");
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(12, CounterPage_Conditional_12_Template, 2, 1, "div", 7);
      \u0275\u0275elementStart(13, "section", 8)(14, "button", 9);
      \u0275\u0275listener("click", function CounterPage_Template_button_click_14_listener() {
        return ctx.openSale();
      });
      \u0275\u0275elementStart(15, "span", 10);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(16, "svg", 11);
      \u0275\u0275element(17, "path", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(18, "span")(19, "strong");
      \u0275\u0275text(20, "New Sale");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "small");
      \u0275\u0275text(22, "Browse products, build a cart, and checkout.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "span", 13);
      \u0275\u0275text(24, "\u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 14);
      \u0275\u0275conditionalCreate(26, CounterPage_Conditional_26_Template, 11, 1, "button", 15);
      \u0275\u0275conditionalCreate(27, CounterPage_Conditional_27_Template, 11, 1, "a", 16);
      \u0275\u0275conditionalCreate(28, CounterPage_Conditional_28_Template, 12, 6, "a", 17);
      \u0275\u0275conditionalCreate(29, CounterPage_Conditional_29_Template, 14, 4, "button", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "section", 19)(31, "div")(32, "span");
      \u0275\u0275text(33, "Held sales");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "strong");
      \u0275\u0275text(35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "small");
      \u0275\u0275text(37, "Ready to resume");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "div")(39, "span");
      \u0275\u0275text(40, "Pending value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "strong");
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "money");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "small");
      \u0275\u0275text(45, "Not yet included in completed sales");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "div")(47, "span");
      \u0275\u0275text(48, "Current cart");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "strong");
      \u0275\u0275text(50);
      \u0275\u0275elementStart(51, "small");
      \u0275\u0275text(52, "items");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "small");
      \u0275\u0275text(54);
      \u0275\u0275pipe(55, "money");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(56, CounterPage_Conditional_56_Template, 97, 47, "section", 20);
      \u0275\u0275conditionalCreate(57, CounterPage_Conditional_57_Template, 23, 9, "section", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "cis-modal", 22);
      \u0275\u0275listener("close", function CounterPage_Template_cis_modal_close_58_listener() {
        return !ctx.busy() && ctx.checkoutOpen.set(false);
      });
      \u0275\u0275elementStart(59, "div", 23)(60, "span");
      \u0275\u0275text(61, "Subtotal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "strong");
      \u0275\u0275text(63);
      \u0275\u0275pipe(64, "money");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "p");
      \u0275\u0275text(66);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(67, "label", 24)(68, "span");
      \u0275\u0275text(69);
      \u0275\u0275pipe(70, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(71, "input", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "div", 26)(73, "span");
      \u0275\u0275text(74);
      \u0275\u0275pipe(75, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "strong", 27);
      \u0275\u0275text(77);
      \u0275\u0275pipe(78, "money");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(79, "div", 28)(80, "label", 24)(81, "span");
      \u0275\u0275text(82);
      \u0275\u0275pipe(83, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "select", 29);
      \u0275\u0275listener("ngModelChange", function CounterPage_Template_select_ngModelChange_84_listener($event) {
        return ctx.paymentMethod.set($event);
      });
      \u0275\u0275elementStart(85, "option", 30);
      \u0275\u0275text(86, "Cash");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "option", 31);
      \u0275\u0275text(88, "M-Pesa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "option", 32);
      \u0275\u0275text(90, "Airtel Money");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(91, "option", 33);
      \u0275\u0275text(92, "Tigo-Pesa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "option", 34);
      \u0275\u0275text(94, "Card");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(95, "option", 35);
      \u0275\u0275text(96, "Bank");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "option", 36);
      \u0275\u0275text(98, "Other");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(99, "label", 24)(100, "span");
      \u0275\u0275text(101);
      \u0275\u0275pipe(102, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "input", 37);
      \u0275\u0275pipe(104, "number");
      \u0275\u0275listener("ngModelChange", function CounterPage_Template_input_ngModelChange_103_listener($event) {
        return ctx.amountReceived.set($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(105, CounterPage_Conditional_105_Template, 4, 6, "div", 38);
      \u0275\u0275conditionalCreate(106, CounterPage_Conditional_106_Template, 2, 1, "div", 7);
      \u0275\u0275conditionalCreate(107, CounterPage_Conditional_107_Template, 2, 0, "div", 39);
      \u0275\u0275elementStart(108, "p", 40);
      \u0275\u0275text(109, "Confirm that payment has been collected before completing this sale. This records the sale and deducts stock; it does not process an online payment.");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(110, CounterPage_Conditional_110_Template, 2, 1, "div", 7);
      \u0275\u0275elementStart(111, "div", 41)(112, "button", 42);
      \u0275\u0275listener("click", function CounterPage_Template_button_click_112_listener() {
        return ctx.checkoutOpen.set(false);
      });
      \u0275\u0275text(113, "Back to cart");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(114, "button", 43);
      \u0275\u0275listener("click", function CounterPage_Template_button_click_114_listener() {
        return ctx.completeSale();
      });
      \u0275\u0275text(115);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(116, "cis-modal", 44);
      \u0275\u0275listener("close", function CounterPage_Template_cis_modal_close_116_listener() {
        return !ctx.busy() && ctx.expenseOpen.set(false);
      });
      \u0275\u0275elementStart(117, "p", 40);
      \u0275\u0275text(118, "Record an expense against the correct category and payment method.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(119, "form", 45);
      \u0275\u0275listener("ngSubmit", function CounterPage_Template_form_ngSubmit_119_listener() {
        return ctx.saveExpense();
      });
      \u0275\u0275elementStart(120, "label");
      \u0275\u0275text(121, "Date");
      \u0275\u0275element(122, "input", 46);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(123, "label");
      \u0275\u0275text(124, "Category");
      \u0275\u0275elementStart(125, "select", 47)(126, "option", 48);
      \u0275\u0275text(127);
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(128, CounterPage_For_129_Template, 2, 2, "option", 49, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(130, "label");
      \u0275\u0275text(131, "Amount (TSH)");
      \u0275\u0275element(132, "input", 50);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(133, "label");
      \u0275\u0275text(134, "Payment method");
      \u0275\u0275elementStart(135, "select", 51)(136, "option", 30);
      \u0275\u0275text(137, "Cash");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(138, "option", 52);
      \u0275\u0275text(139, "M-Pesa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "option", 35);
      \u0275\u0275text(141, "Bank");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(142, "label");
      \u0275\u0275text(143, "Description ");
      \u0275\u0275elementStart(144, "small");
      \u0275\u0275text(145, "(optional)");
      \u0275\u0275elementEnd();
      \u0275\u0275element(146, "textarea", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(147, CounterPage_Conditional_147_Template, 5, 0, "p", 54);
      \u0275\u0275conditionalCreate(148, CounterPage_Conditional_148_Template, 2, 0, "p", 7);
      \u0275\u0275conditionalCreate(149, CounterPage_Conditional_149_Template, 2, 1, "p", 7);
      \u0275\u0275elementStart(150, "div", 41)(151, "button", 42);
      \u0275\u0275listener("click", function CounterPage_Template_button_click_151_listener() {
        return ctx.expenseOpen.set(false);
      });
      \u0275\u0275text(152, "Cancel");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(153, "button", 55);
      \u0275\u0275text(154);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(155, "cis-confirm-dialog", 56);
      \u0275\u0275listener("confirm", function CounterPage_Template_cis_confirm_dialog_confirm_155_listener() {
        return ctx.confirmDiscard();
      })("cancel", function CounterPage_Template_cis_confirm_dialog_cancel_155_listener() {
        return ctx.cancelDiscard();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(156, "cis-barcode-scanner", 57);
      \u0275\u0275listener("scanned", function CounterPage_Template_cis_barcode_scanner_scanned_156_listener($event) {
        return ctx.onScanned($event);
      })("close", function CounterPage_Template_cis_barcode_scanner_close_156_listener() {
        return ctx.scannerOpen.set(false);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "cis-confirm-dialog", 58);
      \u0275\u0275listener("confirm", function CounterPage_Template_cis_confirm_dialog_confirm_157_listener() {
        return ctx.cancelHeldCart();
      })("cancel", function CounterPage_Template_cis_confirm_dialog_cancel_157_listener() {
        return ctx.cancelTarget.set(null);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(158, "cis-modal", 59);
      \u0275\u0275pipe(159, "translate");
      \u0275\u0275listener("close", function CounterPage_Template_cis_modal_close_158_listener() {
        return ctx.findSaleOpen.set(false);
      });
      \u0275\u0275elementStart(160, "p", 40);
      \u0275\u0275text(161);
      \u0275\u0275pipe(162, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(163, "form", 60);
      \u0275\u0275listener("ngSubmit", function CounterPage_Template_form_ngSubmit_163_listener() {
        return ctx.findSale();
      });
      \u0275\u0275elementStart(164, "input", 61);
      \u0275\u0275listener("ngModelChange", function CounterPage_Template_input_ngModelChange_164_listener($event) {
        return ctx.findSaleQuery.set($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(165, CounterPage_Conditional_165_Template, 2, 1, "p", 7);
      \u0275\u0275elementStart(166, "div", 41)(167, "button", 62);
      \u0275\u0275listener("click", function CounterPage_Template_button_click_167_listener() {
        return ctx.findSaleOpen.set(false);
      });
      \u0275\u0275text(168);
      \u0275\u0275pipe(169, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(170, "button", 55);
      \u0275\u0275text(171);
      \u0275\u0275pipe(172, "translate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(173, "cis-return-dialog", 63);
      \u0275\u0275listener("close", function CounterPage_Template_cis_return_dialog_close_173_listener() {
        return ctx.returnOrderId.set(null);
      })("completed", function CounterPage_Template_cis_return_dialog_completed_173_listener($event) {
        return ctx.onReturnCompleted($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(174, "cis-receipt-dialog", 64);
      \u0275\u0275listener("close", function CounterPage_Template_cis_receipt_dialog_close_174_listener() {
        return ctx.receiptOpen.set(false);
      });
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275classProp("is-offline", !ctx.pwa.online());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.pwa.online() ? "Connected" : "Offline");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.actionError() && !ctx.checkoutOpen() ? 12 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy() || !ctx.canSell());
      \u0275\u0275advance(11);
      \u0275\u0275classProp("single", !ctx.perm.canView("SALES"));
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.expenseSuccess() ? 26 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.expenseSuccess() ? 27 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.perm.canView("SALES") ? 28 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.lastSale() ? 29 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.pending().length);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 70, ctx.pendingValue()));
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1("", ctx.itemCount(), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(55, 72, ctx.total()));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.workspaceOpen() ? 56 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.perm.canView("SALES") ? 57 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.checkoutOpen());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(64, 74, ctx.total()));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", ctx.itemCount(), " items \xB7 ", ctx.headerForm.controls.customer.value || "Walk-in customer");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(70, 76, "common.discount"), " (TSH)");
      \u0275\u0275advance(2);
      \u0275\u0275property("formControl", ctx.discountControl)("readonly", ctx.busy());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(75, 78, "common.totalToCollect"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(78, 80, ctx.payable()));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(83, 82, "customers.paymentMethod"));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngModel", ctx.paymentMethod())("disabled", ctx.busy());
      \u0275\u0275advance(17);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(102, 84, "customers.receivedAmount"), " (TSH)");
      \u0275\u0275advance(2);
      \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind2(104, 86, ctx.payable(), "1.0-0")))("ngModel", ctx.amountReceived())("readonly", ctx.busy());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.debtPreview() > 0 ? 105 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.discountError() ? 106 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.debtPreview() > 0 && !ctx.headerForm.controls.customerId.value ? 107 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.actionError() ? 110 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy());
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy() || !ctx.pwa.online() || !!ctx.discountError() || ctx.debtPreview() > 0 && !ctx.headerForm.controls.customerId.value);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.busy() ? "Completing\u2026" : "Payment received \xB7 Complete sale");
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.expenseOpen());
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.expenseForm);
      \u0275\u0275advance(3);
      \u0275\u0275property("readonly", ctx.busy());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.categoriesLoading() ? "Loading categories\u2026" : "Select an expense category");
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.categories());
      \u0275\u0275advance(4);
      \u0275\u0275property("readonly", ctx.busy());
      \u0275\u0275advance(14);
      \u0275\u0275property("readonly", ctx.busy());
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.categoriesLoading() && !ctx.categories().length ? 147 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.expenseForm.touched && ctx.expenseForm.invalid ? 148 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.expenseError() ? 149 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy());
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy() || ctx.categoriesLoading() || !ctx.categories().length || !ctx.pwa.online());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.busy() ? "Saving\u2026" : "Save expense");
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.discardTarget());
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.scannerOpen());
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.cancelTarget());
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.findSaleOpen())("title", \u0275\u0275pipeBind1(159, 89, "returns.findSale"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(162, 91, "returns.findSaleHint"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngModel", ctx.findSaleQuery());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.findSaleError() ? 165 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(169, 93, "common.cancel"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.findSaleBusy() || !ctx.findSaleQuery().trim());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.findSaleBusy() ? "\u2026" : \u0275\u0275pipeBind1(172, 95, "returns.findSale"));
      \u0275\u0275advance(2);
      \u0275\u0275property("open", ctx.returnOrderId() !== null)("salesOrderId", ctx.returnOrderId())("isAdmin", ctx.perm.isAdmin())("location", ctx.location.value.trim() || ctx.branchCtx.writeBranch());
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.receiptOpen())("order", ctx.receiptOrder());
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, NgForm, ReactiveFormsModule, FormControlDirective, FormGroupDirective, FormControlName, RouterLink, ModalComponent, ConfirmDialogComponent, BarcodeScannerComponent, RowActionsMenuComponent, PagerComponent, ReturnDialogComponent, ReceiptDialogComponent, CurrencyInputDirective, UpperCasePipe, DecimalPipe, DatePipe, MoneyPipe, TranslatePipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  color: var(--cis-text);\n}\n.counter-page[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 24px;\n}\nh2[_ngcontent-%COMP%]:not(.text-xl) {\n  font-size: 18px;\n  font-weight: 700;\n}\nh3[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\nsmall[_ngcontent-%COMP%], \n.counter-hint[_ngcontent-%COMP%], \n.counter-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.counter-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--cis-muted);\n  line-height: 1.6;\n}\n.counter-heading[_ngcontent-%COMP%], \n.counter-section-heading[_ngcontent-%COMP%], \n.counter-action[_ngcontent-%COMP%], \n.counter-product-top[_ngcontent-%COMP%], \n.counter-product-bottom[_ngcontent-%COMP%], \n.counter-line-title[_ngcontent-%COMP%], \n.counter-line-bottom[_ngcontent-%COMP%], \n.counter-total[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.counter-heading[_ngcontent-%COMP%], \n.counter-section-heading[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n}\n.counter-eyebrow[_ngcontent-%COMP%] {\n  color: var(--cis-primary);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.18em;\n}\n.counter-connection[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 8px 12px;\n  border-radius: 30px;\n  background: var(--cis-surface);\n  font-size: 12px;\n}\n.counter-connection[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #16a085;\n}\n.counter-connection.is-offline[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background: #d97706;\n}\n.counter-actions[_ngcontent-%COMP%], \n.counter-overview[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.counter-action-pair[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.counter-action-pair.single[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n}\n.counter-action-pair[_ngcontent-%COMP%]   .counter-action[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 18px;\n  text-decoration: none;\n  color: inherit;\n}\n.counter-action-pair[_ngcontent-%COMP%]   .counter-action-icon[_ngcontent-%COMP%] {\n  flex: 0 0 42px;\n  height: 42px;\n  border-radius: 12px;\n}\n.counter-action-pair[_ngcontent-%COMP%]   .counter-action-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n}\n.counter-action-pair[_ngcontent-%COMP%]   .counter-action[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.counter-action-pair[_ngcontent-%COMP%]   .counter-action[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  margin-top: 4px;\n}\n.counter-overview[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.counter-action[_ngcontent-%COMP%] {\n  justify-content: start;\n  padding: 24px;\n  border-radius: 22px;\n  text-align: left;\n}\n.sale-action[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      120deg,\n      rgb(var(--p-500)),\n      rgb(var(--p-700)));\n  color: white;\n}\n.sale-action[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: inherit;\n}\n.counter-panel[_ngcontent-%COMP%], \n.expense-action[_ngcontent-%COMP%], \n.viewsales-action[_ngcontent-%COMP%], \n.counter-overview[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%], \n.counter-product[_ngcontent-%COMP%] {\n  border: 1px solid var(--cis-border);\n  background: var(--cis-surface);\n}\n.counter-action-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  flex: 0 0 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.1411764706);\n}\n.expense-action[_ngcontent-%COMP%]   .counter-action-icon[_ngcontent-%COMP%], \n.viewsales-action[_ngcontent-%COMP%]   .counter-action-icon[_ngcontent-%COMP%], \n.counter-product-monogram[_ngcontent-%COMP%], \n.counter-count[_ngcontent-%COMP%], \n.counter-add[_ngcontent-%COMP%] {\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.viewsales-action.success-state[_ngcontent-%COMP%], \n.expense-action.success-state[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      120deg,\n      #ffc145,\n      #f0a21b);\n  border-color: transparent;\n  color: #1e293b;\n}\n.success-state[_ngcontent-%COMP%]   .counter-action-icon[_ngcontent-%COMP%] {\n  background: rgba(30, 41, 59, 0.0784313725);\n  color: #1e293b;\n}\n.counter-action-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n}\n.counter-action[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 21px;\n}\n.counter-action[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 6px;\n}\n.counter-arrow[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 24px;\n}\n.counter-overview[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  padding: 18px 22px;\n  border-radius: 18px;\n}\n.counter-overview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.counter-overview[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: var(--cis-muted);\n}\n.counter-overview[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin: 7px 0;\n  font-size: 23px;\n  font-weight: 800;\n}\n.counter-overview[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: inline;\n}\n.counter-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: 22px;\n  border-radius: 20px;\n}\n.counter-workspace[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 350px;\n  gap: 20px;\n  align-items: start;\n}\n.counter-button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 44px;\n  padding: 10px 15px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.counter-button.primary[_ngcontent-%COMP%] {\n  color: white;\n  background: var(--cis-primary);\n}\n.counter-button.primary[_ngcontent-%COMP%]:not(:disabled):hover {\n  background: #4d3da4;\n}\n.counter-button.secondary[_ngcontent-%COMP%] {\n  background: var(--cis-page);\n  color: var(--cis-primary-strong);\n  border: 1px solid var(--cis-border);\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.counter-catalog-tools[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 20px 0 14px;\n}\n.counter-search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1;\n  min-width: 160px;\n  padding: 0 12px;\n  border: 1px solid var(--cis-border);\n  border-radius: 12px;\n  background: var(--cis-page);\n}\n.counter-search[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.counter-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  min-height: 44px;\n  border: 0;\n  background: transparent;\n  font-size: 13px;\n}\n.counter-location[_ngcontent-%COMP%] {\n  width: 105px;\n  font-size: 10px;\n}\n.counter-category-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 7px;\n  overflow-x: auto;\n  padding-bottom: 16px;\n}\n.counter-category-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 8px 12px;\n  border-radius: 9px;\n  font-size: 11px;\n  background: var(--cis-page);\n}\n.counter-category-tabs[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%] {\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.counter-product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));\n  gap: 12px;\n}\n.counter-product[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 7px;\n  padding: 14px;\n  border-radius: 16px;\n  text-align: left;\n}\n.counter-product.in-cart[_ngcontent-%COMP%], \n.counter-product[_ngcontent-%COMP%]:not(:disabled):hover {\n  border-color: var(--cis-primary);\n  background: var(--cis-page);\n}\n.counter-product[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.counter-product[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.counter-product-top[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.counter-product-monogram[_ngcontent-%COMP%] {\n  display: grid;\n  width: 42px;\n  height: 42px;\n  place-items: center;\n  border-radius: 12px;\n  font-weight: 800;\n}\n.counter-product-count[_ngcontent-%COMP%] {\n  font-size: 9px;\n}\n.counter-product-price[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 6px;\n  font-weight: 800;\n  font-size: 13px;\n}\n.counter-product-bottom[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.counter-product[_ngcontent-%COMP%]   .out-of-stock[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.counter-add[_ngcontent-%COMP%], \n.counter-count[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  min-width: 28px;\n  min-height: 28px;\n  border-radius: 8px;\n  padding: 3px;\n}\n.counter-load-more[_ngcontent-%COMP%], \n.counter-charge[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 12px;\n}\n.counter-cart[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 20px;\n}\n.counter-customer-form[_ngcontent-%COMP%], \n.counter-expense-form[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 13px;\n  margin-top: 18px;\n}\n.counter-customer-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.counter-expense-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--cis-muted);\n}\ninput[_ngcontent-%COMP%]:not([type=search]), \nselect[_ngcontent-%COMP%], \ntextarea[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 44px;\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  padding: 9px 11px;\n  background: var(--cis-page);\n  color: var(--cis-text);\n  font-size: 13px;\n}\n.counter-cart-lines[_ngcontent-%COMP%] {\n  max-height: 420px;\n  overflow-y: auto;\n  margin-top: 16px;\n}\n.counter-cart-line[_ngcontent-%COMP%] {\n  padding: 15px 0;\n  border-top: 1px solid var(--cis-border);\n}\n.counter-cart-line[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.counter-line-title[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n.counter-remove[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 36px;\n  height: 36px;\n  font-size: 21px;\n}\n.counter-line-bottom[_ngcontent-%COMP%] {\n  margin-top: 10px;\n}\n.counter-stepper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.counter-stepper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 34px;\n  min-height: 40px;\n  background: var(--cis-page);\n}\n.counter-stepper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 48px;\n  border: 0;\n  border-radius: 0;\n  padding: 4px;\n  text-align: center;\n  appearance: textfield;\n}\n.counter-stepper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-inner-spin-button {\n  appearance: none;\n}\n.counter-cart-footer[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  border-top: 1px dashed var(--cis-border);\n  padding-top: 18px;\n}\n.counter-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--cis-primary-strong);\n}\n.counter-hint[_ngcontent-%COMP%] {\n  margin: 10px 0;\n}\n.counter-notice[_ngcontent-%COMP%] {\n  padding: 12px 15px;\n  border-radius: 12px;\n  font-size: 12px;\n  line-height: 1.6;\n  margin: 10px 0;\n}\n.counter-notice[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  text-decoration: underline;\n}\n.counter-notice.success[_ngcontent-%COMP%] {\n  background: #e7f7ef;\n  color: #166747;\n}\n.counter-notice.error[_ngcontent-%COMP%] {\n  background: #fff0f0;\n  color: #a12b35;\n}\n.counter-notice.warning[_ngcontent-%COMP%], \n.counter-status[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #875508;\n}\n.counter-empty[_ngcontent-%COMP%] {\n  padding: 36px 18px;\n  text-align: center;\n  color: var(--cis-muted);\n  font-size: 13px;\n}\n.counter-empty[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  margin: 0 auto 15px;\n}\n.counter-pending-search[_ngcontent-%COMP%] {\n  max-width: 440px;\n  margin: 20px 0;\n}\n.counter-pending-table[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border-radius: 12px;\n}\n.counter-pending-table[_ngcontent-%COMP%]   :is(th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]) {\n  padding: 13px 14px;\n  text-align: left;\n  font-size: 12px;\n}\n.counter-pending-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--cis-border);\n}\n.counter-pending-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n.counter-status[_ngcontent-%COMP%] {\n  display: inline-block;\n  border-radius: 20px;\n  padding: 4px 10px;\n  font-size: 10px;\n  white-space: nowrap;\n}\n.counter-row-actions[_ngcontent-%COMP%], \n.counter-modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.counter-modal-actions[_ngcontent-%COMP%] {\n  margin-top: 22px;\n  flex-wrap: wrap;\n}\n.counter-checkout-summary[_ngcontent-%COMP%] {\n  padding: 22px;\n  border-radius: 16px;\n  background: var(--cis-primary-soft);\n  text-align: center;\n  color: var(--cis-primary-strong);\n}\n.counter-checkout-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 30px;\n  font-weight: 800;\n  margin: 8px 0;\n}\n.counter-checkout-summary.payable[_ngcontent-%COMP%] {\n  margin-top: 14px;\n}\n.counter-discount[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 6px;\n  margin-top: 14px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--cis-muted);\n}\n.counter-discount[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.counter-discount[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  border: 1px solid var(--cis-border);\n  border-radius: 12px;\n  padding: 10px 14px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--cis-ink);\n  background: var(--cis-card, #fff);\n  outline: none;\n}\n.counter-discount[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.counter-discount[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  border-color: var(--cis-primary);\n}\n.counter-payment-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.counter-link[_ngcontent-%COMP%] {\n  color: var(--cis-primary);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: underline;\n  background: none;\n  border: 0;\n  padding: 0;\n  cursor: pointer;\n}\n.counter-new-customer[_ngcontent-%COMP%] {\n  margin: 4px 0 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.counter-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--cis-border);\n  border-radius: 999px;\n  background: var(--cis-surface);\n  color: var(--cis-ink);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n  transition:\n    border-color 0.18s ease,\n    background 0.18s ease,\n    box-shadow 0.18s ease,\n    transform 0.12s ease;\n}\n.counter-chip[_ngcontent-%COMP%]    > svg[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  flex: none;\n  color: var(--cis-primary);\n}\n.counter-chip[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--cis-primary);\n  background: var(--cis-primary-soft);\n  box-shadow: 0 4px 12px rgba(var(--p-500-rgb, 93, 75, 191), 0.16);\n}\n.counter-chip[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.97);\n}\n.counter-chip[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--cis-primary);\n  outline-offset: 2px;\n}\n.counter-chip[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.counter-chip-label[_ngcontent-%COMP%] {\n  letter-spacing: 0.01em;\n}\n.counter-chip-value[_ngcontent-%COMP%] {\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.counter-chip.backdated[_ngcontent-%COMP%] {\n  border-color: #f59e0b;\n  background: #fffbeb;\n}\n.counter-chip.backdated[_ngcontent-%COMP%]    > svg[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.counter-chip.backdated[_ngcontent-%COMP%]   .counter-chip-value[_ngcontent-%COMP%] {\n  background: #fde68a;\n  color: #92400e;\n}\n.counter-chip-x[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 20px;\n  height: 20px;\n  margin-right: -6px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--cis-muted);\n  cursor: pointer;\n}\n.counter-chip-x[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 11px;\n  height: 11px;\n}\n.counter-chip-x[_ngcontent-%COMP%]:hover {\n  background: rgba(15, 23, 42, 0.08);\n  color: var(--cis-ink);\n}\n.counter-chip.editing[_ngcontent-%COMP%] {\n  cursor: default;\n  border-color: var(--cis-primary);\n  box-shadow: 0 0 0 3px rgba(var(--p-500-rgb, 93, 75, 191), 0.15);\n}\n.counter-chip.editing[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--cis-ink);\n  font-size: 12px;\n  font-weight: 600;\n  font-family: inherit;\n}\n.dark[_nghost-%COMP%]   .counter-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .counter-chip[_ngcontent-%COMP%] {\n  box-shadow: none;\n}\n.dark[_nghost-%COMP%]   .counter-chip.backdated[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .counter-chip.backdated[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n}\n.dark[_nghost-%COMP%]   .counter-chip.backdated[_ngcontent-%COMP%]   .counter-chip-value[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .counter-chip.backdated[_ngcontent-%COMP%]   .counter-chip-value[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.25);\n  color: #fcd34d;\n}\n.dark[_nghost-%COMP%]   .counter-chip.editing[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .counter-chip.editing[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.counter-new-customer-form[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 8px;\n  margin: 8px 0;\n  padding: 12px;\n  border: 1px dashed var(--cis-border);\n  border-radius: 12px;\n}\n.counter-new-customer-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  padding: 9px 12px;\n  font-size: 13px;\n  color: var(--cis-ink);\n  background: var(--cis-card, #fff);\n  outline: none;\n}\n.counter-new-customer-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--cis-primary);\n}\n.counter-new-customer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n@media (max-width: 767px) {\n  .counter-payment-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 1100px) {\n  .counter-workspace[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .counter-cart[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n@media (max-width: 767px) {\n  .counter-actions[_ngcontent-%COMP%], \n   .counter-overview[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 10px;\n  }\n  .counter-action[_ngcontent-%COMP%], \n   .counter-panel[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .counter-product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .counter-product[_ngcontent-%COMP%] {\n    padding: 11px;\n  }\n  .counter-catalog-tools[_ngcontent-%COMP%]   .counter-search[_ngcontent-%COMP%] {\n    flex-basis: 100%;\n  }\n  .counter-location[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n  .counter-cart-lines[_ngcontent-%COMP%] {\n    max-height: none;\n  }\n  .counter-modal-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .counter-modal-actions[_ngcontent-%COMP%]   .counter-button[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .counter-pending-search[_ngcontent-%COMP%] {\n    min-width: 0;\n  }\n  input[_ngcontent-%COMP%], \n   select[_ngcontent-%COMP%], \n   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n@media (max-width: 767px) {\n  .counter-page[_ngcontent-%COMP%] {\n    gap: 14px;\n  }\n  .counter-heading[_ngcontent-%COMP%] {\n    padding: 20px;\n    border-radius: 24px;\n    background:\n      linear-gradient(\n        135deg,\n        rgb(var(--p-700)),\n        rgb(var(--p-500)) 55%,\n        rgb(var(--p-400)));\n    color: #fff;\n    box-shadow: 0 16px 32px rgba(var(--cis-primary-rgb), 0.28);\n  }\n  .counter-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n   .counter-eyebrow[_ngcontent-%COMP%] {\n    color: rgba(255, 255, 255, 0.8);\n  }\n  .counter-connection[_ngcontent-%COMP%] {\n    background: rgba(255, 255, 255, 0.16);\n    color: #fff;\n  }\n  .sale-action[_ngcontent-%COMP%] {\n    border-radius: 22px;\n    box-shadow: 0 14px 28px rgba(var(--cis-primary-rgb), 0.3);\n  }\n  .counter-action-pair[_ngcontent-%COMP%], \n   .counter-action-pair.single[_ngcontent-%COMP%] {\n    grid-template-columns: none;\n    grid-auto-flow: column;\n    grid-auto-columns: minmax(0, 1fr);\n    gap: 10px;\n  }\n  .counter-action-pair[_ngcontent-%COMP%]   .counter-action[_ngcontent-%COMP%] {\n    flex-direction: column;\n    justify-content: center;\n    gap: 8px;\n    padding: 14px 6px;\n    text-align: center;\n  }\n  .counter-action-pair[_ngcontent-%COMP%]   .counter-action[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 12px;\n    overflow-wrap: anywhere;\n  }\n  .counter-action-pair[_ngcontent-%COMP%]   .counter-action[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \n   .counter-action-pair[_ngcontent-%COMP%]   .counter-arrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .counter-action[_ngcontent-%COMP%]:active, \n   .counter-product[_ngcontent-%COMP%]:active {\n    transform: scale(0.97);\n  }\n  .counter-overview[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .counter-overview[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    padding: 12px 10px;\n    border-radius: 16px;\n  }\n  .counter-overview[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    margin: 4px 0;\n    font-size: 15px;\n    overflow-wrap: anywhere;\n  }\n  .counter-overview[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:not(:last-child)    > small[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .counter-panel[_ngcontent-%COMP%] {\n    border-radius: 22px;\n  }\n  .counter-search[_ngcontent-%COMP%] {\n    border-radius: 14px;\n  }\n  .counter-category-tabs[_ngcontent-%COMP%] {\n    scrollbar-width: none;\n  }\n  .counter-category-tabs[_ngcontent-%COMP%]::-webkit-scrollbar {\n    display: none;\n  }\n  .counter-category-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    padding: 9px 15px;\n    border-radius: 999px;\n    font-size: 12px;\n    font-weight: 600;\n  }\n  .counter-category-tabs[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%] {\n    background: rgb(var(--p-500));\n    color: #fff;\n  }\n  .counter-product[_ngcontent-%COMP%] {\n    border-radius: 18px;\n  }\n  .counter-catalog[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n  }\n  .counter-catalog[_ngcontent-%COMP%]   .counter-viewcart[_ngcontent-%COMP%] {\n    order: 99;\n    top: auto;\n    bottom: calc(122px + env(safe-area-inset-bottom));\n    margin: 12px 0 0;\n    border-radius: 999px;\n    box-shadow: 0 12px 26px rgba(var(--cis-primary-rgb), 0.4);\n  }\n  .counter-cart-line[_ngcontent-%COMP%] {\n    margin-top: 8px;\n    padding: 12px;\n    border: 1px solid var(--cis-border);\n    border-radius: 14px;\n    background: var(--cis-page);\n  }\n  .counter-charge[_ngcontent-%COMP%] {\n    min-height: 50px;\n    border-radius: 16px;\n    font-size: 14px;\n  }\n  .counter-charge.primary[_ngcontent-%COMP%] {\n    background:\n      linear-gradient(\n        135deg,\n        rgb(var(--p-500)),\n        rgb(var(--p-700)));\n  }\n}\n/*# sourceMappingURL=counter.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CounterPage, [{
    type: Component,
    args: [{ selector: "cis-counter-page", standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink, MoneyPipe, ModalComponent, ConfirmDialogComponent, BarcodeScannerComponent, RowActionsMenuComponent, PagerComponent, TranslatePipe, ReturnDialogComponent, ReceiptDialogComponent, CurrencyInputDirective], template: `<div class="counter-page">
  <header class="counter-heading">
    <div>
      <div class="counter-eyebrow">POINT OF SALE</div>
      <h2 class="text-xl">Counter</h2>
      <p>A clear workspace for every sale, every customer, every day.</p>
    </div>
    <span class="counter-connection" [class.is-offline]="!pwa.online()"><span></span>{{ pwa.online() ? 'Connected' : 'Offline' }}</span>
  </header>

  @if (actionError() && !checkoutOpen()) {
    <div class="counter-notice error" role="alert">{{ actionError() }}</div>
  }

  <section class="counter-actions" aria-label="Counter actions">
    <button class="counter-action sale-action" type="button" data-counter-action="sale" (click)="openSale()" [disabled]="busy() || !canSell()">
      <span class="counter-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 3h2l3 12h10l3-9H6M9 20h.01M18 20h.01M12 8h5m-2.5-2.5v5" /></svg></span>
      <span><strong>New Sale</strong><small>Browse products, build a cart, and checkout.</small></span>
      <span class="counter-arrow" aria-hidden="true">\u2192</span>
    </button>
    <div class="counter-action-pair" [class.single]="!perm.canView('SALES')">
      @if (!expenseSuccess()) {
        <button class="counter-action expense-action" type="button" data-counter-action="expense" (click)="openExpense()" [disabled]="busy() || !canExpense()">
          <span class="counter-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 7h6M9 11h6M9 15h3" /></svg></span>
          <span><strong>New Expenses</strong><small>Record an expense without leaving the counter.</small></span>
          <span class="counter-arrow" aria-hidden="true">\u2192</span>
        </button>
      }
      @if (expenseSuccess()) {
        <a class="counter-action expense-action success-state" routerLink="/expenses" role="status">
          <span class="counter-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg></span>
          <span><strong>{{ expenseSuccess() }}</strong><small>Tap here to open the expenses page.</small></span>
          <span class="counter-arrow" aria-hidden="true">\u2192</span>
        </a>
      }
      @if (perm.canView('SALES')) {
        <a class="counter-action viewsales-action" [class.success-state]="!!success()" routerLink="/sales" role="status">
          <span class="counter-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">@if (success()) {
            <path d="m5 13 4 4L19 7" />
            }@if (!success()) {
            <ng-container><path d="M12 8c-1.5 0-3 .5-3 2s1.5 2 3 2 3 .5 3 2-1.5 2-3 2" /><path d="M12 6v2m0 10v2" /><path d="M20 12a8 8 0 11-16 0 8 8 0 0116 0z" /></ng-container>
          }</svg></span>
          <span><strong>{{ success() || 'View Sales' }}</strong><small>{{ success() ? 'Tap here to open the sales page.' : 'See all sales, customers and debts.' }}</small></span>
          <span class="counter-arrow" aria-hidden="true">\u2192</span>
        </a>
      }
      @if (lastSale()) {
        <button
          class="counter-action"
          type="button"
          (click)="printLastSale()"
          >
          <span class="counter-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V4a1 1 0 011-1h10a1 1 0 011 1v5" /><path stroke-linecap="round" stroke-linejoin="round" d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><rect x="6" y="14" width="12" height="7" rx="1" /></svg></span>
          <span><strong>{{ 'sales.printReceipt' | translate }}</strong><small>{{ lastSale()?.referenceNumber || '#' + lastSale()?.id }}</small></span>
          <span class="counter-arrow" aria-hidden="true">\u2192</span>
        </button>
      }
    </div>
  </section>

  <section class="counter-overview" aria-label="Counter overview">
    <div><span>Held sales</span><strong>{{ pending().length }}</strong><small>Ready to resume</small></div>
    <div><span>Pending value</span><strong>{{ pendingValue() | money }}</strong><small>Not yet included in completed sales</small></div>
    <div><span>Current cart</span><strong>{{ itemCount() }} <small>items</small></strong><small>{{ total() | money }}</small></div>
  </section>

  @if (workspaceOpen()) {
    <section #saleWorkspace class="counter-workspace scroll-mt-28" aria-label="New sale workspace">
      <div class="counter-catalog counter-panel">
        <div class="counter-section-heading">
          <div><h2>Choose products</h2><p>Prices come from your product settings.</p></div>
          <button type="button" class="counter-button secondary" (click)="closeSale()" [disabled]="busy()">Close</button>
        </div>
        <div class="counter-catalog-tools">
          <label class="counter-search"><span class="sr-only">Search products</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input type="search" placeholder="Search name, SKU, barcode, or brand" [value]="search()" (input)="setSearch($any($event.target).value)" (keydown.enter)="onSearchEnter(); $event.preventDefault()" /></label>
          <label class="counter-location">{{ 'common.branch' | translate }}<select [formControl]="location" [disabled]="lines().length > 0 || busy() || branchCtx.locked()" (change)="changeLocation()" aria-label="Branch">@for (b of branchCtx.options(); track b) {
            <option [value]="b.code">{{ b.name }} ({{ b.code }})</option>
          }</select></label>
          <button type="button" class="counter-button secondary" (click)="scannerOpen.set(true)" [disabled]="busy()">Scan</button>
          <button type="button" class="counter-button secondary" (click)="loadProducts()" [disabled]="catalogLoading() || busy()">Refresh</button>
        </div>
        <div class="counter-category-tabs" aria-label="Product category">
          <button type="button" [class.selected]="!category()" (click)="category.set(''); visibleLimit.set(36)">All products</button>
          @for (name of productCategories(); track name) {
            <button type="button" [class.selected]="category() === name" (click)="category.set(name); visibleLimit.set(36)">{{ name }}</button>
          }
        </div>
        @if (catalogError()) {
          <div class="counter-notice error" role="alert">{{ catalogError() }}</div>
        }
        @if (catalogLoading()) {
          <div class="counter-empty" role="status">Loading your product catalog\u2026</div>
        }
        @if (lines().length) {
          <button type="button" class="counter-viewcart sticky top-24 z-10 mb-3 w-full rounded-xl bg-primary-500 px-4 py-3 text-sm font-semibold text-white shadow-lg min-[1101px]:hidden" (click)="viewCart(cartPanel)">View cart ({{ itemCount() }}) \xB7 {{ total() | money }}</button>
        }
        @if (!catalogLoading()) {
          <div class="counter-product-grid">
            @for (product of visibleProducts(); track product) {
              <button type="button" class="counter-product" [class.in-cart]="quantityByProduct().has(product.id)" [disabled]="!canAdd(product)" (click)="addProduct(product)" [attr.aria-label]="'Add ' + product.name + ' to cart'">
                <span class="counter-product-top"><span class="counter-product-monogram" aria-hidden="true">{{ product.name.slice(0, 2) | uppercase }}</span>@if (quantityByProduct().get(product.id); as count) {
                <span class="counter-product-count">{{ count }} in cart</span>
              }</span>
              <small class="counter-product-category">{{ product.category || 'Uncategorized' }}</small>
              <strong>{{ product.name }}</strong>
              <small>{{ product.sku }}@if (product.brand) {
                <span> \xB7 {{ product.brand }}</span>
              }</small>
              @if (product.expiryDate) {
                <span class="inline-flex w-fit items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
                  {{ 'common.expiry' | translate }}: {{ product.expiryDate }}
                </span>
              }
              @if (product.discountedPrice !== null) {
                <span class="counter-product-price">
                  <span style="text-decoration: line-through; font-size: 0.75em; font-weight: 500; opacity: 0.6;">{{ product.sellingPrice | money }}</span>
                  {{ product.discountedPrice | money }}
                </span>
                @if (product.discountName) {
                  <span class="inline-flex w-fit items-center rounded-md bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">{{ product.discountName }}</span>
                }
              } @else {
                <span class="counter-product-price">{{ product.sellingPrice === null ? 'Price not set' : (product.sellingPrice | money) }}</span>
              }
              @if (product.daysToExpiry !== null) {
                <small [class.text-[#B81104]]="product.daysToExpiry <= 7" [class.dark:text-red-400]="product.daysToExpiry <= 7">
                  {{ 'common.expiresIn' | translate }} {{ product.daysToExpiry }} {{ 'common.days' | translate }}
                </small>
              }
              @if (product.suggestedSellingPrice !== null) {
                <span class="counter-product-price" style="font-size: 0.8rem; color: rgb(var(--p-500));">
                  {{ 'common.suggested' | translate }} {{ product.suggestedSellingPrice | money }}
                </span>
              }
              <span class="counter-product-bottom">
                <small [class.out-of-stock]="product.availableQuantity === 0">{{ product.availableQuantity > 0 ? product.availableQuantity + ' available' : 'Out of stock' }}</small>
                @if (product.suggestedSellingPrice !== null) {
                  <button type="button" class="counter-button secondary" style="padding: 0.25rem 0.5rem; font-size: 0.7rem;" (click)="addProduct(product, true); $event.stopPropagation()" [disabled]="!canAddDiscounted(product)">Add {{ product.suggestedSellingPrice | money }}</button>
                }
                <span class="counter-add" aria-hidden="true">+</span>
              </span>
            </button>
          }
        </div>
      }
      @if (!catalogLoading() && !catalogError() && !filteredProducts().length) {
        <div class="counter-empty"><h3>No products found</h3><p>Try another search or category.</p></div>
      }
      @if (filteredProducts().length > visibleLimit()) {
        <button type="button" class="counter-button secondary counter-load-more" (click)="visibleLimit.set(visibleLimit() + 36)">Show more products ({{ filteredProducts().length - visibleLimit() }} remaining)</button>
      }
    </div>
    <aside #cartPanel class="counter-cart counter-panel scroll-mt-28" aria-label="Sales cart">
      <div class="counter-section-heading"><div><h2>Sales cart</h2><p>{{ cartVersion() === null ? 'New transaction' : 'Resumed held sale' }}</p></div><div class="flex items-center gap-2">@if (canReturn()) {
      <button type="button" class="counter-button secondary" (click)="openFindSale()" [disabled]="busy()" title="{{ 'returns.action' | translate }}">\u21A9 {{ 'returns.tabReturn' | translate }}</button>
      }<span class="counter-count">{{ itemCount() }}</span></div></div>
      <form class="counter-customer-form" [formGroup]="headerForm">
        <label>
          {{ 'common.customer' | translate }} <small>(optional \u2014 {{ 'customers.walkIn' | translate }} if empty)</small>
          <select formControlName="customerId" [disabled]="busy()">
            <option [ngValue]="null">{{ 'customers.walkIn' | translate }}</option>
            @for (c of customers(); track c) {
              <option [ngValue]="c.id">{{ c.name }}@if (c.phone) {
                <span> \xB7 {{ c.phone }}</span>
              }</option>
            }
          </select>
        </label>
        @if (customerDebt() != null && headerForm.controls.customerId.value) {
          <div class="counter-notice warning" role="status">
            {{ customerName(headerForm.controls.customerId.value) }} \xB7 {{ 'customers.debt' | translate }}: {{ customerDebt() | money }}
          </div>
        }
        <div class="counter-new-customer">
          @if (saleDateOpen()) {
            <div class="counter-chip editing">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
              <input type="date" [max]="todayIso" [value]="saleDate() || todayIso" (change)="setSaleDate($any($event.target).value)" [disabled]="busy()" aria-label="Sale date" />
              <button type="button" class="counter-chip-x" (click)="saleDateOpen.set(false)" aria-label="Cancel">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
          } @else {
            <button type="button" class="counter-chip" [class.backdated]="saleDate()" (click)="saleDateOpen.set(true)" [disabled]="busy()" [title]="'counter.changeDate' | translate">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
              <span class="counter-chip-label">{{ 'counter.changeDate' | translate }}</span>
              <span class="counter-chip-value">{{ saleDate() ? (saleDate() | date: 'dd MMM yyyy') : ('counter.today' | translate) }}</span>
              @if (saleDate()) {
                <span class="counter-chip-x" role="button" tabindex="0" (click)="$event.stopPropagation(); setSaleDate('')" (keydown.enter)="$event.stopPropagation(); setSaleDate('')" aria-label="Reset to today">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </span>
              }
            </button>
          }
          @if (!newCustomerOpen()) {
            <button type="button" class="counter-chip" (click)="newCustomerOpen.set(true)" [disabled]="busy()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" /></svg>
              <span class="counter-chip-label">{{ 'counter.newCustomer' | translate }}</span>
            </button>
          }
        </div>
        <label>Reference <small>(optional \u2014 auto)</small><input formControlName="referenceNumber" maxlength="120" placeholder="Auto (e.g. 201026-0001)" [readonly]="busy()" /></label>
      </form>
      @if (newCustomerOpen()) {
        <div class="counter-new-customer-form" [formGroup]="newCustomerForm">
          <input formControlName="name" maxlength="200" placeholder="{{ 'customers.name' | translate }} *" />
          <input formControlName="phone" maxlength="40" placeholder="{{ 'customers.phone' | translate }}" />
          <div class="counter-new-customer-actions">
            <button type="button" class="counter-button secondary" (click)="newCustomerOpen.set(false)" [disabled]="newCustomerBusy()">{{ 'common.cancel' | translate }}</button>
            <button type="button" class="counter-button primary" (click)="createCustomerInline()" [disabled]="newCustomerBusy() || newCustomerForm.invalid">{{ newCustomerBusy() ? '\u2026' : ('customers.createInline' | translate) }}</button>
          </div>
        </div>
      }
      @if (!lines().length) {
        <div class="counter-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3h2l3 12h10l3-9H6M9 20h.01M18 20h.01" /></svg><h3>Your cart is ready</h3><p>Select a product to start this sale.</p></div>
      }
      <div class="counter-cart-lines">
        @for (line of lines(); track line) {
          <article class="counter-cart-line">
            <div class="counter-line-title"><div><strong>{{ line.productName }}</strong><small>{{ line.sku }} \xB7 {{ line.location }}@if (line.expiryDate) {
            <span class="ml-1 inline-flex items-center rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">{{ 'common.expiry' | translate }}: {{ line.expiryDate }}</span>
            }</small></div><button type="button" class="counter-remove" [attr.aria-label]="'Remove ' + line.productName" (click)="removeProduct(line.productId)" [disabled]="busy()">\xD7</button></div>
            <small>@if (line.originalPrice) {<span style="text-decoration: line-through; opacity: 0.6;">{{ line.originalPrice | money }}</span> }{{ line.unitPrice | money }} each</small>
            <div class="counter-line-bottom"><div class="counter-stepper"><button type="button" [attr.aria-label]="'Decrease ' + line.productName + ' quantity'" (click)="setQuantity(line.productId, line.quantity - 1)" [disabled]="busy() || line.quantity <= 1">\u2212</button><input type="number" min="1" step="1" [value]="line.quantity" [readonly]="busy()" (change)="setQuantity(line.productId, $any($event.target).value)" [attr.aria-label]="line.productName + ' quantity'" /><button type="button" [attr.aria-label]="'Increase ' + line.productName + ' quantity'" (click)="setQuantity(line.productId, line.quantity + 1)" [disabled]="busy()">+</button></div><strong>{{ line.quantity * line.unitPrice | money }}</strong></div>
          </article>
        }
      </div>
      <div class="counter-cart-footer">
        @if (stockIssues() && lines().length && !catalogLoading()) {
          <div class="counter-notice warning">Some items no longer have enough stock. Adjust quantities or hold this cart.</div>
        }
        <div class="counter-total"><span>Total to charge</span><strong aria-live="polite">{{ total() | money }}</strong></div>
        <p class="counter-hint">Stock is checked again at checkout. Held carts do not reserve stock.</p>
        <button type="button" class="counter-button primary counter-charge" (click)="saveCart(true)" [disabled]="busy() || !lines().length || !pwa.online() || stockIssues() || catalogLoading() || !!catalogError()">{{ busy() ? 'Please wait\u2026' : 'Charge ' + (total() | money) }}</button>
        <button type="button" class="counter-button secondary counter-charge" (click)="saveCart()" [disabled]="busy() || !lines().length || !pwa.online()">Hold sale for later</button>
        <button type="button" class="counter-button secondary counter-charge min-[1101px]:hidden" (click)="viewProducts(saleWorkspace)">Back to products</button>
      </div>
    </aside>
  </section>
}

@if (perm.canView('SALES')) {
  <section class="counter-panel counter-pending" aria-label="Pending sales">
    <div class="counter-section-heading"><div><h2>Pending sales <span class="counter-count">{{ pending().length }}</span></h2><p>Held carts from all cashiers. Resume a sale when the customer is ready.</p></div><button type="button" class="counter-button secondary" (click)="loadPending()" [disabled]="pendingLoading() || busy()">{{ pendingLoading() ? 'Refreshing\u2026' : 'Refresh list' }}</button></div>
    <label class="counter-search counter-pending-search"><span class="sr-only">Search pending sales</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input type="search" placeholder="Search customer, reference, or product" [value]="pendingSearch()" (input)="pendingSearch.set($any($event.target).value)" /></label>
    @if (pendingError()) {
      <div class="counter-notice error" role="alert">{{ pendingError() }}</div>
    }
    @if (pendingLoading() && !pending().length) {
      <div class="counter-empty" role="status">Loading pending sales\u2026</div>
    }
    @if (filteredPending().length) {
      <cis-pager class="mt-2 block" [total]="filteredPending().length" [(pageSize)]="pendingPageSize" [(pageIndex)]="pendingPageIndex" />
    }
    @if (filteredPending().length) {
      <div class="counter-pending-table">
        <table class="w-full border-collapse text-sm">
          <thead><tr><th>Sale / customer</th><th>Items</th><th>Last saved</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>@for (cart of displayedPending(); track cart) {
            <tr>
              <td><div><strong>{{ cart.customer || 'Walk-in customer' }}</strong><small>{{ cart.referenceNumber || '#' + cart.id.slice(0, 8) }}</small></div></td>
              <td><span>{{ cart.lines.length }} products</span></td>
              <td><span>{{ cart.updatedAt | date:'dd MMM, HH:mm' }}</span></td>
              <td><strong>{{ cart.total | money }}</strong></td>
              <td><span class="counter-status">On hold</span></td>
              <td><cis-row-actions><button type="button" class="cis-row-action" (click)="openSale(cart)" [disabled]="busy() || !canSell()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 4l14 8-14 8V4z" /></svg>Resume</button>@if (canDeleteCarts()) {
              <button type="button" class="cis-row-action cis-row-action-danger" (click)="cancelTarget.set(cart)" [disabled]="busy()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Cancel</button>
            }</cis-row-actions></td>
          </tr>
        }</tbody>
      </table>
    </div>
  }
  @if (!pendingLoading() && !pendingError() && !filteredPending().length) {
    <div class="counter-empty"><h3>{{ pendingSearch() ? 'No matching sales' : 'All caught up' }}</h3><p>{{ pendingSearch() ? 'Try a different customer or reference.' : 'No held sales right now. Start a new sale and hold it here whenever you need.' }}</p></div>
  }
</section>
}
</div>

<cis-modal [open]="checkoutOpen()" title="Complete this sale" maxWidthClass="max-w-md" (close)="!busy() && checkoutOpen.set(false)">
  <div class="counter-checkout-summary">
    <span>Subtotal</span><strong>{{ total() | money }}</strong>
    <p>{{ itemCount() }} items \xB7 {{ headerForm.controls.customer.value || 'Walk-in customer' }}</p>
  </div>
  <label class="counter-discount">
    <span>{{ 'common.discount' | translate }} (TSH)</span>
    <input cisCurrencyInput type="text" inputmode="decimal" [formControl]="discountControl" [readonly]="busy()" placeholder="0" />
  </label>
  <div class="counter-checkout-summary payable"><span>{{ 'common.totalToCollect' | translate }}</span><strong aria-live="polite">{{ payable() | money }}</strong></div>
  <div class="counter-payment-row">
    <label class="counter-discount">
      <span>{{ 'customers.paymentMethod' | translate }}</span>
      <select [ngModel]="paymentMethod()" (ngModelChange)="paymentMethod.set($event)" [disabled]="busy()">
        <option value="CASH">Cash</option>
        <option value="M-PESA">M-Pesa</option>
        <option value="AIRTEL_MONEY">Airtel Money</option>
        <option value="TIGO_PESA">Tigo-Pesa</option>
        <option value="CARD">Card</option>
        <option value="BANK">Bank</option>
        <option value="OTHER">Other</option>
      </select>
    </label>
    <label class="counter-discount">
      <span>{{ 'customers.receivedAmount' | translate }} (TSH)</span>
      <input cisCurrencyInput type="text" inputmode="decimal" [ngModel]="amountReceived()" (ngModelChange)="amountReceived.set($event)" [readonly]="busy()" placeholder="{{ payable() | number:'1.0-0' }}" />
    </label>
  </div>
  @if (debtPreview() > 0) {
    <div class="counter-notice warning" role="status">
      {{ debtPreview() | money }} {{ 'customers.debtNote' | translate }}
    </div>
  }
  @if (discountError()) {
    <div class="counter-notice error" role="alert">{{ discountError() }}</div>
  }
  @if (debtPreview() > 0 && !headerForm.controls.customerId.value) {
    <div class="counter-notice warning" role="alert">Select a registered customer to sell on debt.</div>
  }
  <p class="counter-hint">Confirm that payment has been collected before completing this sale. This records the sale and deducts stock; it does not process an online payment.</p>
  @if (actionError()) {
    <div class="counter-notice error" role="alert">{{ actionError() }}</div>
  }
  <div class="counter-modal-actions"><button type="button" class="counter-button secondary" (click)="checkoutOpen.set(false)" [disabled]="busy()">Back to cart</button><button type="button" class="counter-button primary" (click)="completeSale()" [disabled]="busy() || !pwa.online() || !!discountError() || (debtPreview() > 0 && !headerForm.controls.customerId.value)">{{ busy() ? 'Completing\u2026' : 'Payment received \xB7 Complete sale' }}</button></div>
</cis-modal>

<cis-modal [open]="expenseOpen()" title="New Expenses" maxWidthClass="max-w-lg" (close)="!busy() && expenseOpen.set(false)">
  <p class="counter-hint">Record an expense against the correct category and payment method.</p>
  <form class="counter-expense-form" [formGroup]="expenseForm" (ngSubmit)="saveExpense()">
    <label>Date<input type="date" formControlName="date" [readonly]="busy()" /></label>
    <label>Category<select formControlName="categoryId"><option value="">{{ categoriesLoading() ? 'Loading categories\u2026' : 'Select an expense category' }}</option>@for (item of categories(); track item) {
    <option [value]="item.id">{{ item.name }}</option>
  }</select></label>
  <label>Amount (TSH)<input cisCurrencyInput type="text" inputmode="decimal" formControlName="amount" [readonly]="busy()" /></label>
  <label>Payment method<select formControlName="paymentMethod"><option value="CASH">Cash</option><option value="MPESA">M-Pesa</option><option value="BANK">Bank</option></select></label>
  <label>Description <small>(optional)</small><textarea formControlName="description" rows="3" maxlength="1000" placeholder="What was this expense for?" [readonly]="busy()"></textarea></label>
  @if (!categoriesLoading() && !categories().length) {
    <p class="counter-notice warning">No expense categories are available. Ask an administrator to create a category, then <button type="button" (click)="loadExpenseCategories()">retry</button>.</p>
  }
  @if (expenseForm.touched && expenseForm.invalid) {
    <p class="counter-notice error" role="alert">Choose a date and category, and enter an amount greater than zero.</p>
  }
  @if (expenseError()) {
    <p class="counter-notice error" role="alert">{{ expenseError() }}</p>
  }
  <div class="counter-modal-actions"><button type="button" class="counter-button secondary" (click)="expenseOpen.set(false)" [disabled]="busy()">Cancel</button><button type="submit" class="counter-button primary" [disabled]="busy() || categoriesLoading() || !categories().length || !pwa.online()">{{ busy() ? 'Saving\u2026' : 'Save expense' }}</button></div>
</form>
</cis-modal>

<cis-confirm-dialog [open]="!!discardTarget()" title="Discard unsaved cart changes?" message="Your unsaved changes will be lost. To keep this cart, go back and choose Hold sale for later." confirmText="Discard changes" cancelText="Keep editing" (confirm)="confirmDiscard()" (cancel)="cancelDiscard()" />
<cis-barcode-scanner [open]="scannerOpen()" title="Scan product barcode" (scanned)="onScanned($event)" (close)="scannerOpen.set(false)" />

<cis-confirm-dialog [open]="!!cancelTarget()" title="Cancel this held sale?" message="The cart will be removed from pending sales. No inventory or completed sales will be changed." confirmText="Cancel held sale" cancelText="Keep sale" (confirm)="cancelHeldCart()" (cancel)="cancelTarget.set(null)" />

<cis-modal [open]="findSaleOpen()" [title]="'returns.findSale' | translate" maxWidthClass="max-w-md" (close)="findSaleOpen.set(false)">
  <p class="counter-hint">{{ 'returns.findSaleHint' | translate }}</p>
  <form class="mt-3 grid gap-3" (ngSubmit)="findSale()">
    <input class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" type="text" [ngModel]="findSaleQuery()" (ngModelChange)="findSaleQuery.set($event)" name="ref" placeholder="211026-0002" autofocus />
    @if (findSaleError()) {
      <p class="counter-notice error" role="alert">{{ findSaleError() }}</p>
    }
    <div class="counter-modal-actions">
      <button type="button" class="counter-button secondary" (click)="findSaleOpen.set(false)">{{ 'common.cancel' | translate }}</button>
      <button type="submit" class="counter-button primary" [disabled]="findSaleBusy() || !findSaleQuery().trim()">{{ findSaleBusy() ? '\u2026' : ('returns.findSale' | translate) }}</button>
    </div>
  </form>
</cis-modal>

<cis-return-dialog
  [open]="returnOrderId() !== null"
  [salesOrderId]="returnOrderId()"
  [isAdmin]="perm.isAdmin()"
  [location]="location.value.trim() || branchCtx.writeBranch()"
  (close)="returnOrderId.set(null)"
  (completed)="onReturnCompleted($event)"
  />

  <cis-receipt-dialog
    [open]="receiptOpen()"
    [order]="receiptOrder()"
    (close)="receiptOpen.set(false)"
    />
`, styles: ["/* src/app/features/counter/counter.page.scss */\n:host {\n  display: block;\n  min-width: 0;\n  color: var(--cis-text);\n}\n.counter-page {\n  display: grid;\n  gap: 24px;\n}\nh2:not(.text-xl) {\n  font-size: 18px;\n  font-weight: 700;\n}\nh3 {\n  font-weight: 600;\n}\nsmall,\n.counter-hint,\n.counter-heading p,\n.counter-section-heading p {\n  font-size: 12px;\n  color: var(--cis-muted);\n  line-height: 1.6;\n}\n.counter-heading,\n.counter-section-heading,\n.counter-action,\n.counter-product-top,\n.counter-product-bottom,\n.counter-line-title,\n.counter-line-bottom,\n.counter-total {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.counter-heading,\n.counter-section-heading {\n  flex-wrap: wrap;\n}\n.counter-eyebrow {\n  color: var(--cis-primary);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.18em;\n}\n.counter-connection {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 8px 12px;\n  border-radius: 30px;\n  background: var(--cis-surface);\n  font-size: 12px;\n}\n.counter-connection > span {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #16a085;\n}\n.counter-connection.is-offline > span {\n  background: #d97706;\n}\n.counter-actions,\n.counter-overview {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.counter-action-pair {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.counter-action-pair.single {\n  grid-template-columns: 1fr;\n}\n.counter-action-pair .counter-action {\n  padding: 16px;\n  border-radius: 18px;\n  text-decoration: none;\n  color: inherit;\n}\n.counter-action-pair .counter-action-icon {\n  flex: 0 0 42px;\n  height: 42px;\n  border-radius: 12px;\n}\n.counter-action-pair .counter-action-icon svg {\n  width: 22px;\n  height: 22px;\n}\n.counter-action-pair .counter-action strong {\n  font-size: 15px;\n}\n.counter-action-pair .counter-action small {\n  font-size: 11px;\n  margin-top: 4px;\n}\n.counter-overview {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.counter-action {\n  justify-content: start;\n  padding: 24px;\n  border-radius: 22px;\n  text-align: left;\n}\n.sale-action {\n  background:\n    linear-gradient(\n      120deg,\n      rgb(var(--p-500)),\n      rgb(var(--p-700)));\n  color: white;\n}\n.sale-action small {\n  color: inherit;\n}\n.counter-panel,\n.expense-action,\n.viewsales-action,\n.counter-overview > div,\n.counter-product {\n  border: 1px solid var(--cis-border);\n  background: var(--cis-surface);\n}\n.counter-action-icon {\n  display: grid;\n  place-items: center;\n  flex: 0 0 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.1411764706);\n}\n.expense-action .counter-action-icon,\n.viewsales-action .counter-action-icon,\n.counter-product-monogram,\n.counter-count,\n.counter-add {\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.viewsales-action.success-state,\n.expense-action.success-state {\n  background:\n    linear-gradient(\n      120deg,\n      #ffc145,\n      #f0a21b);\n  border-color: transparent;\n  color: #1e293b;\n}\n.success-state .counter-action-icon {\n  background: rgba(30, 41, 59, 0.0784313725);\n  color: #1e293b;\n}\n.counter-action-icon svg {\n  width: 30px;\n  height: 30px;\n}\n.counter-action strong {\n  display: block;\n  font-size: 21px;\n}\n.counter-action small {\n  display: block;\n  margin-top: 6px;\n}\n.counter-arrow {\n  margin-left: auto;\n  font-size: 24px;\n}\n.counter-overview > div {\n  padding: 18px 22px;\n  border-radius: 18px;\n}\n.counter-overview span,\n.counter-overview small {\n  display: block;\n  font-size: 11px;\n  color: var(--cis-muted);\n}\n.counter-overview strong {\n  display: block;\n  margin: 7px 0;\n  font-size: 23px;\n  font-weight: 800;\n}\n.counter-overview strong small {\n  display: inline;\n}\n.counter-panel {\n  min-width: 0;\n  padding: 22px;\n  border-radius: 20px;\n}\n.counter-workspace {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 350px;\n  gap: 20px;\n  align-items: start;\n}\n.counter-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 44px;\n  padding: 10px 15px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.counter-button.primary {\n  color: white;\n  background: var(--cis-primary);\n}\n.counter-button.primary:not(:disabled):hover {\n  background: #4d3da4;\n}\n.counter-button.secondary {\n  background: var(--cis-page);\n  color: var(--cis-primary-strong);\n  border: 1px solid var(--cis-border);\n}\nbutton:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.counter-catalog-tools {\n  display: flex;\n  align-items: end;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 20px 0 14px;\n}\n.counter-search {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1;\n  min-width: 160px;\n  padding: 0 12px;\n  border: 1px solid var(--cis-border);\n  border-radius: 12px;\n  background: var(--cis-page);\n}\n.counter-search svg {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.counter-search input {\n  width: 100%;\n  min-width: 0;\n  min-height: 44px;\n  border: 0;\n  background: transparent;\n  font-size: 13px;\n}\n.counter-location {\n  width: 105px;\n  font-size: 10px;\n}\n.counter-category-tabs {\n  display: flex;\n  gap: 7px;\n  overflow-x: auto;\n  padding-bottom: 16px;\n}\n.counter-category-tabs button {\n  flex-shrink: 0;\n  padding: 8px 12px;\n  border-radius: 9px;\n  font-size: 11px;\n  background: var(--cis-page);\n}\n.counter-category-tabs .selected {\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.counter-product-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));\n  gap: 12px;\n}\n.counter-product {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 7px;\n  padding: 14px;\n  border-radius: 16px;\n  text-align: left;\n}\n.counter-product.in-cart,\n.counter-product:not(:disabled):hover {\n  border-color: var(--cis-primary);\n  background: var(--cis-page);\n}\n.counter-product strong {\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.counter-product small {\n  font-size: 10px;\n}\n.counter-product-top {\n  width: 100%;\n}\n.counter-product-monogram {\n  display: grid;\n  width: 42px;\n  height: 42px;\n  place-items: center;\n  border-radius: 12px;\n  font-weight: 800;\n}\n.counter-product-count {\n  font-size: 9px;\n}\n.counter-product-price {\n  margin-top: auto;\n  padding-top: 6px;\n  font-weight: 800;\n  font-size: 13px;\n}\n.counter-product-bottom {\n  width: 100%;\n}\n.counter-product .out-of-stock {\n  color: #b45309;\n}\n.counter-add,\n.counter-count {\n  display: inline-grid;\n  place-items: center;\n  min-width: 28px;\n  min-height: 28px;\n  border-radius: 8px;\n  padding: 3px;\n}\n.counter-load-more,\n.counter-charge {\n  width: 100%;\n  margin-top: 12px;\n}\n.counter-cart {\n  position: sticky;\n  top: 20px;\n}\n.counter-customer-form,\n.counter-expense-form {\n  display: grid;\n  gap: 13px;\n  margin-top: 18px;\n}\n.counter-customer-form label,\n.counter-expense-form label {\n  display: grid;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--cis-muted);\n}\ninput:not([type=search]),\nselect,\ntextarea {\n  width: 100%;\n  min-height: 44px;\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  padding: 9px 11px;\n  background: var(--cis-page);\n  color: var(--cis-text);\n  font-size: 13px;\n}\n.counter-cart-lines {\n  max-height: 420px;\n  overflow-y: auto;\n  margin-top: 16px;\n}\n.counter-cart-line {\n  padding: 15px 0;\n  border-top: 1px solid var(--cis-border);\n}\n.counter-cart-line strong {\n  font-size: 12px;\n}\n.counter-line-title small {\n  display: block;\n}\n.counter-remove {\n  flex-shrink: 0;\n  width: 36px;\n  height: 36px;\n  font-size: 21px;\n}\n.counter-line-bottom {\n  margin-top: 10px;\n}\n.counter-stepper {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.counter-stepper button {\n  width: 34px;\n  min-height: 40px;\n  background: var(--cis-page);\n}\n.counter-stepper input {\n  width: 48px;\n  border: 0;\n  border-radius: 0;\n  padding: 4px;\n  text-align: center;\n  appearance: textfield;\n}\n.counter-stepper input::-webkit-inner-spin-button {\n  appearance: none;\n}\n.counter-cart-footer {\n  margin-top: 16px;\n  border-top: 1px dashed var(--cis-border);\n  padding-top: 18px;\n}\n.counter-total strong {\n  font-size: 20px;\n  color: var(--cis-primary-strong);\n}\n.counter-hint {\n  margin: 10px 0;\n}\n.counter-notice {\n  padding: 12px 15px;\n  border-radius: 12px;\n  font-size: 12px;\n  line-height: 1.6;\n  margin: 10px 0;\n}\n.counter-notice a {\n  margin-left: 8px;\n  text-decoration: underline;\n}\n.counter-notice.success {\n  background: #e7f7ef;\n  color: #166747;\n}\n.counter-notice.error {\n  background: #fff0f0;\n  color: #a12b35;\n}\n.counter-notice.warning,\n.counter-status {\n  background: #fff6e5;\n  color: #875508;\n}\n.counter-empty {\n  padding: 36px 18px;\n  text-align: center;\n  color: var(--cis-muted);\n  font-size: 13px;\n}\n.counter-empty svg {\n  width: 42px;\n  height: 42px;\n  margin: 0 auto 15px;\n}\n.counter-pending-search {\n  max-width: 440px;\n  margin: 20px 0;\n}\n.counter-pending-table {\n  overflow-x: auto;\n  border-radius: 12px;\n}\n.counter-pending-table :is(th, td) {\n  padding: 13px 14px;\n  text-align: left;\n  font-size: 12px;\n}\n.counter-pending-table td {\n  border-bottom: 1px solid var(--cis-border);\n}\n.counter-pending-table small {\n  display: block;\n}\n.counter-status {\n  display: inline-block;\n  border-radius: 20px;\n  padding: 4px 10px;\n  font-size: 10px;\n  white-space: nowrap;\n}\n.counter-row-actions,\n.counter-modal-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.counter-modal-actions {\n  margin-top: 22px;\n  flex-wrap: wrap;\n}\n.counter-checkout-summary {\n  padding: 22px;\n  border-radius: 16px;\n  background: var(--cis-primary-soft);\n  text-align: center;\n  color: var(--cis-primary-strong);\n}\n.counter-checkout-summary strong {\n  display: block;\n  font-size: 30px;\n  font-weight: 800;\n  margin: 8px 0;\n}\n.counter-checkout-summary.payable {\n  margin-top: 14px;\n}\n.counter-discount {\n  display: grid;\n  gap: 6px;\n  margin-top: 14px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--cis-muted);\n}\n.counter-discount input,\n.counter-discount select {\n  border: 1px solid var(--cis-border);\n  border-radius: 12px;\n  padding: 10px 14px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--cis-ink);\n  background: var(--cis-card, #fff);\n  outline: none;\n}\n.counter-discount input:focus,\n.counter-discount select:focus {\n  border-color: var(--cis-primary);\n}\n.counter-payment-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.counter-link {\n  color: var(--cis-primary);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: underline;\n  background: none;\n  border: 0;\n  padding: 0;\n  cursor: pointer;\n}\n.counter-new-customer {\n  margin: 4px 0 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.counter-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--cis-border);\n  border-radius: 999px;\n  background: var(--cis-surface);\n  color: var(--cis-ink);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n  transition:\n    border-color 0.18s ease,\n    background 0.18s ease,\n    box-shadow 0.18s ease,\n    transform 0.12s ease;\n}\n.counter-chip > svg {\n  width: 15px;\n  height: 15px;\n  flex: none;\n  color: var(--cis-primary);\n}\n.counter-chip:hover:not(:disabled) {\n  border-color: var(--cis-primary);\n  background: var(--cis-primary-soft);\n  box-shadow: 0 4px 12px rgba(var(--p-500-rgb, 93, 75, 191), 0.16);\n}\n.counter-chip:active:not(:disabled) {\n  transform: scale(0.97);\n}\n.counter-chip:focus-visible {\n  outline: 2px solid var(--cis-primary);\n  outline-offset: 2px;\n}\n.counter-chip:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.counter-chip-label {\n  letter-spacing: 0.01em;\n}\n.counter-chip-value {\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.counter-chip.backdated {\n  border-color: #f59e0b;\n  background: #fffbeb;\n}\n.counter-chip.backdated > svg {\n  color: #d97706;\n}\n.counter-chip.backdated .counter-chip-value {\n  background: #fde68a;\n  color: #92400e;\n}\n.counter-chip-x {\n  display: grid;\n  place-items: center;\n  width: 20px;\n  height: 20px;\n  margin-right: -6px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--cis-muted);\n  cursor: pointer;\n}\n.counter-chip-x svg {\n  width: 11px;\n  height: 11px;\n}\n.counter-chip-x:hover {\n  background: rgba(15, 23, 42, 0.08);\n  color: var(--cis-ink);\n}\n.counter-chip.editing {\n  cursor: default;\n  border-color: var(--cis-primary);\n  box-shadow: 0 0 0 3px rgba(var(--p-500-rgb, 93, 75, 191), 0.15);\n}\n.counter-chip.editing input {\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--cis-ink);\n  font-size: 12px;\n  font-weight: 600;\n  font-family: inherit;\n}\n:host-context(.dark) .counter-chip {\n  box-shadow: none;\n}\n:host-context(.dark) .counter-chip.backdated {\n  background: rgba(245, 158, 11, 0.12);\n}\n:host-context(.dark) .counter-chip.backdated .counter-chip-value {\n  background: rgba(245, 158, 11, 0.25);\n  color: #fcd34d;\n}\n:host-context(.dark) .counter-chip.editing input {\n  color-scheme: dark;\n}\n.counter-new-customer-form {\n  display: grid;\n  gap: 8px;\n  margin: 8px 0;\n  padding: 12px;\n  border: 1px dashed var(--cis-border);\n  border-radius: 12px;\n}\n.counter-new-customer-form input {\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  padding: 9px 12px;\n  font-size: 13px;\n  color: var(--cis-ink);\n  background: var(--cis-card, #fff);\n  outline: none;\n}\n.counter-new-customer-form input:focus {\n  border-color: var(--cis-primary);\n}\n.counter-new-customer-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n@media (max-width: 767px) {\n  .counter-payment-row {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 1100px) {\n  .counter-workspace {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .counter-cart {\n    position: static;\n  }\n}\n@media (max-width: 767px) {\n  .counter-actions,\n  .counter-overview {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 10px;\n  }\n  .counter-action,\n  .counter-panel {\n    padding: 16px;\n  }\n  .counter-product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .counter-product {\n    padding: 11px;\n  }\n  .counter-catalog-tools .counter-search {\n    flex-basis: 100%;\n  }\n  .counter-location {\n    flex: 1;\n  }\n  .counter-cart-lines {\n    max-height: none;\n  }\n  .counter-modal-actions {\n    flex-direction: column;\n  }\n  .counter-modal-actions .counter-button {\n    width: 100%;\n  }\n  .counter-pending-search {\n    min-width: 0;\n  }\n  input,\n  select,\n  textarea {\n    font-size: 16px;\n  }\n}\n@media (max-width: 767px) {\n  .counter-page {\n    gap: 14px;\n  }\n  .counter-heading {\n    padding: 20px;\n    border-radius: 24px;\n    background:\n      linear-gradient(\n        135deg,\n        rgb(var(--p-700)),\n        rgb(var(--p-500)) 55%,\n        rgb(var(--p-400)));\n    color: #fff;\n    box-shadow: 0 16px 32px rgba(var(--cis-primary-rgb), 0.28);\n  }\n  .counter-heading p,\n  .counter-eyebrow {\n    color: rgba(255, 255, 255, 0.8);\n  }\n  .counter-connection {\n    background: rgba(255, 255, 255, 0.16);\n    color: #fff;\n  }\n  .sale-action {\n    border-radius: 22px;\n    box-shadow: 0 14px 28px rgba(var(--cis-primary-rgb), 0.3);\n  }\n  .counter-action-pair,\n  .counter-action-pair.single {\n    grid-template-columns: none;\n    grid-auto-flow: column;\n    grid-auto-columns: minmax(0, 1fr);\n    gap: 10px;\n  }\n  .counter-action-pair .counter-action {\n    flex-direction: column;\n    justify-content: center;\n    gap: 8px;\n    padding: 14px 6px;\n    text-align: center;\n  }\n  .counter-action-pair .counter-action strong {\n    font-size: 12px;\n    overflow-wrap: anywhere;\n  }\n  .counter-action-pair .counter-action small,\n  .counter-action-pair .counter-arrow {\n    display: none;\n  }\n  .counter-action:active,\n  .counter-product:active {\n    transform: scale(0.97);\n  }\n  .counter-overview {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .counter-overview > div {\n    padding: 12px 10px;\n    border-radius: 16px;\n  }\n  .counter-overview strong {\n    margin: 4px 0;\n    font-size: 15px;\n    overflow-wrap: anywhere;\n  }\n  .counter-overview > div:not(:last-child) > small {\n    display: none;\n  }\n  .counter-panel {\n    border-radius: 22px;\n  }\n  .counter-search {\n    border-radius: 14px;\n  }\n  .counter-category-tabs {\n    scrollbar-width: none;\n  }\n  .counter-category-tabs::-webkit-scrollbar {\n    display: none;\n  }\n  .counter-category-tabs button {\n    padding: 9px 15px;\n    border-radius: 999px;\n    font-size: 12px;\n    font-weight: 600;\n  }\n  .counter-category-tabs .selected {\n    background: rgb(var(--p-500));\n    color: #fff;\n  }\n  .counter-product {\n    border-radius: 18px;\n  }\n  .counter-catalog {\n    display: flex;\n    flex-direction: column;\n  }\n  .counter-catalog .counter-viewcart {\n    order: 99;\n    top: auto;\n    bottom: calc(122px + env(safe-area-inset-bottom));\n    margin: 12px 0 0;\n    border-radius: 999px;\n    box-shadow: 0 12px 26px rgba(var(--cis-primary-rgb), 0.4);\n  }\n  .counter-cart-line {\n    margin-top: 8px;\n    padding: 12px;\n    border: 1px solid var(--cis-border);\n    border-radius: 14px;\n    background: var(--cis-page);\n  }\n  .counter-charge {\n    min-height: 50px;\n    border-radius: 16px;\n    font-size: 14px;\n  }\n  .counter-charge.primary {\n    background:\n      linear-gradient(\n        135deg,\n        rgb(var(--p-500)),\n        rgb(var(--p-700)));\n  }\n}\n/*# sourceMappingURL=counter.page.css.map */\n"] }]
  }], () => [], { workspace: [{
    type: ViewChild,
    args: ["saleWorkspace"]
  }], beforeUnload: [{
    type: HostListener,
    args: ["window:beforeunload", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CounterPage, { className: "CounterPage", filePath: "app/features/counter/counter.page.ts", lineNumber: 43 });
})();
export {
  CounterPage
};
//# sourceMappingURL=chunk-X3BBUQH4.js.map
