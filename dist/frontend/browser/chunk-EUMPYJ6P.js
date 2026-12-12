import {
  CIS_FORM_IMPORTS,
  CisFormFieldsComponent
} from "./chunk-64NI7GJF.js";
import {
  ReceiptPrintService,
  WhatsappApiService
} from "./chunk-S5QBJLZ2.js";
import "./chunk-2ASZAHQT.js";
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
  RowActionsMenuComponent
} from "./chunk-BMVW5DEO.js";
import {
  PermissionService
} from "./chunk-XHETWVNB.js";
import {
  FormBuilder,
  FormGroupDirective,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-M3DWOT55.js";
import {
  PagerComponent
} from "./chunk-YBZUVDR6.js";
import {
  TranslatePipe,
  TranslationService
} from "./chunk-NI4MFNYK.js";
import {
  BranchContext,
  CommonModule,
  Component,
  DatePipe,
  GraphqlService,
  NgClass,
  computed,
  forkJoin,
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
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-YVWVIYO4.js";
import "./chunk-Y5RQAIA6.js";

// src/app/features/customers/customers.page.ts
var _c0 = () => ["week", "month", "year", "all"];
function CustomersPage_For_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function CustomersPage_For_51_Template_button_click_0_listener() {
      const p_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setPeriod(p_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.period() === p_r2 ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow" : "text-slate-500 dark:text-slate-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "customers.period." + p_r2));
  }
}
function CustomersPage_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function CustomersPage_Conditional_54_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.bulkConfirmOpen.set(true));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.reminding());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.reminding() ? "Inatuma\u2026" : "Kumbusha wadaiwa wote / Remind all", " ");
  }
}
function CustomersPage_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function CustomersPage_Conditional_55_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openCreate());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" + ", \u0275\u0275pipeBind1(2, 1, "customers.new"), " ");
  }
}
function CustomersPage_For_80_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r7.address);
  }
}
function CustomersPage_For_80_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r2.customerStats(c_r7).debt));
  }
}
function CustomersPage_For_80_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function CustomersPage_For_80_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function CustomersPage_For_80_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const c_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openPayFromRow(c_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "path", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "customers.addPayment"), " ");
  }
}
function CustomersPage_For_80_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function CustomersPage_For_80_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const c_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.remindDebt(c_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 56);
    \u0275\u0275element(2, "path", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Remind on WhatsApp ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.reminding());
  }
}
function CustomersPage_For_80_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function CustomersPage_For_80_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const c_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openEdit(c_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "path", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "common.edit"), " ");
  }
}
function CustomersPage_For_80_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 24)(1, "td", 40)(2, "div", 41);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CustomersPage_For_80_Conditional_4_Template, 2, 1, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 43);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 43);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 44);
    \u0275\u0275conditionalCreate(13, CustomersPage_For_80_Conditional_13_Template, 3, 3, "span", 45);
    \u0275\u0275conditionalCreate(14, CustomersPage_For_80_Conditional_14_Template, 2, 0, "span", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 47)(16, "cis-row-actions")(17, "button", 48);
    \u0275\u0275listener("click", function CustomersPage_For_80_Template_button_click_17_listener() {
      const c_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleDetails(c_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(18, "svg", 49);
    \u0275\u0275element(19, "path", 50)(20, "circle", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, CustomersPage_For_80_Conditional_23_Template, 5, 3, "button", 52);
    \u0275\u0275conditionalCreate(24, CustomersPage_For_80_Conditional_24_Template, 4, 1, "button", 53);
    \u0275\u0275conditionalCreate(25, CustomersPage_For_80_Conditional_25_Template, 5, 3, "button", 52);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r7.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r7.address ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r7.phone || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.customerStats(c_r7).orderCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 11, ctx_r2.customerStats(c_r7).totalPurchases));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.customerStats(c_r7).debt > 0 ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.customerStats(c_r7).debt <= 0 ? 14 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 13, "common.details"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.customerStats(c_r7).debt > 0 && ctx_r2.perm.canEdit("CUSTOMERS") ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canRemind(c_r7) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.perm.canEdit("CUSTOMERS") ? 25 : -1);
  }
}
function CustomersPage_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 24)(1, "td", 59);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "customers.empty"));
  }
}
function CustomersPage_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 24)(1, "td", 59);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "common.loading"));
  }
}
function CustomersPage_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.notice());
  }
}
function CustomersPage_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error());
  }
}
function CustomersPage_Conditional_106_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r11 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "customers.email"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r11.email);
  }
}
function CustomersPage_Conditional_106_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r11 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "customers.address"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r11.address);
  }
}
function CustomersPage_Conditional_106_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function CustomersPage_Conditional_106_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPay());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "customers.addPayment"), " ");
  }
}
function CustomersPage_Conditional_106_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function CustomersPage_Conditional_106_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const c_r11 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.remindDebt(c_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.reminding());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.reminding() ? "Inatuma\u2026" : "Remind on WhatsApp", " ");
  }
}
function CustomersPage_Conditional_106_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.notice());
  }
}
function CustomersPage_Conditional_106_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error());
  }
}
function CustomersPage_Conditional_106_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 74);
    \u0275\u0275listener("ngSubmit", function CustomersPage_Conditional_106_Conditional_29_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.savePayment());
    });
    \u0275\u0275elementStart(1, "div", 32);
    \u0275\u0275element(2, "cis-form-fields", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 75)(4, "button", 76);
    \u0275\u0275listener("click", function CustomersPage_Conditional_106_Conditional_29_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.payOpen.set(false));
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 77);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r2.paymentForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("form", ctx_r2.paymentForm)("fields", ctx_r2.paymentFields);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.paying());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 7, "common.cancel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.paying());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.paying() ? \u0275\u0275pipeBind1(9, 9, "common.loading") : \u0275\u0275pipeBind1(10, 11, "customers.savePayment"), " ");
  }
}
function CustomersPage_Conditional_106_Conditional_30_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 24)(1, "td", 42);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 42);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 80);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r15 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 3, p_r15.paidAt, "yyyy-MM-dd"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", p_r15.salesOrderId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 6, p_r15.amount));
  }
}
function CustomersPage_Conditional_106_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 78);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 79)(5, "table", 70)(6, "thead", 21)(7, "tr")(8, "th", 71);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 71);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 72);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, CustomersPage_Conditional_106_Conditional_30_For_19_Template, 9, 8, "tr", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "customers.paymentHistory"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, "customers.date"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 8, "customers.order"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 10, "customers.amount"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.detailsPayments());
  }
}
function CustomersPage_Conditional_106_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69)(1, "div")(2, "span", 61);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "span", 61);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div")(13, "span", 61);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div")(18, "span", 61);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r16 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 8, "customers.date"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 10, s_r16.soldAt, "yyyy-MM-dd"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(10, 13, "common.seller"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r16.soldBy || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(15, 15, "customers.method"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r16.paymentMethod || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(20, 17, "customers.received"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 19, s_r16.amountReceived ?? ctx_r2.orderNet(s_r16)));
  }
}
function CustomersPage_Conditional_106_For_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 81);
    \u0275\u0275listener("click", function CustomersPage_Conditional_106_For_53_Template_tr_click_0_listener() {
      const o_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectSale(o_r18));
    });
    \u0275\u0275elementStart(1, "td", 42);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 42);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 43);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 82);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 83);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r18 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.selectedSale() === o_r18 ? "bg-pink-50 dark:bg-pink-900/20" : "hover:bg-slate-50 dark:hover:bg-slate-700/40");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 7, o_r18.soldAt, "yyyy-MM-dd"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(o_r18.paymentMethod || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, ctx_r2.orderNet(o_r18)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, o_r18.amountReceived ?? ctx_r2.orderNet(o_r18)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.orderDebt(o_r18) > 0 ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 14, ctx_r2.orderDebt(o_r18)));
  }
}
function CustomersPage_Conditional_106_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "customers.noSales"));
  }
}
function CustomersPage_Conditional_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div")(2, "span", 61);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "span", 61);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, CustomersPage_Conditional_106_Conditional_11_Template, 5, 4, "div");
    \u0275\u0275conditionalCreate(12, CustomersPage_Conditional_106_Conditional_12_Template, 5, 4, "div");
    \u0275\u0275elementStart(13, "div")(14, "span", 61);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 62);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "money");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 63)(21, "span", 64);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, CustomersPage_Conditional_106_Conditional_25_Template, 3, 3, "button", 18);
    \u0275\u0275conditionalCreate(26, CustomersPage_Conditional_106_Conditional_26_Template, 2, 2, "button", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, CustomersPage_Conditional_106_Conditional_27_Template, 2, 1, "div", 65);
    \u0275\u0275conditionalCreate(28, CustomersPage_Conditional_106_Conditional_28_Template, 2, 1, "div", 66);
    \u0275\u0275conditionalCreate(29, CustomersPage_Conditional_106_Conditional_29_Template, 11, 13, "form", 67);
    \u0275\u0275conditionalCreate(30, CustomersPage_Conditional_106_Conditional_30_Template, 20, 12, "div", 68);
    \u0275\u0275conditionalCreate(31, CustomersPage_Conditional_106_Conditional_31_Template, 23, 21, "div", 69);
    \u0275\u0275elementStart(32, "div", 19)(33, "table", 70)(34, "thead", 21)(35, "tr")(36, "th", 71);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "th", 71);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "th", 72);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "th", 72);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "th", 72);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "tbody");
    \u0275\u0275repeaterCreate(52, CustomersPage_Conditional_106_For_53_Template, 15, 16, "tr", 73, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(54, CustomersPage_Conditional_106_Conditional_54_Template, 4, 3, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const c_r11 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 24, "customers.name"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r11.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 26, "customers.phone"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r11.phone || "-");
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r11.email ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r11.address ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(16, 28, "customers.debt"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.customerStats(c_r11).debt > 0 ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 30, ctx_r2.customerStats(c_r11).debt));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.customerStats(c_r11).debt > 0 ? "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.customerStats(c_r11).debt > 0 ? \u0275\u0275pipeBind1(23, 32, "customers.tabDebtors") : \u0275\u0275pipeBind1(24, 34, "customers.paidBadge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.customerStats(c_r11).debt > 0 && ctx_r2.perm.canEdit("CUSTOMERS") ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canRemind(c_r11) ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.notice() ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.error() ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.payOpen() ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.detailsPayments().length ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.selectedSale()) ? 31 : -1, tmp_19_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 36, "customers.date"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 38, "customers.method"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 40, "common.total"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 42, "customers.received"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(50, 44, "customers.debt"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.detailsOrders());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.detailsOrders().length ? 54 : -1);
  }
}
var CustomersPage = class _CustomersPage {
  perm = inject(PermissionService);
  branchCtx = inject(BranchContext);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  customers = signal([], ...ngDevMode ? [{ debugName: "customers" }] : []);
  orders = signal([], ...ngDevMode ? [{ debugName: "orders" }] : []);
  query = signal("", ...ngDevMode ? [{ debugName: "query" }] : []);
  activeTab = signal("all", ...ngDevMode ? [{ debugName: "activeTab" }] : []);
  period = signal("month", ...ngDevMode ? [{ debugName: "period" }] : []);
  pageSize = signal(10, ...ngDevMode ? [{ debugName: "pageSize" }] : []);
  pageIndex = signal(0, ...ngDevMode ? [{ debugName: "pageIndex" }] : []);
  createOpen = signal(false, ...ngDevMode ? [{ debugName: "createOpen" }] : []);
  editingCustomerId = signal(null, ...ngDevMode ? [{ debugName: "editingCustomerId" }] : []);
  detailsCustomer = signal(null, ...ngDevMode ? [{ debugName: "detailsCustomer" }] : []);
  selectedSale = signal(null, ...ngDevMode ? [{ debugName: "selectedSale" }] : []);
  detailsPayments = signal([], ...ngDevMode ? [{ debugName: "detailsPayments" }] : []);
  payOpen = signal(false, ...ngDevMode ? [{ debugName: "payOpen" }] : []);
  paying = signal(false, ...ngDevMode ? [{ debugName: "paying" }] : []);
  fb = inject(FormBuilder);
  gql = inject(GraphqlService);
  t = inject(TranslationService);
  whatsapp = inject(ReceiptPrintService);
  waApi = inject(WhatsappApiService);
  notice = signal(null, ...ngDevMode ? [{ debugName: "notice" }] : []);
  reminding = signal(false, ...ngDevMode ? [{ debugName: "reminding" }] : []);
  bulkConfirmOpen = signal(false, ...ngDevMode ? [{ debugName: "bulkConfirmOpen" }] : []);
  customerForm = this.fb.group({
    name: ["", [Validators.required, Validators.maxLength(200)]],
    phone: ["", [Validators.maxLength(40)]],
    email: ["", [Validators.maxLength(320)]],
    address: ["", [Validators.maxLength(500)]]
  });
  customerTopFields = [
    { key: "name", label: "customers.name", required: true, errorMessage: "customers.nameRequired", maxlength: 200 }
  ];
  customerMidFields = [
    { key: "phone", label: "customers.phone", type: "tel", maxlength: 40 },
    { key: "email", label: "customers.email", type: "email", maxlength: 320 }
  ];
  customerBottomFields = [
    { key: "address", label: "customers.address", maxlength: 500 }
  ];
  paymentForm = this.fb.group({
    amount: [null, [Validators.required, Validators.min(0.01)]],
    paidAt: ["", [Validators.required]]
  });
  paymentFields = [
    {
      key: "amount",
      label: "customers.paymentAmount",
      type: "currency",
      required: true,
      min: 0.01,
      hint: () => {
        const c = this.detailsCustomer();
        return c ? `${this.t.translate("customers.debt")}: ${this.fmtMoney(this.customerStats(c).debt)}` : "";
      }
    },
    { key: "paidAt", label: "customers.paymentDate", type: "date", required: true }
  ];
  fmtMoney(v) {
    return `${new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v)} TSH`;
  }
  inPeriod(soldAt, period) {
    if (period === "all")
      return true;
    const d = new Date(soldAt);
    if (isNaN(d.getTime()))
      return false;
    const now = /* @__PURE__ */ new Date();
    if (period === "year")
      return d.getFullYear() === now.getFullYear();
    if (period === "month")
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    const day = now.getDay();
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (day + 6) % 7);
    return d >= monday && d <= now;
  }
  orderNet(o) {
    const lines = (o.lines ?? []).reduce((s, l) => s + Number(l.quantity ?? 0) * Number(l.unitPrice ?? 0), 0);
    return Math.max(0, lines - Number(o.discount ?? 0));
  }
  orderDebt(o) {
    const net = this.orderNet(o);
    const received = o.amountReceived == null ? net : Math.max(0, Number(o.amountReceived));
    return Math.max(0, net - received);
  }
  ordersFor(customerId) {
    return this.orders().filter((o) => String(o.customerId ?? "") === String(customerId));
  }
  customerStats(c) {
    const all = this.ordersFor(c.id);
    const inPeriod = all.filter((o) => this.inPeriod(o.soldAt, this.period()));
    return {
      totalPurchases: inPeriod.reduce((s, o) => s + this.orderNet(o), 0),
      orderCount: inPeriod.length,
      lifetimeOrders: all.length,
      debt: all.reduce((s, o) => s + this.orderDebt(o), 0)
    };
  }
  /** In branch mode: only customers who have bought at this branch (orders are already branch-filtered). */
  branchCustomers = computed(() => {
    if (this.branchCtx.effective() == null)
      return this.customers();
    const ids = new Set(this.orders().map((o) => String(o.customerId ?? "")));
    return this.customers().filter((c) => ids.has(String(c.id)));
  }, ...ngDevMode ? [{ debugName: "branchCustomers" }] : []);
  filteredCustomers = computed(() => {
    const q = this.query().trim().toLowerCase();
    let list = this.branchCustomers();
    if (q) {
      list = list.filter((c) => (c.name || "").toLowerCase().includes(q) || (c.phone || "").toLowerCase().includes(q) || (c.email || "").toLowerCase().includes(q));
    }
    const tab = this.activeTab();
    if (tab === "debtors")
      return list.filter((c) => this.customerStats(c).debt > 0);
    if (tab === "paid")
      return list.filter((c) => this.customerStats(c).lifetimeOrders > 0 && this.customerStats(c).debt <= 0);
    return list;
  }, ...ngDevMode ? [{ debugName: "filteredCustomers" }] : []);
  displayedCustomers = computed(() => {
    const size = this.pageSize();
    const start = this.pageIndex() * size;
    return this.filteredCustomers().slice(start, start + size);
  }, ...ngDevMode ? [{ debugName: "displayedCustomers" }] : []);
  statTotalCustomers = computed(() => this.branchCustomers().length, ...ngDevMode ? [{ debugName: "statTotalCustomers" }] : []);
  statDebtors = computed(() => this.branchCustomers().filter((c) => this.customerStats(c).debt > 0).length, ...ngDevMode ? [{ debugName: "statDebtors" }] : []);
  statTotalDebt = computed(() => this.branchCustomers().reduce((s, c) => s + this.customerStats(c).debt, 0), ...ngDevMode ? [{ debugName: "statTotalDebt" }] : []);
  statFrequentBuyers = computed(() => this.branchCustomers().filter((c) => this.customerStats(c).lifetimeOrders >= 2).length, ...ngDevMode ? [{ debugName: "statFrequentBuyers" }] : []);
  statPaidCustomers = computed(() => this.branchCustomers().filter((c) => this.customerStats(c).lifetimeOrders > 0 && this.customerStats(c).debt <= 0).length, ...ngDevMode ? [{ debugName: "statPaidCustomers" }] : []);
  statPeriodPurchases = computed(() => this.orders().filter((o) => this.inPeriod(o.soldAt, this.period())).reduce((s, o) => s + this.orderNet(o), 0), ...ngDevMode ? [{ debugName: "statPeriodPurchases" }] : []);
  constructor() {
    this.perm.load();
    this.waApi.load();
    this.refresh();
  }
  refresh() {
    this.loading.set(true);
    this.error.set(null);
    forkJoin({
      customers: this.gql.request("query Customers($query: String) { customers(query: $query) { id name phone email address createdAt } }", { query: null }),
      orders: this.gql.request("query SalesOrders($branch: String) { salesOrders(branch: $branch) { id customer customerId referenceNumber soldAt soldBy discount amountReceived paymentMethod lines { quantity unitPrice } } }", { branch: this.branchCtx.effective() })
    }).subscribe({
      next: (res) => {
        this.customers.set(res.customers.customers ?? []);
        this.orders.set((res.orders.salesOrders ?? []).slice().sort((a, b) => String(b.soldAt).localeCompare(String(a.soldAt))));
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to load customers");
        this.loading.set(false);
      }
    });
  }
  onQueryInput(value) {
    this.query.set(value);
    this.pageIndex.set(0);
  }
  setTab(tab) {
    this.activeTab.set(tab);
    this.pageIndex.set(0);
  }
  setPeriod(p) {
    this.period.set(p);
  }
  toggleDetails(c) {
    this.notice.set(null);
    this.detailsCustomer.set(c);
    this.payOpen.set(false);
    this.detailsPayments.set([]);
    this.selectedSale.set(this.ordersFor(c.id)[0] ?? null);
    this.paymentForm.reset({ amount: null, paidAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) });
    this.gql.request("query CustomerPayments($customerId: ID!) { customerPayments(customerId: $customerId) { id salesOrderId amount paidAt } }", { customerId: c.id }).subscribe({
      next: (res) => this.detailsPayments.set(res.customerPayments ?? []),
      error: () => this.detailsPayments.set([])
    });
  }
  closeDetails() {
    this.detailsCustomer.set(null);
    this.selectedSale.set(null);
    this.detailsPayments.set([]);
    this.payOpen.set(false);
  }
  selectSale(o) {
    this.selectedSale.set(o);
  }
  openPayFromRow(c) {
    this.toggleDetails(c);
    this.openPay();
  }
  openPay() {
    const c = this.detailsCustomer();
    if (!c)
      return;
    const debt = this.customerStats(c).debt;
    this.paymentForm.reset({ amount: debt > 0 ? Math.round(debt * 100) / 100 : null, paidAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) });
    this.payOpen.set(true);
  }
  savePayment() {
    const c = this.detailsCustomer();
    if (!c)
      return;
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }
    const v = this.paymentForm.getRawValue();
    const debt = this.customerStats(c).debt;
    if (v.amount == null || v.amount <= 0 || v.amount > debt + 1e-3) {
      this.error.set("Payment amount must be greater than zero and not exceed the outstanding debt");
      return;
    }
    this.paying.set(true);
    const paidAtIso = (/* @__PURE__ */ new Date(`${v.paidAt}T12:00:00`)).toISOString();
    this.gql.request("mutation RecordCustomerPayment($customerId: ID!, $amount: Float!, $paidAt: String) { recordCustomerPayment(customerId: $customerId, amount: $amount, paidAt: $paidAt) { id salesOrderId amount paidAt } }", { customerId: c.id, amount: v.amount, paidAt: paidAtIso }).subscribe({
      next: () => {
        this.paying.set(false);
        this.payOpen.set(false);
        this.refreshOrdersAndPayments(c);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to record payment");
        this.paying.set(false);
      }
    });
  }
  refreshOrdersAndPayments(c) {
    forkJoin({
      orders: this.gql.request("query SalesOrders($branch: String) { salesOrders(branch: $branch) { id customer customerId referenceNumber soldAt soldBy discount amountReceived paymentMethod lines { quantity unitPrice } } }", { branch: this.branchCtx.effective() }),
      payments: this.gql.request("query CustomerPayments($customerId: ID!) { customerPayments(customerId: $customerId) { id salesOrderId amount paidAt } }", { customerId: c.id })
    }).subscribe({
      next: (res) => {
        this.orders.set((res.orders.salesOrders ?? []).slice().sort((a, b) => String(b.soldAt).localeCompare(String(a.soldAt))));
        this.detailsPayments.set(res.payments.customerPayments ?? []);
        const s = this.selectedSale();
        if (s) {
          this.selectedSale.set(this.ordersFor(c.id).find((o) => String(o.id) === String(s.id)) ?? null);
        }
      }
    });
  }
  canRemind(c) {
    return this.customerStats(c).debt > 0 && this.whatsapp.whatsappNumber(c.phone) != null;
  }
  remindDebt(c) {
    if (this.waApi.enabled()) {
      this.reminding.set(true);
      this.error.set(null);
      this.notice.set(null);
      this.waApi.sendDebtReminder(c.id).subscribe({
        next: (r) => {
          this.reminding.set(false);
          const m = r.sendDebtReminder;
          const text = `${c.name}: ${this.waApi.statusText(m)}`;
          if (m.status === "FAILED" || m.status === "SKIPPED")
            this.error.set(text);
          else
            this.notice.set(text);
        },
        error: (e) => {
          this.reminding.set(false);
          this.error.set(e instanceof Error ? e.message : "Could not send the WhatsApp reminder");
        }
      });
      return;
    }
    const unpaid = this.ordersFor(c.id).map((o) => ({ reference: o.referenceNumber || `#${o.id}`, soldAt: o.soldAt, balance: this.orderDebt(o) })).filter((l) => l.balance > 0).sort((a, b) => String(a.soldAt).localeCompare(String(b.soldAt)));
    if (!unpaid.length || !this.whatsapp.openWhatsapp(c.phone, this.whatsapp.debtReminderText(c.name, unpaid))) {
      this.error.set("This customer has no valid WhatsApp number or no unpaid sales.");
    }
  }
  remindAllDebtors() {
    this.bulkConfirmOpen.set(false);
    if (this.reminding())
      return;
    this.reminding.set(true);
    this.error.set(null);
    this.notice.set(null);
    this.waApi.sendDebtReminders().subscribe({
      next: (r) => {
        this.reminding.set(false);
        const { sent, failed, skipped } = r.sendDebtReminders;
        this.notice.set(`WhatsApp: zimetumwa ${sent} / sent ${sent} \xB7 zimeshindwa ${failed} / failed ${failed} \xB7 zimerukwa ${skipped} / skipped ${skipped}`);
      },
      error: (e) => {
        this.reminding.set(false);
        this.error.set(e instanceof Error ? e.message : "Could not send WhatsApp reminders");
      }
    });
  }
  detailsOrders() {
    const c = this.detailsCustomer();
    return c ? this.ordersFor(c.id).slice(0, 10) : [];
  }
  openCreate() {
    this.error.set(null);
    this.editingCustomerId.set(null);
    this.customerForm.reset({ name: "", phone: "", email: "", address: "" });
    this.createOpen.set(true);
  }
  openEdit(c) {
    this.error.set(null);
    this.editingCustomerId.set(String(c.id));
    this.customerForm.reset({
      name: c.name ?? "",
      phone: c.phone ?? "",
      email: c.email ?? "",
      address: c.address ?? ""
    });
    this.createOpen.set(true);
  }
  closeCreate() {
    this.createOpen.set(false);
    this.editingCustomerId.set(null);
  }
  saveCustomer() {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }
    const v = this.customerForm.getRawValue();
    const editingId = this.editingCustomerId();
    this.loading.set(true);
    if (editingId) {
      this.gql.request("mutation UpdateCustomer($input: UpdateCustomerInput!) { updateCustomer(input: $input) { id name phone email address createdAt } }", { input: { id: editingId, name: v.name, phone: v.phone || null, email: v.email || null, address: v.address || null } }).subscribe({
        next: () => {
          this.loading.set(false);
          this.closeCreate();
          this.refresh();
        },
        error: (e) => {
          this.loading.set(false);
          this.error.set(e instanceof Error ? e.message : "Failed to update customer");
        }
      });
      return;
    }
    this.gql.request("mutation CreateCustomer($input: CreateCustomerInput!) { createCustomer(input: $input) { id name phone email address createdAt } }", { input: { name: v.name, phone: v.phone || null, email: v.email || null, address: v.address || null } }).subscribe({
      next: () => {
        this.loading.set(false);
        this.closeCreate();
        this.refresh();
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(e instanceof Error ? e.message : "Failed to create customer");
      }
    });
  }
  static \u0275fac = function CustomersPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CustomersPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CustomersPage, selectors: [["cis-customers-page"]], decls: 107, vars: 100, consts: [[1, "mb-4", "flex", "items-center", "justify-between"], [1, "text-xl", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "text-xs", "text-slate-500", "dark:text-slate-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2", "lg:grid-cols-4", "cis-stat-grid"], [1, "rounded-xl", "bg-white", "dark:bg-slate-800", "p-4", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400"], [1, "mt-2", "text-2xl", "font-extrabold", "text-slate-900", "dark:text-slate-100"], ["data-tone", "red", 1, "rounded-xl", "bg-white", "dark:bg-slate-800", "p-4", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "text-xs", "font-semibold", "text-red-600", "dark:text-red-400"], ["data-tone", "green", 1, "rounded-xl", "bg-white", "dark:bg-slate-800", "p-4", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "mt-4", "rounded-xl", "bg-white", "dark:bg-slate-800", "p-4", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "gap-1", "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "p-1"], ["type", "button", 1, "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", 3, "click", "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-3"], ["type", "button", 1, "rounded-lg", "px-2.5", "py-1.5", "text-[11px]", "font-semibold", 3, "ngClass"], ["type", "text", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", "w-56", 3, "input", "value", "placeholder"], ["type", "button", 1, "rounded-xl", "bg-[#25D366]", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-[#1ebe5b]", "disabled:cursor-not-allowed", "disabled:opacity-60", 3, "disabled"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600"], [1, "mt-3", "overflow-auto", "rounded-xl", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "w-full", "border-collapse", "text-sm"], [1, "bg-slate-50", "dark:bg-slate-700"], [1, "px-3", "py-2", "text-left", "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "border-t", "border-slate-100", "dark:border-slate-700"], [1, "mt-3", "block", 3, "pageSizeChange", "pageIndexChange", "total", "pageSize", "pageIndex"], ["role", "status", 1, "mt-3", "text-sm", "font-semibold", "text-emerald-600", "dark:text-emerald-400"], [1, "mt-3", "text-sm", "text-[#B81104]", "dark:text-red-400"], ["title", "Kumbusha wadaiwa wote? / Remind all debtors?", "message", "Kila mdaiwa mwenye namba ya simu atatumiwa ujumbe wa WhatsApp wenye deni lake. Waliokumbushwa hivi karibuni wataruka. / Every debtor with a phone number gets a WhatsApp reminder of their balance. Customers reminded recently are skipped.", "confirmText", "Tuma / Send", "cancelText", "Ghairi / Cancel", "confirmButtonClass", "bg-[#25D366] hover:bg-[#1ebe5b]", 3, "confirm", "cancel", "open"], ["maxWidthClass", "max-w-lg", 3, "close", "open", "title"], [1, "grid", "gap-3", 3, "ngSubmit", "formGroup"], [3, "form", "fields"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "mt-2", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click"], ["type", "submit", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600", 3, "disabled"], ["maxWidthClass", "max-w-2xl", 3, "close", "open", "title"], ["type", "button", 1, "rounded-lg", "px-2.5", "py-1.5", "text-[11px]", "font-semibold", 3, "click", "ngClass"], ["type", "button", 1, "rounded-xl", "bg-[#25D366]", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-[#1ebe5b]", "disabled:cursor-not-allowed", "disabled:opacity-60", 3, "click", "disabled"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600", 3, "click"], [1, "px-3", "py-2"], [1, "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "px-3", "py-2", "text-slate-900", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "font-semibold", "text-slate-900", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "font-semibold"], [1, "text-red-600", "dark:text-red-400"], [1, "text-emerald-600", "dark:text-emerald-400"], [1, "px-3", "py-2", "text-right"], ["type", "button", 1, "cis-row-action", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "h-3.5", "w-3.5", "shrink-0"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"], ["cx", "12", "cy", "12", "r", "3"], ["type", "button", 1, "cis-row-action"], ["type", "button", 1, "cis-row-action", 3, "disabled"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 8c-1.5 0-3 .5-3 2s1.5 2 3 2 3 .5 3 2-1.5 2-3 2m0-8v2m0 10v2M20 12a8 8 0 11-16 0 8 8 0 0116 0z"], ["type", "button", 1, "cis-row-action", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true", 1, "h-3.5", "w-3.5", "shrink-0", "text-[#25D366]"], ["d", "M12.04 2a9.9 9.9 0 00-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1012.04 2zm0 18.06a8.1 8.1 0 01-4.14-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.13 8.13 0 1113.31-6.07 8.06 8.06 0 01-6.5 9.79z"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"], ["colspan", "6", 1, "px-3", "py-6", "text-center", "text-sm", "text-slate-600", "dark:text-slate-400"], [1, "grid", "grid-cols-2", "gap-x-6", "gap-y-1", "text-xs", "text-slate-600", "dark:text-slate-400"], [1, "font-semibold"], [3, "ngClass"], [1, "mt-3", "flex", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "items-center", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], ["role", "status", 1, "mt-2", "text-xs", "font-semibold", "text-emerald-600", "dark:text-emerald-400"], ["role", "alert", 1, "mt-2", "text-xs", "font-semibold", "text-[#B81104]", "dark:text-red-400"], [1, "mt-3", "grid", "gap-3", "rounded-xl", "border", "border-slate-200", "bg-slate-50", "p-3", "dark:border-slate-600", "dark:bg-slate-700/50", 3, "formGroup"], [1, "mt-3"], [1, "mt-3", "grid", "grid-cols-2", "gap-x-6", "gap-y-1", "rounded-xl", "bg-slate-50", "p-3", "text-xs", "text-slate-600", "dark:bg-slate-700/50", "dark:text-slate-400"], [1, "w-full", "border-collapse", "text-xs"], [1, "px-3", "py-2", "text-left", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "cursor-pointer", "border-t", "border-slate-100", "dark:border-slate-700", 3, "ngClass"], [1, "mt-3", "grid", "gap-3", "rounded-xl", "border", "border-slate-200", "bg-slate-50", "p-3", "dark:border-slate-600", "dark:bg-slate-700/50", 3, "ngSubmit", "formGroup"], [1, "flex", "items-center", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click", "disabled"], ["type", "submit", 1, "rounded-xl", "bg-emerald-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-emerald-600", 3, "disabled"], [1, "mb-1", "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-400"], [1, "overflow-auto", "rounded-xl", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "px-3", "py-2", "text-right", "font-semibold", "text-emerald-600", "dark:text-emerald-400"], [1, "cursor-pointer", "border-t", "border-slate-100", "dark:border-slate-700", 3, "click", "ngClass"], [1, "px-3", "py-2", "text-right", "text-slate-900", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "font-semibold", 3, "ngClass"], ["colspan", "5", 1, "px-3", "py-4", "text-center", "text-slate-500", "dark:text-slate-400"]], template: function CustomersPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h2", 1);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 2);
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(8, "div", 3)(9, "div", 4)(10, "div", 5);
      \u0275\u0275text(11);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 6);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 7)(16, "div", 5);
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 6);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 8);
      \u0275\u0275text(22);
      \u0275\u0275pipe(23, "money");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 4)(25, "div", 5);
      \u0275\u0275text(26);
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 6);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 9)(31, "div", 5);
      \u0275\u0275text(32);
      \u0275\u0275pipe(33, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 6);
      \u0275\u0275text(35);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(36, "div", 10)(37, "div", 11)(38, "div", 12)(39, "button", 13);
      \u0275\u0275listener("click", function CustomersPage_Template_button_click_39_listener() {
        return ctx.setTab("all");
      });
      \u0275\u0275text(40);
      \u0275\u0275pipe(41, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "button", 13);
      \u0275\u0275listener("click", function CustomersPage_Template_button_click_42_listener() {
        return ctx.setTab("debtors");
      });
      \u0275\u0275text(43);
      \u0275\u0275pipe(44, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "button", 13);
      \u0275\u0275listener("click", function CustomersPage_Template_button_click_45_listener() {
        return ctx.setTab("paid");
      });
      \u0275\u0275text(46);
      \u0275\u0275pipe(47, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 14)(49, "div", 12);
      \u0275\u0275repeaterCreate(50, CustomersPage_For_51_Template, 3, 4, "button", 15, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "input", 16);
      \u0275\u0275pipe(53, "translate");
      \u0275\u0275listener("input", function CustomersPage_Template_input_input_52_listener($event) {
        return ctx.onQueryInput($event.target.value);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(54, CustomersPage_Conditional_54_Template, 2, 2, "button", 17);
      \u0275\u0275conditionalCreate(55, CustomersPage_Conditional_55_Template, 3, 3, "button", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 19)(57, "table", 20)(58, "thead", 21)(59, "tr")(60, "th", 22);
      \u0275\u0275text(61);
      \u0275\u0275pipe(62, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "th", 22);
      \u0275\u0275text(64);
      \u0275\u0275pipe(65, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "th", 23);
      \u0275\u0275text(67);
      \u0275\u0275pipe(68, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "th", 23);
      \u0275\u0275text(70);
      \u0275\u0275pipe(71, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "th", 23);
      \u0275\u0275text(73);
      \u0275\u0275pipe(74, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "th", 23);
      \u0275\u0275text(76);
      \u0275\u0275pipe(77, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(78, "tbody");
      \u0275\u0275repeaterCreate(79, CustomersPage_For_80_Template, 26, 15, "tr", 24, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275conditionalCreate(81, CustomersPage_Conditional_81_Template, 4, 3, "tr", 24);
      \u0275\u0275conditionalCreate(82, CustomersPage_Conditional_82_Template, 4, 3, "tr", 24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(83, "cis-pager", 25);
      \u0275\u0275twoWayListener("pageSizeChange", function CustomersPage_Template_cis_pager_pageSizeChange_83_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageSize, $event) || (ctx.pageSize = $event);
        return $event;
      })("pageIndexChange", function CustomersPage_Template_cis_pager_pageIndexChange_83_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageIndex, $event) || (ctx.pageIndex = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(84, CustomersPage_Conditional_84_Template, 2, 1, "div", 26);
      \u0275\u0275conditionalCreate(85, CustomersPage_Conditional_85_Template, 2, 1, "div", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "cis-confirm-dialog", 28);
      \u0275\u0275listener("confirm", function CustomersPage_Template_cis_confirm_dialog_confirm_86_listener() {
        return ctx.remindAllDebtors();
      })("cancel", function CustomersPage_Template_cis_confirm_dialog_cancel_86_listener() {
        return ctx.bulkConfirmOpen.set(false);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "cis-modal", 29);
      \u0275\u0275pipe(88, "translate");
      \u0275\u0275pipe(89, "translate");
      \u0275\u0275listener("close", function CustomersPage_Template_cis_modal_close_87_listener() {
        return ctx.closeCreate();
      });
      \u0275\u0275elementStart(90, "form", 30);
      \u0275\u0275listener("ngSubmit", function CustomersPage_Template_form_ngSubmit_90_listener() {
        return ctx.saveCustomer();
      });
      \u0275\u0275element(91, "cis-form-fields", 31);
      \u0275\u0275elementStart(92, "div", 32);
      \u0275\u0275element(93, "cis-form-fields", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275element(94, "cis-form-fields", 31);
      \u0275\u0275elementStart(95, "div", 33)(96, "button", 34);
      \u0275\u0275listener("click", function CustomersPage_Template_button_click_96_listener() {
        return ctx.closeCreate();
      });
      \u0275\u0275text(97);
      \u0275\u0275pipe(98, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "button", 35);
      \u0275\u0275text(100);
      \u0275\u0275pipe(101, "translate");
      \u0275\u0275pipe(102, "translate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(103, "cis-modal", 36);
      \u0275\u0275pipe(104, "translate");
      \u0275\u0275pipe(105, "translate");
      \u0275\u0275listener("close", function CustomersPage_Template_cis_modal_close_103_listener() {
        return ctx.closeDetails();
      });
      \u0275\u0275conditionalCreate(106, CustomersPage_Conditional_106_Template, 55, 46);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_51_0;
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 51, "customers.title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 53, "customers.subtitle"));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 55, "customers.total"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.statTotalCustomers());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 57, "customers.debtors"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.statDebtors());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 59, ctx.statTotalDebt()));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 61, "customers.frequent"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.statFrequentBuyers());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 63, "customers.paidUp"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.statPaidCustomers());
      \u0275\u0275advance(4);
      \u0275\u0275property("ngClass", ctx.activeTab() === "all" ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow" : "text-slate-500 dark:text-slate-400");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 65, "customers.tabAll"));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", ctx.activeTab() === "debtors" ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow" : "text-slate-500 dark:text-slate-400");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(44, 67, "customers.tabDebtors"));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", ctx.activeTab() === "paid" ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow" : "text-slate-500 dark:text-slate-400");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 69, "customers.tabPaid"));
      \u0275\u0275advance(4);
      \u0275\u0275repeater(\u0275\u0275pureFunction0(99, _c0));
      \u0275\u0275advance(2);
      \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind1(53, 71, "customers.search")))("value", ctx.query());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.activeTab() === "debtors" && ctx.waApi.enabled() && ctx.perm.canEdit("CUSTOMERS") && ctx.statDebtors() > 0 ? 54 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.perm.canCreate("CUSTOMERS") ? 55 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(62, 73, "customers.name"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(65, 75, "customers.phone"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(68, 77, "customers.orders"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(71, 79, "customers.purchases"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(74, 81, "customers.debt"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(77, 83, "common.actions"));
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.displayedCustomers());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.filteredCustomers().length && !ctx.loading() ? 81 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 82 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("total", ctx.filteredCustomers().length);
      \u0275\u0275twoWayProperty("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.notice() ? 84 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 85 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.bulkConfirmOpen());
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.createOpen())("title", ctx.editingCustomerId() ? \u0275\u0275pipeBind1(88, 85, "customers.edit") : \u0275\u0275pipeBind1(89, 87, "customers.new"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.customerForm);
      \u0275\u0275advance();
      \u0275\u0275property("form", ctx.customerForm)("fields", ctx.customerTopFields);
      \u0275\u0275advance(2);
      \u0275\u0275property("form", ctx.customerForm)("fields", ctx.customerMidFields);
      \u0275\u0275advance();
      \u0275\u0275property("form", ctx.customerForm)("fields", ctx.customerBottomFields);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(98, 89, "common.cancel"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editingCustomerId() ? \u0275\u0275pipeBind1(101, 91, "common.save") : \u0275\u0275pipeBind1(102, 93, "common.create"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("open", ctx.detailsCustomer() !== null)("title", ctx.payOpen() ? \u0275\u0275pipeBind1(104, 95, "common.payDebt") : \u0275\u0275pipeBind1(105, 97, "customers.recentSales"));
      \u0275\u0275advance(3);
      \u0275\u0275conditional((tmp_51_0 = ctx.detailsCustomer()) ? 106 : -1, tmp_51_0);
    }
  }, dependencies: [CommonModule, NgClass, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatusGroup, FormGroupDirective, RowActionsMenuComponent, PagerComponent, ModalComponent, ConfirmDialogComponent, CisFormFieldsComponent, DatePipe, MoneyPipe, TranslatePipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=customers.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CustomersPage, [{
    type: Component,
    args: [{ selector: "cis-customers-page", standalone: true, imports: [CommonModule, ReactiveFormsModule, MoneyPipe, TranslatePipe, RowActionsMenuComponent, PagerComponent, ModalComponent, ConfirmDialogComponent, CIS_FORM_IMPORTS], template: `<div class="mb-4 flex items-center justify-between">
  <div>
    <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">{{ 'customers.title' | translate }}</h2>
    <p class="text-xs text-slate-500 dark:text-slate-400">{{ 'customers.subtitle' | translate }}</p>
  </div>
</div>

<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 cis-stat-grid">
  <div class="rounded-xl bg-white dark:bg-slate-800 p-4 ring-1 ring-slate-100 dark:ring-slate-700">
    <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'customers.total' | translate }}</div>
    <div class="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">{{ statTotalCustomers() }}</div>
  </div>
  <div class="rounded-xl bg-white dark:bg-slate-800 p-4 ring-1 ring-slate-100 dark:ring-slate-700" data-tone="red">
    <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'customers.debtors' | translate }}</div>
    <div class="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">{{ statDebtors() }}</div>
    <div class="text-xs font-semibold text-red-600 dark:text-red-400">{{ statTotalDebt() | money }}</div>
  </div>
  <div class="rounded-xl bg-white dark:bg-slate-800 p-4 ring-1 ring-slate-100 dark:ring-slate-700">
    <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'customers.frequent' | translate }}</div>
    <div class="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">{{ statFrequentBuyers() }}</div>
  </div>
  <div class="rounded-xl bg-white dark:bg-slate-800 p-4 ring-1 ring-slate-100 dark:ring-slate-700" data-tone="green">
    <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'customers.paidUp' | translate }}</div>
    <div class="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">{{ statPaidCustomers() }}</div>
  </div>
</div>

<div class="mt-4 rounded-xl bg-white dark:bg-slate-800 p-4 ring-1 ring-slate-100 dark:ring-slate-700">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex gap-1 rounded-xl bg-slate-100 dark:bg-slate-700 p-1">
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-xs font-semibold"
        [ngClass]="activeTab() === 'all' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow' : 'text-slate-500 dark:text-slate-400'"
        (click)="setTab('all')"
      >{{ 'customers.tabAll' | translate }}</button>
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-xs font-semibold"
        [ngClass]="activeTab() === 'debtors' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow' : 'text-slate-500 dark:text-slate-400'"
        (click)="setTab('debtors')"
      >{{ 'customers.tabDebtors' | translate }}</button>
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-xs font-semibold"
        [ngClass]="activeTab() === 'paid' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow' : 'text-slate-500 dark:text-slate-400'"
        (click)="setTab('paid')"
      >{{ 'customers.tabPaid' | translate }}</button>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <div class="flex gap-1 rounded-xl bg-slate-100 dark:bg-slate-700 p-1">
        @for (p of ['week', 'month', 'year', 'all']; track p) {
          <button type="button"
            class="rounded-lg px-2.5 py-1.5 text-[11px] font-semibold"
            [ngClass]="period() === p ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow' : 'text-slate-500 dark:text-slate-400'"
            (click)="setPeriod($any(p))"
          >{{ ('customers.period.' + p) | translate }}</button>
        }
      </div>
      <input
        class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 w-56"
        type="text"
        [value]="query()"
        (input)="onQueryInput($any($event.target).value)"
        placeholder="{{ 'customers.search' | translate }}"
        />
      @if (activeTab() === 'debtors' && waApi.enabled() && perm.canEdit('CUSTOMERS') && statDebtors() > 0) {
        <button
          type="button"
          class="rounded-xl bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-60"
          [disabled]="reminding()"
          (click)="bulkConfirmOpen.set(true)"
          >
          {{ reminding() ? 'Inatuma\u2026' : 'Kumbusha wadaiwa wote / Remind all' }}
        </button>
      }
      @if (perm.canCreate('CUSTOMERS')) {
        <button
          type="button"
          class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-600"
          (click)="openCreate()"
          >
          + {{ 'customers.new' | translate }}
        </button>
      }
    </div>
  </div>

  <div class="mt-3 overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">
    <table class="w-full border-collapse text-sm">
      <thead class="bg-slate-50 dark:bg-slate-700">
        <tr>
          <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.name' | translate }}</th>
          <th class="px-3 py-2 text-left text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.phone' | translate }}</th>
          <th class="px-3 py-2 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.orders' | translate }}</th>
          <th class="px-3 py-2 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.purchases' | translate }}</th>
          <th class="px-3 py-2 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.debt' | translate }}</th>
          <th class="px-3 py-2 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'common.actions' | translate }}</th>
        </tr>
      </thead>
      <tbody>
        @for (c of displayedCustomers(); track c) {
          <tr class="border-t border-slate-100 dark:border-slate-700">
            <td class="px-3 py-2">
              <div class="font-semibold text-slate-900 dark:text-slate-100">{{ c.name }}</div>
              @if (c.address) {
                <div class="text-xs text-slate-500 dark:text-slate-400">{{ c.address }}</div>
              }
            </td>
            <td class="px-3 py-2 text-slate-900 dark:text-slate-300">{{ c.phone || '-' }}</td>
            <td class="px-3 py-2 text-right font-semibold text-slate-900 dark:text-slate-300">{{ customerStats(c).orderCount }}</td>
            <td class="px-3 py-2 text-right font-semibold text-slate-900 dark:text-slate-300">{{ customerStats(c).totalPurchases | money }}</td>
            <td class="px-3 py-2 text-right font-semibold">
              @if (customerStats(c).debt > 0) {
                <span class="text-red-600 dark:text-red-400">{{ customerStats(c).debt | money }}</span>
              }
              @if (customerStats(c).debt <= 0) {
                <span class="text-emerald-600 dark:text-emerald-400">-</span>
              }
            </td>
            <td class="px-3 py-2 text-right">
              <cis-row-actions>
                <button class="cis-row-action" type="button" (click)="toggleDetails(c)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                  {{ 'common.details' | translate }}
                </button>
                @if (customerStats(c).debt > 0 && perm.canEdit('CUSTOMERS')) {
                  <button class="cis-row-action" type="button" (click)="openPayFromRow(c)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.5 0-3 .5-3 2s1.5 2 3 2 3 .5 3 2-1.5 2-3 2m0-8v2m0 10v2M20 12a8 8 0 11-16 0 8 8 0 0116 0z" /></svg>
                    {{ 'customers.addPayment' | translate }}
                  </button>
                }
                @if (canRemind(c)) {
                  <button class="cis-row-action" type="button" [disabled]="reminding()" (click)="remindDebt(c)">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="h-3.5 w-3.5 shrink-0 text-[#25D366]" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 00-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1012.04 2zm0 18.06a8.1 8.1 0 01-4.14-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.13 8.13 0 1113.31-6.07 8.06 8.06 0 01-6.5 9.79z"/></svg>
                    Remind on WhatsApp
                  </button>
                }
                @if (perm.canEdit('CUSTOMERS')) {
                  <button class="cis-row-action" type="button" (click)="openEdit(c)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    {{ 'common.edit' | translate }}
                  </button>
                }
              </cis-row-actions>
            </td>
          </tr>
        }

        @if (!filteredCustomers().length && !loading()) {
          <tr class="border-t border-slate-100 dark:border-slate-700">
            <td class="px-3 py-6 text-center text-sm text-slate-600 dark:text-slate-400" colspan="6">{{ 'customers.empty' | translate }}</td>
          </tr>
        }
        @if (loading()) {
          <tr class="border-t border-slate-100 dark:border-slate-700">
            <td class="px-3 py-6 text-center text-sm text-slate-600 dark:text-slate-400" colspan="6">{{ 'common.loading' | translate }}</td>
          </tr>
        }
      </tbody>
    </table>
  </div>

  <cis-pager class="mt-3 block" [total]="filteredCustomers().length" [(pageSize)]="pageSize" [(pageIndex)]="pageIndex" />

  @if (notice()) {
    <div class="mt-3 text-sm font-semibold text-emerald-600 dark:text-emerald-400" role="status">{{ notice() }}</div>
  }
  @if (error()) {
    <div class="mt-3 text-sm text-[#B81104] dark:text-red-400">{{ error() }}</div>
  }
</div>

<cis-confirm-dialog
  [open]="bulkConfirmOpen()"
  title="Kumbusha wadaiwa wote? / Remind all debtors?"
  message="Kila mdaiwa mwenye namba ya simu atatumiwa ujumbe wa WhatsApp wenye deni lake. Waliokumbushwa hivi karibuni wataruka. / Every debtor with a phone number gets a WhatsApp reminder of their balance. Customers reminded recently are skipped."
  confirmText="Tuma / Send"
  cancelText="Ghairi / Cancel"
  confirmButtonClass="bg-[#25D366] hover:bg-[#1ebe5b]"
  (confirm)="remindAllDebtors()"
  (cancel)="bulkConfirmOpen.set(false)"
/>

<cis-modal
  [open]="createOpen()"
  [title]="editingCustomerId() ? ('customers.edit' | translate) : ('customers.new' | translate)"
  maxWidthClass="max-w-lg"
  (close)="closeCreate()"
  >
  <form class="grid gap-3" [formGroup]="customerForm" (ngSubmit)="saveCustomer()">
    <cis-form-fields [form]="customerForm" [fields]="customerTopFields" />
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <cis-form-fields [form]="customerForm" [fields]="customerMidFields" />
    </div>
    <cis-form-fields [form]="customerForm" [fields]="customerBottomFields" />

    <div class="mt-2 flex items-center justify-end gap-2">
      <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="closeCreate()">{{ 'common.cancel' | translate }}</button>
      <button type="submit" class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-600" [disabled]="loading()">
        {{ editingCustomerId() ? ('common.save' | translate) : ('common.create' | translate) }}
      </button>
    </div>
  </form>
</cis-modal>

<cis-modal
  [open]="detailsCustomer() !== null"
  [title]="payOpen() ? ('common.payDebt' | translate) : ('customers.recentSales' | translate)"
  maxWidthClass="max-w-2xl"
  (close)="closeDetails()"
  >
  @if (detailsCustomer(); as c) {
    <div class="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
      <div><span class="font-semibold">{{ 'customers.name' | translate }}:</span> {{ c.name }}</div>
      <div><span class="font-semibold">{{ 'customers.phone' | translate }}:</span> {{ c.phone || '-' }}</div>
      @if (c.email) {
        <div><span class="font-semibold">{{ 'customers.email' | translate }}:</span> {{ c.email }}</div>
      }
      @if (c.address) {
        <div><span class="font-semibold">{{ 'customers.address' | translate }}:</span> {{ c.address }}</div>
      }
      <div><span class="font-semibold">{{ 'customers.debt' | translate }}:</span> <span [ngClass]="customerStats(c).debt > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'">{{ customerStats(c).debt | money }}</span></div>
    </div>
    <div class="mt-3 flex items-center justify-between gap-2">
      <span
        class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
        [ngClass]="customerStats(c).debt > 0 ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'"
        >
        {{ customerStats(c).debt > 0 ? ('customers.tabDebtors' | translate) : ('customers.paidBadge' | translate) }}
      </span>
      @if (customerStats(c).debt > 0 && perm.canEdit('CUSTOMERS')) {
        <button
          type="button"
          class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-600"
          (click)="openPay()"
          >
          {{ 'customers.addPayment' | translate }}
        </button>
      }
      @if (canRemind(c)) {
        <button
          type="button"
          class="rounded-xl bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-60"
          [disabled]="reminding()"
          (click)="remindDebt(c)"
          >
          {{ reminding() ? 'Inatuma\u2026' : 'Remind on WhatsApp' }}
        </button>
      }
    </div>
    @if (notice()) {
      <div class="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400" role="status">{{ notice() }}</div>
    }
    @if (error()) {
      <div class="mt-2 text-xs font-semibold text-[#B81104] dark:text-red-400" role="alert">{{ error() }}</div>
    }
    @if (payOpen()) {
      <form class="mt-3 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-600 dark:bg-slate-700/50" [formGroup]="paymentForm" (ngSubmit)="savePayment()">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <cis-form-fields [form]="paymentForm" [fields]="paymentFields" />
        </div>
        <div class="flex items-center justify-end gap-2">
          <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="payOpen.set(false)" [disabled]="paying()">{{ 'common.cancel' | translate }}</button>
          <button type="submit" class="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600" [disabled]="paying()">
            {{ paying() ? ('common.loading' | translate) : ('customers.savePayment' | translate) }}
          </button>
        </div>
      </form>
    }
    @if (detailsPayments().length) {
      <div class="mt-3">
        <div class="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">{{ 'customers.paymentHistory' | translate }}</div>
        <div class="overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">
          <table class="w-full border-collapse text-xs">
            <thead class="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.date' | translate }}</th>
                <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.order' | translate }}</th>
                <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.amount' | translate }}</th>
              </tr>
            </thead>
            <tbody>
              @for (p of detailsPayments(); track p) {
                <tr class="border-t border-slate-100 dark:border-slate-700">
                  <td class="px-3 py-2 text-slate-900 dark:text-slate-300">{{ p.paidAt | date:'yyyy-MM-dd' }}</td>
                  <td class="px-3 py-2 text-slate-900 dark:text-slate-300">#{{ p.salesOrderId }}</td>
                  <td class="px-3 py-2 text-right font-semibold text-emerald-600 dark:text-emerald-400">{{ p.amount | money }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    }
    @if (selectedSale(); as s) {
      <div class="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-700/50 dark:text-slate-400">
        <div><span class="font-semibold">{{ 'customers.date' | translate }}:</span> {{ s.soldAt | date:'yyyy-MM-dd' }}</div>
        <div><span class="font-semibold">{{ 'common.seller' | translate }}:</span> {{ s.soldBy || '-' }}</div>
        <div><span class="font-semibold">{{ 'customers.method' | translate }}:</span> {{ s.paymentMethod || '-' }}</div>
        <div><span class="font-semibold">{{ 'customers.received' | translate }}:</span> {{ (s.amountReceived ?? orderNet(s)) | money }}</div>
      </div>
    }
    <div class="mt-3 overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">
      <table class="w-full border-collapse text-xs">
        <thead class="bg-slate-50 dark:bg-slate-700">
          <tr>
            <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.date' | translate }}</th>
            <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.method' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'common.total' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.received' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'customers.debt' | translate }}</th>
          </tr>
        </thead>
        <tbody>
          @for (o of detailsOrders(); track o) {
            <tr class="cursor-pointer border-t border-slate-100 dark:border-slate-700" [ngClass]="selectedSale() === o ? 'bg-pink-50 dark:bg-pink-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-700/40'" (click)="selectSale(o)">
              <td class="px-3 py-2 text-slate-900 dark:text-slate-300">{{ o.soldAt | date:'yyyy-MM-dd' }}</td>
              <td class="px-3 py-2 text-slate-900 dark:text-slate-300">{{ o.paymentMethod || '-' }}</td>
              <td class="px-3 py-2 text-right font-semibold text-slate-900 dark:text-slate-300">{{ orderNet(o) | money }}</td>
              <td class="px-3 py-2 text-right text-slate-900 dark:text-slate-300">{{ (o.amountReceived ?? orderNet(o)) | money }}</td>
              <td class="px-3 py-2 text-right font-semibold" [ngClass]="orderDebt(o) > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'">{{ orderDebt(o) | money }}</td>
            </tr>
          }
          @if (!detailsOrders().length) {
            <tr>
              <td class="px-3 py-4 text-center text-slate-500 dark:text-slate-400" colspan="5">{{ 'customers.noSales' | translate }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  }
</cis-modal>
`, styles: ["/* src/app/features/customers/customers.page.scss */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=customers.page.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CustomersPage, { className: "CustomersPage", filePath: "app/features/customers/customers.page.ts", lineNumber: 56 });
})();
export {
  CustomersPage
};
//# sourceMappingURL=chunk-EUMPYJ6P.js.map
