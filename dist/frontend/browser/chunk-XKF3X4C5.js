import {
  PermissionMatrixComponent
} from "./chunk-IQPF337Z.js";
import {
  CIS_TABLE_IMPORTS,
  CisCellDirective,
  CisDataTableComponent
} from "./chunk-2AZVXFMG.js";
import {
  CIS_FORM_IMPORTS,
  CisFieldTplDirective,
  CisFormFieldsComponent
} from "./chunk-64NI7GJF.js";
import "./chunk-2ASZAHQT.js";
import "./chunk-PU3GLBLC.js";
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
import "./chunk-YBZUVDR6.js";
import {
  TranslatePipe
} from "./chunk-NI4MFNYK.js";
import {
  BranchContext,
  CommonModule,
  Component,
  GraphqlService,
  NgClass,
  UpperCasePipe,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-YVWVIYO4.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-Y5RQAIA6.js";

// src/app/features/users/users.page.ts
function UsersPage_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function UsersPage_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "common.createUser"), " ");
  }
}
function UsersPage_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function UsersPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success());
  }
}
function UsersPage_ng_template_14_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r3);
  }
}
function UsersPage_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, UsersPage_ng_template_14_For_1_Template, 2, 1, "span", 16, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const u_r4 = ctx.$implicit;
    \u0275\u0275repeater(u_r4.roles);
  }
}
function UsersPage_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r5 = ctx.$implicit;
    \u0275\u0275classProp("text-[#B81104]", !u_r5.active)("dark\\:text-red-400", !u_r5.active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r5.active ? \u0275\u0275pipeBind1(2, 5, "common.active") : \u0275\u0275pipeBind1(3, 7, "common.inactive"));
  }
}
function UsersPage_ng_template_16_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function UsersPage_ng_template_16_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const u_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(u_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 19);
    \u0275\u0275element(2, "path", 24);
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
function UsersPage_ng_template_16_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function UsersPage_ng_template_16_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const u_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDelete(u_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 19);
    \u0275\u0275element(2, "path", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "common.delete"), " ");
  }
}
function UsersPage_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "cis-row-actions")(1, "button", 18);
    \u0275\u0275listener("click", function UsersPage_ng_template_16_Template_button_click_1_listener() {
      const u_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openProfile(u_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 19);
    \u0275\u0275element(3, "path", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, UsersPage_ng_template_16_Conditional_6_Template, 5, 3, "button", 21);
    \u0275\u0275conditionalCreate(7, UsersPage_ng_template_16_Conditional_7_Template, 5, 3, "button", 22);
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "button", 18);
    \u0275\u0275listener("click", function UsersPage_ng_template_16_Template_button_click_8_listener() {
      const u_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetails(u_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(9, "svg", 19);
    \u0275\u0275element(10, "path", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "users.viewProfile"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.perm.canEdit("USERS_ROLES") ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.perm.canDelete("USERS_ROLES") ? 7 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 6, "users.moreDetails"), " ");
  }
}
function UsersPage_Conditional_17_ng_template_17_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 46)(1, "input", 47);
    \u0275\u0275listener("change", function UsersPage_Conditional_17_ng_template_17_For_9_Template_input_change_1_listener() {
      const b_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleViewBranch(b_r12.code));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-pink-50", ctx_r1.viewBranchesSel().has(b_r12.code))("border-pink-300", ctx_r1.viewBranchesSel().has(b_r12.code));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.viewBranchesSel().has(b_r12.code));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", b_r12.code, " ");
  }
}
function UsersPage_Conditional_17_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 43);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 44);
    \u0275\u0275repeaterCreate(8, UsersPage_Conditional_17_ng_template_17_For_9_Template, 3, 6, "label", 45, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "users.viewBranches"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, "users.viewBranchesHelp"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.viewBranchOptions(ctx_r1.form.value.branchId));
  }
}
function UsersPage_Conditional_17_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function UsersPage_Conditional_17_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success());
  }
}
function UsersPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 27);
    \u0275\u0275listener("click", function UsersPage_Conditional_17_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeCreate());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 28)(3, "div", 29);
    \u0275\u0275listener("click", function UsersPage_Conditional_17_Template_div_click_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(4, "div", 30)(5, "div")(6, "div", 8);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 31);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 32);
    \u0275\u0275listener("click", function UsersPage_Conditional_17_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeCreate());
    });
    \u0275\u0275text(14, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "form", 33);
    \u0275\u0275listener("ngSubmit", function UsersPage_Conditional_17_Template_form_ngSubmit_15_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.create());
    });
    \u0275\u0275elementStart(16, "cis-form-fields", 34);
    \u0275\u0275template(17, UsersPage_Conditional_17_ng_template_17_Template, 10, 6, "ng-template", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, UsersPage_Conditional_17_Conditional_18_Template, 2, 1, "div", 36);
    \u0275\u0275conditionalCreate(19, UsersPage_Conditional_17_Conditional_19_Template, 2, 1, "div", 37);
    \u0275\u0275elementStart(20, "div", 38)(21, "button", 39);
    \u0275\u0275listener("click", function UsersPage_Conditional_17_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeCreate());
    });
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 40);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 11, "common.createUser"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(11, 13, "common.rolesAvailable"), ": ", ctx_r1.roles().join(", ") || \u0275\u0275pipeBind1(12, 15, "common.loading"));
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275property("form", ctx_r1.form)("fields", ctx_r1.createFields);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.error() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.success() ? 19 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 17, "common.close"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.form.invalid || ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 19, "common.create"), " ");
  }
}
function UsersPage_Conditional_18_Conditional_3_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "span", 54);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 55);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r15 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "users.viewBranches"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r15.viewBranches.join(", "));
  }
}
function UsersPage_Conditional_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275listener("click", function UsersPage_Conditional_18_Conditional_3_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "div", 30)(2, "div", 49)(3, "div", 50);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "div", 8);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 51);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 32);
    \u0275\u0275listener("click", function UsersPage_Conditional_18_Conditional_3_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeProfile());
    });
    \u0275\u0275text(12, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 52)(14, "div", 53)(15, "span", 54);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 55);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 53)(21, "span", 54);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 55);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(27, UsersPage_Conditional_18_Conditional_3_Conditional_27_Template, 6, 4, "div", 53);
    \u0275\u0275elementStart(28, "div", 53)(29, "span", 54);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 56);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "translate");
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 57)(37, "button", 58);
    \u0275\u0275listener("click", function UsersPage_Conditional_18_Conditional_3_Template_button_click_37_listener() {
      const u_r15 = \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.closeProfile();
      return \u0275\u0275resetView(ctx_r1.openDetails(u_r15));
    });
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r15 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 12, u_r15.name == null ? null : u_r15.name.charAt(0)));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(u_r15.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r15.email);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 14, "common.roles"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r15.roles.join(", "));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 16, "common.branch"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r15.branchName || u_r15.branchCode || \u0275\u0275pipeBind1(26, 18, "common.allBranches"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((u_r15.viewBranches == null ? null : u_r15.viewBranches.length) ? 27 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 20, "common.status"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", u_r15.active ? "text-emerald-600 dark:text-emerald-400" : "text-[#B81104] dark:text-red-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r15.active ? \u0275\u0275pipeBind1(34, 22, "common.active") : \u0275\u0275pipeBind1(35, 24, "common.inactive"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(39, 26, "users.moreDetails"), " ");
  }
}
function UsersPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 27);
    \u0275\u0275listener("click", function UsersPage_Conditional_18_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeProfile());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 28);
    \u0275\u0275conditionalCreate(3, UsersPage_Conditional_18_Conditional_3_Template, 40, 28, "div", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.profileUser()) ? 3 : -1, tmp_1_0);
  }
}
function UsersPage_Conditional_19_Conditional_3_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Conditional_3_For_20_Template_button_click_0_listener() {
      const t_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.detailsTab.set(t_r19.key));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.detailsTab() === t_r19.key ? t_r19.key === "danger" ? "bg-red-500 text-white shadow-sm" : "bg-pink-500 text-white shadow-sm" : t_r19.key === "danger" ? "bg-red-50 text-[#B81104] hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, t_r19.label));
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success());
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_24_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74)(1, "div", 75);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r20 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "users.viewBranches"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r20.viewBranches.join(", "));
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 74)(2, "div", 75);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 76);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 74)(8, "div", 75);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 76);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 74)(14, "div", 75);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 76);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 74)(20, "div", 75);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 76);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, UsersPage_Conditional_19_Conditional_3_Conditional_24_Conditional_26_Template, 6, 4, "div", 74);
    \u0275\u0275elementStart(27, "div", 74)(28, "div", 75);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 77);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "translate");
    \u0275\u0275pipe(34, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 12, "common.name"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r20.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 14, "common.email"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r20.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 16, "common.roles"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r20.roles.join(", "));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 18, "common.branch"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r20.branchName || u_r20.branchCode || \u0275\u0275pipeBind1(25, 20, "common.allBranches"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((u_r20.viewBranches == null ? null : u_r20.viewBranches.length) ? 26 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 22, "common.status"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", u_r20.active ? "text-emerald-600 dark:text-emerald-400" : "text-[#B81104] dark:text-red-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r20.active ? \u0275\u0275pipeBind1(33, 24, "common.active") : \u0275\u0275pipeBind1(34, 26, "common.inactive"));
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_25_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 79)(1, "input", 82);
    \u0275\u0275listener("change", function UsersPage_Conditional_19_Conditional_3_Conditional_25_For_6_Template_input_change_1_listener() {
      const r_r23 = \u0275\u0275restoreView(_r22).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleRole(r_r23));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r23 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.roleSel().has(r_r23) ? "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-700 dark:bg-violet-900/30 dark:text-violet-300" : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.roleSel().has(r_r23));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", r_r23, " ");
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 51);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 78);
    \u0275\u0275repeaterCreate(5, UsersPage_Conditional_19_Conditional_3_Conditional_25_For_6_Template, 3, 3, "label", 79, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 80)(8, "button", 81);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Conditional_3_Conditional_25_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveRoles());
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 43);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "users.details.rolesHint"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.roles());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.loading() || ctx_r1.roleSel().size === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, "common.save"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 8, "users.details.rolesNote"));
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "cis-permission-matrix", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r20 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ownerId", u_r20.id);
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_27_ng_template_2_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 46)(1, "input", 47);
    \u0275\u0275listener("change", function UsersPage_Conditional_19_Conditional_3_Conditional_27_ng_template_2_For_6_Template_input_change_1_listener() {
      const b_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.toggleViewBranch(b_r26.code));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r26 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275classProp("bg-pink-50", ctx_r1.viewBranchesSel().has(b_r26.code))("border-pink-300", ctx_r1.viewBranchesSel().has(b_r26.code));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.viewBranchesSel().has(b_r26.code));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", b_r26.code, " ");
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_27_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44);
    \u0275\u0275repeaterCreate(5, UsersPage_Conditional_19_Conditional_3_Conditional_27_ng_template_2_For_6_Template, 3, 6, "label", 45, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "users.viewBranches"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.viewBranchOptions(ctx_r1.editForm.value.branchId));
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 84);
    \u0275\u0275listener("ngSubmit", function UsersPage_Conditional_19_Conditional_3_Conditional_27_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveEdit());
    });
    \u0275\u0275elementStart(1, "cis-form-fields", 34);
    \u0275\u0275template(2, UsersPage_Conditional_19_Conditional_3_Conditional_27_ng_template_2_Template, 7, 3, "ng-template", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 38)(4, "button", 40);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance();
    \u0275\u0275property("form", ctx_r1.editForm)("fields", ctx_r1.editFields);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.editForm.invalid || ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "common.save"), " ");
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_28_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Conditional_3_Conditional_28_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const u_r20 = \u0275\u0275nextContext(2);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDelete(u_r20));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "common.delete"));
  }
}
function UsersPage_Conditional_19_Conditional_3_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 72)(1, "div", 85)(2, "div", 86);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 87);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 78)(11, "button", 88);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Conditional_3_Conditional_28_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleActive());
    });
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, UsersPage_Conditional_19_Conditional_3_Conditional_28_Conditional_15_Template, 3, 3, "button", 89);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r20 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", u_r20.active ? \u0275\u0275pipeBind1(4, 6, "users.details.disableTitle") : \u0275\u0275pipeBind1(5, 8, "users.details.enableTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", u_r20.active ? \u0275\u0275pipeBind1(8, 10, "users.details.disableDesc") : \u0275\u0275pipeBind1(9, 12, "users.details.enableDesc"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", u_r20.active ? "bg-red-500 hover:bg-red-600" : "bg-emerald-500 hover:bg-emerald-600")("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", u_r20.active ? \u0275\u0275pipeBind1(13, 14, "users.details.disableBtn") : \u0275\u0275pipeBind1(14, 16, "users.details.enableBtn"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.perm.canDelete("USERS_ROLES") ? 15 : -1);
  }
}
function UsersPage_Conditional_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Conditional_3_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r17);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "div", 49)(2, "div", 50);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 61)(6, "div", 62)(7, "div", 63);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 64);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 65);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 66);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Conditional_3_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275text(17, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 67);
    \u0275\u0275repeaterCreate(19, UsersPage_Conditional_19_Conditional_3_For_20_Template, 3, 4, "button", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, UsersPage_Conditional_19_Conditional_3_Conditional_21_Template, 2, 1, "div", 4);
    \u0275\u0275conditionalCreate(22, UsersPage_Conditional_19_Conditional_3_Conditional_22_Template, 2, 1, "div", 5);
    \u0275\u0275elementStart(23, "div", 69);
    \u0275\u0275conditionalCreate(24, UsersPage_Conditional_19_Conditional_3_Conditional_24_Template, 35, 28, "div", 70);
    \u0275\u0275conditionalCreate(25, UsersPage_Conditional_19_Conditional_3_Conditional_25_Template, 14, 10, "div");
    \u0275\u0275conditionalCreate(26, UsersPage_Conditional_19_Conditional_3_Conditional_26_Template, 2, 1, "div");
    \u0275\u0275conditionalCreate(27, UsersPage_Conditional_19_Conditional_3_Conditional_27_Template, 7, 7, "form", 71);
    \u0275\u0275conditionalCreate(28, UsersPage_Conditional_19_Conditional_3_Conditional_28_Template, 16, 18, "div", 72);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r20 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 14, u_r20.name == null ? null : u_r20.name.charAt(0)));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(u_r20.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", u_r20.active ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" : "bg-red-100 text-[#B81104] dark:bg-red-900/40 dark:text-red-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r20.active ? \u0275\u0275pipeBind1(11, 16, "common.active") : \u0275\u0275pipeBind1(12, 18, "common.inactive"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3("", u_r20.email, " \xB7 ", u_r20.roles.join(", "), " \xB7 ", u_r20.branchName || u_r20.branchCode || \u0275\u0275pipeBind1(15, 20, "common.allBranches"));
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.detailsTabs);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.error() ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.success() ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.detailsTab() === "profile" ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.detailsTab() === "roles" ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.detailsTab() === "permissions" ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.detailsTab() === "edit" ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.detailsTab() === "danger" ? 28 : -1);
  }
}
function UsersPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 27);
    \u0275\u0275listener("click", function UsersPage_Conditional_19_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 28);
    \u0275\u0275conditionalCreate(3, UsersPage_Conditional_19_Conditional_3_Template, 29, 22, "div", 59);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.detailsUser()) ? 3 : -1, tmp_1_0);
  }
}
function UsersPage_Conditional_20_ng_template_15_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 46)(1, "input", 47);
    \u0275\u0275listener("change", function UsersPage_Conditional_20_ng_template_15_For_6_Template_input_change_1_listener() {
      const b_r31 = \u0275\u0275restoreView(_r30).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleViewBranch(b_r31.code));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r31 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-pink-50", ctx_r1.viewBranchesSel().has(b_r31.code))("border-pink-300", ctx_r1.viewBranchesSel().has(b_r31.code));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.viewBranchesSel().has(b_r31.code));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", b_r31.code, " ");
  }
}
function UsersPage_Conditional_20_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44);
    \u0275\u0275repeaterCreate(5, UsersPage_Conditional_20_ng_template_15_For_6_Template, 3, 6, "label", 45, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "users.viewBranches"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.viewBranchOptions(ctx_r1.editForm.value.branchId));
  }
}
function UsersPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 27);
    \u0275\u0275listener("click", function UsersPage_Conditional_20_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEdit());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 28)(3, "div", 29);
    \u0275\u0275listener("click", function UsersPage_Conditional_20_Template_div_click_3_listener($event) {
      \u0275\u0275restoreView(_r29);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(4, "div", 30)(5, "div")(6, "div", 8);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 31);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 32);
    \u0275\u0275listener("click", function UsersPage_Conditional_20_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEdit());
    });
    \u0275\u0275text(12, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "form", 33);
    \u0275\u0275listener("ngSubmit", function UsersPage_Conditional_20_Template_form_ngSubmit_13_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveEdit());
    });
    \u0275\u0275elementStart(14, "cis-form-fields", 34);
    \u0275\u0275template(15, UsersPage_Conditional_20_ng_template_15_Template, 7, 3, "ng-template", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 38)(17, "button", 39);
    \u0275\u0275listener("click", function UsersPage_Conditional_20_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEdit());
    });
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 40);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, "common.editUser"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r1.editingUser()) == null ? null : tmp_2_0.email);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance();
    \u0275\u0275property("form", ctx_r1.editForm)("fields", ctx_r1.editFields);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 10, "common.close"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.editForm.invalid || ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 12, "common.save"), " ");
  }
}
function UsersPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 27);
    \u0275\u0275listener("click", function UsersPage_Conditional_21_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDelete());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 28)(3, "div", 91);
    \u0275\u0275listener("click", function UsersPage_Conditional_21_Template_div_click_3_listener($event) {
      \u0275\u0275restoreView(_r32);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(4, "div", 8);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 31);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementStart(10, "b");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, "? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 92)(14, "button", 39);
    \u0275\u0275listener("click", function UsersPage_Conditional_21_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDelete());
    });
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 93);
    \u0275\u0275listener("click", function UsersPage_Conditional_21_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDelete());
    });
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, "common.deleteUser"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "common.deleteUserConfirm"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r1.pendingDelete()) == null ? null : tmp_3_0.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 10, "common.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 12, "common.delete"), " ");
  }
}
var UsersPage = class _UsersPage {
  gql;
  perm = inject(PermissionService);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  success = signal(null, ...ngDevMode ? [{ debugName: "success" }] : []);
  users = signal([], ...ngDevMode ? [{ debugName: "users" }] : []);
  userCols = [
    { key: "name", label: "common.name" },
    { key: "email", label: "common.email" },
    { key: "roles", label: "common.roles", type: "template" },
    { key: "branch", label: "common.branch", value: (u) => u.branchName || u.branchCode || "\u2014" },
    { key: "status", label: "common.status", type: "template" },
    { key: "actions", label: "common.actions", align: "right", type: "template" }
  ];
  roles = signal([], ...ngDevMode ? [{ debugName: "roles" }] : []);
  createOpen = signal(false, ...ngDevMode ? [{ debugName: "createOpen" }] : []);
  editOpen = signal(false, ...ngDevMode ? [{ debugName: "editOpen" }] : []);
  editingUser = signal(null, ...ngDevMode ? [{ debugName: "editingUser" }] : []);
  deleteOpen = signal(false, ...ngDevMode ? [{ debugName: "deleteOpen" }] : []);
  pendingDelete = signal(null, ...ngDevMode ? [{ debugName: "pendingDelete" }] : []);
  profileOpen = signal(false, ...ngDevMode ? [{ debugName: "profileOpen" }] : []);
  profileUser = signal(null, ...ngDevMode ? [{ debugName: "profileUser" }] : []);
  detailsOpen = signal(false, ...ngDevMode ? [{ debugName: "detailsOpen" }] : []);
  detailsUser = signal(null, ...ngDevMode ? [{ debugName: "detailsUser" }] : []);
  detailsTab = signal("profile", ...ngDevMode ? [{ debugName: "detailsTab" }] : []);
  detailsTabs = [
    { key: "profile", label: "users.details.tabProfile" },
    { key: "roles", label: "users.details.tabRoles" },
    { key: "permissions", label: "users.details.tabPermissions" },
    { key: "edit", label: "users.details.tabEdit" },
    { key: "danger", label: "users.details.tabDanger" }
  ];
  /** Selected roles inside the Assign Roles tab. */
  roleSel = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{ debugName: "roleSel" }] : []);
  fb = inject(FormBuilder);
  branchCtx = inject(BranchContext);
  form = this.fb.group({
    name: ["", [Validators.required]],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required]],
    role: ["STOREKEEPER", [Validators.required]],
    branchId: [null]
  });
  editForm = this.fb.group({
    name: ["", [Validators.required]],
    email: ["", [Validators.required, Validators.email]],
    password: [""],
    role: ["STOREKEEPER", [Validators.required]],
    branchId: [null]
  });
  /** Extra branches the user may view read-only (excludes their home branch). */
  viewBranchesSel = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{ debugName: "viewBranchesSel" }] : []);
  roleOptions = () => this.roles().map((r) => ({ value: r, label: r }));
  branchOptions = () => [
    { value: null, label: "common.allBranches" },
    ...this.branchCtx.options().map((b) => ({ value: b.id, label: `${b.name} (${b.code})` }))
  ];
  createFields = [
    { key: "name", label: "common.name", required: true },
    { key: "email", label: "common.email", type: "email", required: true },
    { key: "password", label: "common.password", type: "password", required: true },
    { key: "role", label: "common.role", type: "select", options: this.roleOptions },
    { key: "branchId", label: "common.branch", type: "select", options: this.branchOptions },
    { key: "viewBranches", label: "users.viewBranches", type: "template", hide: () => !this.form.value.branchId }
  ];
  editFields = [
    { key: "name", label: "common.name", required: true },
    { key: "email", label: "common.email", type: "email", required: true },
    { key: "password", label: "common.newPassword", type: "password", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022" },
    { key: "role", label: "common.role", type: "select", options: this.roleOptions },
    { key: "branchId", label: "common.branch", type: "select", options: this.branchOptions },
    { key: "viewBranches", label: "users.viewBranches", type: "template", hide: () => !this.editForm.value.branchId }
  ];
  toggleViewBranch(code) {
    const next = new Set(this.viewBranchesSel());
    if (next.has(code))
      next.delete(code);
    else
      next.add(code);
    this.viewBranchesSel.set(next);
  }
  /** Branch options minus the chosen home branch — home already grants full access. */
  viewBranchOptions(formBranchId) {
    const home = this.branchCtx.options().find((b) => b.id === formBranchId)?.code;
    return this.branchCtx.options().filter((b) => b.code !== home);
  }
  constructor(gql) {
    this.gql = gql;
    this.perm.load();
    this.load();
  }
  openCreate() {
    this.success.set(null);
    this.error.set(null);
    this.viewBranchesSel.set(/* @__PURE__ */ new Set());
    this.createOpen.set(true);
  }
  closeCreate() {
    this.createOpen.set(false);
    this.form.reset({ name: "", email: "", password: "", role: "STOREKEEPER" });
  }
  openProfile(user) {
    this.profileUser.set(user);
    this.profileOpen.set(true);
  }
  closeProfile() {
    this.profileOpen.set(false);
    this.profileUser.set(null);
  }
  openDetails(user) {
    this.detailsUser.set(user);
    this.detailsTab.set("profile");
    this.roleSel.set(new Set(user.roles ?? []));
    this.error.set(null);
    this.success.set(null);
    this.editForm.reset({
      name: user.name,
      email: user.email,
      password: "",
      role: user.roles[0] ?? "STOREKEEPER",
      branchId: user.branchId ?? null
    });
    this.editingUser.set(user);
    this.viewBranchesSel.set(new Set(user.viewBranches ?? []));
    this.detailsOpen.set(true);
  }
  closeDetails() {
    this.detailsOpen.set(false);
    this.detailsUser.set(null);
  }
  toggleRole(name) {
    const next = new Set(this.roleSel());
    if (next.has(name))
      next.delete(name);
    else
      next.add(name);
    this.roleSel.set(next);
  }
  saveRoles() {
    const user = this.detailsUser();
    if (!user)
      return;
    if (this.roleSel().size === 0) {
      this.error.set("Select at least one role");
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    this.success.set(null);
    const mutation = `mutation SetUserRoles($input: SetUserRolesInput!) {
      setUserRoles(input: $input) { id name email active roles branchId branchCode branchName viewBranches }
    }`;
    this.gql.request(mutation, {
      input: { userId: user.id, roles: [...this.roleSel()] }
    }).subscribe({
      next: (res) => {
        const updated = res.setUserRoles;
        this.detailsUser.set(__spreadProps(__spreadValues({}, user), { roles: updated.roles }));
        this.users.set(this.users().map((u) => u.id === user.id ? __spreadProps(__spreadValues({}, u), { roles: updated.roles }) : u));
        this.success.set("Roles updated \u2014 the user gets them on next login/refresh");
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to update roles");
        this.loading.set(false);
      }
    });
  }
  toggleActive() {
    const user = this.detailsUser();
    if (!user)
      return;
    this.loading.set(true);
    this.error.set(null);
    this.success.set(null);
    const mutation = `mutation SetUserActive($input: SetUserActiveInput!) {
      setUserActive(input: $input) { id name email active roles branchId branchCode branchName viewBranches }
    }`;
    this.gql.request(mutation, {
      input: { userId: user.id, active: !user.active }
    }).subscribe({
      next: (res) => {
        const updated = res.setUserActive;
        this.detailsUser.set(__spreadProps(__spreadValues({}, user), { active: updated.active }));
        this.users.set(this.users().map((u) => u.id === user.id ? __spreadProps(__spreadValues({}, u), { active: updated.active }) : u));
        this.success.set(updated.active ? "User enabled" : "User disabled");
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to update status");
        this.loading.set(false);
      }
    });
  }
  load() {
    this.loading.set(true);
    this.error.set(null);
    this.success.set(null);
    const qUsers = `query { users { id name email plainPassword active roles branchId branchCode branchName viewBranches } }`;
    const qRoles = `query { roles }`;
    this.gql.request(qUsers).subscribe({
      next: (res) => {
        this.users.set(res.users);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to load users");
        this.loading.set(false);
      }
    });
    this.gql.request(qRoles).subscribe({
      next: (res) => this.roles.set(res.roles),
      error: () => {
      }
    });
  }
  create() {
    if (this.form.invalid)
      return;
    this.loading.set(true);
    this.error.set(null);
    const raw = this.form.getRawValue();
    const role = String(raw.role || "").trim();
    const roles = role ? [role] : [];
    const mutation = `mutation CreateUser($input: CreateUserInput!) { createUser(input: $input) { id name email plainPassword active roles branchId branchCode branchName viewBranches } }`;
    this.gql.request(mutation, {
      input: {
        name: raw.name,
        email: raw.email,
        password: raw.password,
        roles,
        branchId: raw.branchId || null,
        viewBranches: [...this.viewBranchesSel()]
      }
    }).subscribe({
      next: () => {
        this.closeCreate();
        this.success.set("User created");
        this.load();
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to create user");
        this.loading.set(false);
      }
    });
  }
  openEdit(user) {
    this.editingUser.set(user);
    this.editForm.reset({
      name: user.name,
      email: user.email,
      password: "",
      role: user.roles[0] ?? "STOREKEEPER",
      branchId: user.branchId ?? null
    });
    this.viewBranchesSel.set(new Set(user.viewBranches ?? []));
    this.error.set(null);
    this.success.set(null);
    this.editOpen.set(true);
  }
  closeEdit() {
    this.editOpen.set(false);
    this.editingUser.set(null);
  }
  saveEdit() {
    const user = this.editingUser();
    if (!user || this.editForm.invalid)
      return;
    this.loading.set(true);
    this.error.set(null);
    const raw = this.editForm.getRawValue();
    const role = String(raw.role || "").trim();
    const roles = role ? [role] : [];
    const password = (raw.password || "").trim();
    const mutation = `mutation UpdateUser($input: UpdateUserInput!) { updateUser(input: $input) { id name email plainPassword active roles branchId branchCode branchName viewBranches } }`;
    this.gql.request(mutation, {
      input: {
        userId: user.id,
        name: raw.name,
        email: raw.email,
        password: password || null,
        roles,
        branchId: raw.branchId || null,
        viewBranches: [...this.viewBranchesSel()]
      }
    }).subscribe({
      next: (res) => {
        const updated = res.updateUser;
        if (this.detailsOpen() && this.detailsUser()?.id === user.id) {
          this.detailsUser.set(__spreadValues(__spreadValues({}, user), updated));
          this.success.set("User updated");
        } else {
          this.closeEdit();
          this.success.set("User updated");
        }
        this.load();
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to update user");
        this.loading.set(false);
      }
    });
  }
  openDelete(user) {
    this.pendingDelete.set(user);
    this.deleteOpen.set(true);
  }
  closeDelete() {
    this.deleteOpen.set(false);
    this.pendingDelete.set(null);
  }
  confirmDelete() {
    const user = this.pendingDelete();
    if (!user)
      return;
    this.loading.set(true);
    this.error.set(null);
    const mutation = `mutation DeleteUser($userId: ID!) { deleteUser(userId: $userId) }`;
    this.gql.request(mutation, { userId: user.id }).subscribe({
      next: () => {
        this.closeDelete();
        this.closeDetails();
        this.success.set("User deleted");
        this.load();
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to delete user");
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function UsersPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UsersPage)(\u0275\u0275directiveInject(GraphqlService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsersPage, selectors: [["cis-users-page"]], decls: 22, vars: 13, consts: [[1, "flex", "items-center"], [1, "text-xl", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "ml-auto", "flex", "items-center", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600"], [1, "mt-2", "text-sm", "text-[#B81104]", "dark:text-red-400"], [1, "mt-2", "text-sm", "text-pink-500", "dark:text-pink-400"], [1, "mt-4"], [1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-4", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "text-base", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "mt-3"], [3, "columns", "rows"], ["cisCell", "roles"], ["cisCell", "status"], ["cisCell", "actions"], [1, "cis-modal-overlay", "fixed", "inset-0", "z-50"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600", 3, "click"], [1, "mr-1", "inline-block", "rounded-full", "bg-violet-50", "px-2", "py-0.5", "text-[11px]", "font-bold", "text-violet-700", "dark:bg-violet-900/30", "dark:text-violet-300"], [1, "text-slate-800", "dark:text-slate-300"], ["type", "button", 1, "cis-row-action", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "h-3.5", "w-3.5", "shrink-0"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0"], ["type", "button", 1, "cis-row-action"], ["type", "button", 1, "cis-row-action", "cis-row-action-danger"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M8.25 4.5l7.5 7.5-7.5 7.5"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"], ["type", "button", 1, "cis-row-action", "cis-row-action-danger", 3, "click"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"], [1, "absolute", "inset-0", "bg-slate-900/40", 3, "click"], [1, "absolute", "inset-0", "flex", "items-center", "justify-center", "p-4"], [1, "w-full", "max-w-md", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700", 3, "click"], [1, "flex", "items-start", "justify-between", "gap-4"], [1, "mt-1", "text-xs", "text-slate-500", "dark:text-slate-400"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click"], [1, "mt-4", "grid", "gap-3", 3, "ngSubmit", "formGroup"], [3, "form", "fields"], ["cisField", "viewBranches"], [1, "text-sm", "text-[#B81104]", "dark:text-red-400"], [1, "text-sm", "text-pink-500", "dark:text-pink-400"], [1, "mt-1", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", "hover:bg-slate-200", "dark:hover:bg-slate-600", 3, "click"], ["type", "submit", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "disabled"], [1, "grid", "gap-1.5"], [1, "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "text-[11px]", "text-slate-500", "dark:text-slate-400"], [1, "flex", "flex-wrap", "gap-2"], [1, "flex", "cursor-pointer", "items-center", "gap-1.5", "rounded-lg", "border", "border-slate-200", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-slate-700", "hover:bg-slate-50", "dark:border-slate-600", "dark:text-slate-300", "dark:hover:bg-slate-700", 3, "bg-pink-50", "border-pink-300"], [1, "flex", "cursor-pointer", "items-center", "gap-1.5", "rounded-lg", "border", "border-slate-200", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-slate-700", "hover:bg-slate-50", "dark:border-slate-600", "dark:text-slate-300", "dark:hover:bg-slate-700"], ["type", "checkbox", 1, "h-3.5", "w-3.5", "accent-pink-500", 3, "change", "checked"], [1, "w-full", "max-w-md", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-pink-500", "text-lg", "font-bold", "text-white"], [1, "text-xs", "text-slate-500", "dark:text-slate-400"], [1, "mt-4", "grid", "gap-2", "text-sm"], [1, "flex", "justify-between", "rounded-xl", "bg-slate-50", "px-3", "py-2", "dark:bg-slate-700/40"], [1, "text-slate-500", "dark:text-slate-400"], [1, "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "font-semibold", 3, "ngClass"], [1, "mt-4", "flex", "justify-end"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", 3, "click"], [1, "flex", "max-h-[92vh]", "w-full", "max-w-4xl", "flex-col", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700"], [1, "flex", "max-h-[92vh]", "w-full", "max-w-4xl", "flex-col", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700", 3, "click"], [1, "min-w-0"], [1, "flex", "items-center", "gap-2"], [1, "truncate", "text-base", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-bold", 3, "ngClass"], [1, "truncate", "text-xs", "text-slate-500", "dark:text-slate-400"], ["type", "button", 1, "ml-auto", "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click"], [1, "mt-4", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "rounded-xl", "px-3", "py-2", "text-xs", "font-semibold", "transition", 3, "ngClass"], [1, "mt-3", "min-h-0", "flex-1", "overflow-y-auto"], [1, "grid", "gap-2", "text-sm", "sm:grid-cols-2"], [1, "grid", "max-w-lg", "gap-3", 3, "formGroup"], [1, "max-w-lg"], ["type", "button", 1, "rounded-xl", "px-3", "py-2", "text-xs", "font-semibold", "transition", 3, "click", "ngClass"], [1, "rounded-xl", "bg-slate-50", "px-3", "py-2", "dark:bg-slate-700/40"], [1, "text-[11px]", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400"], [1, "mt-0.5", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "mt-0.5", "font-semibold", 3, "ngClass"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], [1, "flex", "cursor-pointer", "items-center", "gap-2", "rounded-xl", "border", "px-3", "py-2", "text-sm", "font-semibold", "transition", 3, "ngClass"], [1, "mt-4", "flex", "items-center", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "click", "disabled"], ["type", "checkbox", 1, "h-4", "w-4", "accent-violet-500", 3, "change", "checked"], ["ownerKind", "user", 3, "ownerId"], [1, "grid", "max-w-lg", "gap-3", 3, "ngSubmit", "formGroup"], [1, "rounded-2xl", "border", "border-red-200", "bg-red-50", "p-4", "dark:border-red-800", "dark:bg-red-900/20"], [1, "text-sm", "font-bold", "text-[#B81104]", "dark:text-red-300"], [1, "mt-1", "text-xs", "text-red-700", "dark:text-red-300"], ["type", "button", 1, "rounded-xl", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "click", "ngClass", "disabled"], ["type", "button", 1, "rounded-xl", "bg-white", "px-4", "py-2", "text-sm", "font-semibold", "text-[#B81104]", "ring-1", "ring-red-200", "hover:bg-red-50", "dark:bg-slate-800", "dark:text-red-300", "dark:ring-red-800"], ["type", "button", 1, "rounded-xl", "bg-white", "px-4", "py-2", "text-sm", "font-semibold", "text-[#B81104]", "ring-1", "ring-red-200", "hover:bg-red-50", "dark:bg-slate-800", "dark:text-red-300", "dark:ring-red-800", 3, "click"], [1, "w-full", "max-w-sm", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-xl", "ring-1", "ring-slate-200", "dark:ring-slate-700", 3, "click"], [1, "mt-4", "flex", "items-center", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-[#B81104]", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "disabled:cursor-not-allowed", "disabled:opacity-70", 3, "click", "disabled"]], template: function UsersPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      \u0275\u0275text(2, "Users");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 2);
      \u0275\u0275conditionalCreate(4, UsersPage_Conditional_4_Template, 3, 3, "button", 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(5, UsersPage_Conditional_5_Template, 2, 1, "div", 4);
      \u0275\u0275conditionalCreate(6, UsersPage_Conditional_6_Template, 2, 1, "div", 5);
      \u0275\u0275elementStart(7, "div", 6)(8, "section", 7)(9, "h3", 8);
      \u0275\u0275text(10);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 9)(13, "cis-data-table", 10);
      \u0275\u0275template(14, UsersPage_ng_template_14_Template, 2, 0, "ng-template", 11)(15, UsersPage_ng_template_15_Template, 4, 9, "ng-template", 12)(16, UsersPage_ng_template_16_Template, 13, 8, "ng-template", 13);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(17, UsersPage_Conditional_17_Template, 27, 21, "div", 14);
      \u0275\u0275conditionalCreate(18, UsersPage_Conditional_18_Template, 4, 1, "div", 14);
      \u0275\u0275conditionalCreate(19, UsersPage_Conditional_19_Template, 4, 1, "div", 14);
      \u0275\u0275conditionalCreate(20, UsersPage_Conditional_20_Template, 23, 14, "div", 14);
      \u0275\u0275conditionalCreate(21, UsersPage_Conditional_21_Template, 20, 14, "div", 14);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.perm.canCreate("USERS_ROLES") ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() && !ctx.detailsOpen() && !ctx.createOpen() && !ctx.editOpen() ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.success() && !ctx.detailsOpen() ? 6 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 11, "common.list"));
      \u0275\u0275advance(3);
      \u0275\u0275property("columns", ctx.userCols)("rows", ctx.users());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.createOpen() ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.profileOpen() ? 18 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.detailsOpen() ? 19 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.editOpen() ? 20 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.deleteOpen() ? 21 : -1);
    }
  }, dependencies: [CommonModule, NgClass, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatusGroup, FormGroupDirective, RowActionsMenuComponent, PermissionMatrixComponent, CisDataTableComponent, CisCellDirective, CisFormFieldsComponent, CisFieldTplDirective, UpperCasePipe, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsersPage, [{
    type: Component,
    args: [{ selector: "cis-users-page", standalone: true, imports: [CommonModule, ReactiveFormsModule, TranslatePipe, RowActionsMenuComponent, PermissionMatrixComponent, CIS_TABLE_IMPORTS, CIS_FORM_IMPORTS], template: `<div class="flex items-center">
  <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Users</h2>
  <div class="ml-auto flex items-center gap-2">
    @if (perm.canCreate('USERS_ROLES')) {
      <button
        type="button"
        class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-600"
        (click)="openCreate()"
        >
        {{ 'common.createUser' | translate }}
      </button>
    }
  </div>
</div>

@if (error() && !detailsOpen() && !createOpen() && !editOpen()) {
  <div class="mt-2 text-sm text-[#B81104] dark:text-red-400">{{ error() }}</div>
}
@if (success() && !detailsOpen()) {
  <div class="mt-2 text-sm text-pink-500 dark:text-pink-400">{{ success() }}</div>
}

<div class="mt-4">
  <section class="rounded-2xl bg-white dark:bg-slate-800 p-4 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
    <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ 'common.list' | translate }}</h3>

    <div class="mt-3">
      <cis-data-table [columns]="userCols" [rows]="users()">
        <ng-template cisCell="roles" let-u>
          @for (r of u.roles; track r) {
            <span
              class="mr-1 inline-block rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-bold text-violet-700 dark:bg-violet-900/30 dark:text-violet-300"
            >{{ r }}</span>
          }
        </ng-template>
        <ng-template cisCell="status" let-u>
          <span class="text-slate-800 dark:text-slate-300" [class.text-[#B81104]]="!u.active" [class.dark\\:text-red-400]="!u.active">{{ u.active ? ('common.active' | translate) : ('common.inactive' | translate) }}</span>
        </ng-template>
        <ng-template cisCell="actions" let-u>
          <cis-row-actions>
            <button
              type="button"
              class="cis-row-action"
              (click)="openProfile(u)"
              >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0" /></svg>
              {{ 'users.viewProfile' | translate }}
            </button>
            @if (perm.canEdit('USERS_ROLES')) {
              <button
                type="button"
                class="cis-row-action"
                (click)="openEdit(u)"
                >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                {{ 'common.edit' | translate }}
              </button>
            }
            @if (perm.canDelete('USERS_ROLES')) {
              <button
                type="button"
                class="cis-row-action cis-row-action-danger"
                (click)="openDelete(u)"
                >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                {{ 'common.delete' | translate }}
              </button>
            }
            <button
              type="button"
              class="cis-row-action"
              (click)="openDetails(u)"
              >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              {{ 'users.moreDetails' | translate }}
            </button>
          </cis-row-actions>
        </ng-template>
      </cis-data-table>
    </div>
  </section>
</div>

<!-- Create user -->
@if (createOpen()) {
  <div class="cis-modal-overlay fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/40" (click)="closeCreate()"></div>
    <div class="absolute inset-0 flex items-center justify-center p-4">
      <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ 'common.createUser' | translate }}</div>
            <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ 'common.rolesAvailable' | translate }}: {{ roles().join(', ') || ('common.loading' | translate) }}</div>
          </div>
          <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="closeCreate()">\u2715</button>
        </div>
        <form class="mt-4 grid gap-3" [formGroup]="form" (ngSubmit)="create()">
          <cis-form-fields [form]="form" [fields]="createFields">
            <ng-template cisField="viewBranches">
              <div class="grid gap-1.5">
                <div class="text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'users.viewBranches' | translate }}</div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ 'users.viewBranchesHelp' | translate }}</div>
                <div class="flex flex-wrap gap-2">
                  @for (b of viewBranchOptions(form.value.branchId); track b) {
                    <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700" [class.bg-pink-50]="viewBranchesSel().has(b.code)" [class.border-pink-300]="viewBranchesSel().has(b.code)">
                      <input type="checkbox" class="h-3.5 w-3.5 accent-pink-500" [checked]="viewBranchesSel().has(b.code)" (change)="toggleViewBranch(b.code)" />
                      {{ b.code }}
                    </label>
                  }
                </div>
              </div>
            </ng-template>
          </cis-form-fields>
          @if (error()) {
            <div class="text-sm text-[#B81104] dark:text-red-400">{{ error() }}</div>
          }
          @if (success()) {
            <div class="text-sm text-pink-500 dark:text-pink-400">{{ success() }}</div>
          }
          <div class="mt-1 flex items-center justify-end gap-2">
            <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600" (click)="closeCreate()">
              {{ 'common.close' | translate }}
            </button>
            <button
              class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
              [disabled]="form.invalid || loading()"
              >
              {{ 'common.create' | translate }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
}

<!-- View profile -->
@if (profileOpen()) {
  <div class="cis-modal-overlay fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/40" (click)="closeProfile()"></div>
    <div class="absolute inset-0 flex items-center justify-center p-4">
      @if (profileUser(); as u) {
        <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="grid h-12 w-12 place-items-center rounded-2xl bg-pink-500 text-lg font-bold text-white">{{ u.name?.charAt(0) | uppercase }}</div>
              <div>
                <div class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ u.name }}</div>
                <div class="text-xs text-slate-500 dark:text-slate-400">{{ u.email }}</div>
              </div>
            </div>
            <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="closeProfile()">\u2715</button>
          </div>
          <div class="mt-4 grid gap-2 text-sm">
            <div class="flex justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
              <span class="text-slate-500 dark:text-slate-400">{{ 'common.roles' | translate }}</span>
              <span class="font-semibold text-slate-900 dark:text-slate-100">{{ u.roles.join(', ') }}</span>
            </div>
            <div class="flex justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
              <span class="text-slate-500 dark:text-slate-400">{{ 'common.branch' | translate }}</span>
              <span class="font-semibold text-slate-900 dark:text-slate-100">{{ u.branchName || u.branchCode || ('common.allBranches' | translate) }}</span>
            </div>
            @if (u.viewBranches?.length) {
              <div class="flex justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                <span class="text-slate-500 dark:text-slate-400">{{ 'users.viewBranches' | translate }}</span>
                <span class="font-semibold text-slate-900 dark:text-slate-100">{{ u.viewBranches!.join(', ') }}</span>
              </div>
            }
            <div class="flex justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
              <span class="text-slate-500 dark:text-slate-400">{{ 'common.status' | translate }}</span>
              <span class="font-semibold" [ngClass]="u.active ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#B81104] dark:text-red-400'">{{ u.active ? ('common.active' | translate) : ('common.inactive' | translate) }}</span>
            </div>
          </div>
          <div class="mt-4 flex justify-end">
            <button type="button" class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white" (click)="closeProfile(); openDetails(u)">
              {{ 'users.moreDetails' | translate }}
            </button>
          </div>
        </div>
      }
    </div>
  </div>
}

<!-- More Details (tabs) -->
@if (detailsOpen()) {
  <div class="cis-modal-overlay fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/40" (click)="closeDetails()"></div>
    <div class="absolute inset-0 flex items-center justify-center p-4">
      @if (detailsUser(); as u) {
        <div class="flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">
          <!-- Header -->
          <div class="flex items-center gap-3">
            <div class="grid h-12 w-12 place-items-center rounded-2xl bg-pink-500 text-lg font-bold text-white">{{ u.name?.charAt(0) | uppercase }}</div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <div class="truncate text-base font-semibold text-slate-900 dark:text-slate-100">{{ u.name }}</div>
                <span class="rounded-full px-2 py-0.5 text-[10px] font-bold" [ngClass]="u.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-red-100 text-[#B81104] dark:bg-red-900/40 dark:text-red-300'">{{ u.active ? ('common.active' | translate) : ('common.inactive' | translate) }}</span>
              </div>
              <div class="truncate text-xs text-slate-500 dark:text-slate-400">{{ u.email }} \xB7 {{ u.roles.join(', ') }} \xB7 {{ u.branchName || u.branchCode || ('common.allBranches' | translate) }}</div>
            </div>
            <button type="button" class="ml-auto rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="closeDetails()">\u2715</button>
          </div>
          <!-- Tabs -->
          <div class="mt-4 flex flex-wrap gap-2">
            @for (t of detailsTabs; track t) {
              <button
                type="button"
                class="rounded-xl px-3 py-2 text-xs font-semibold transition"
          [ngClass]="detailsTab() === t.key\r
            ? (t.key === 'danger' ? 'bg-red-500 text-white shadow-sm' : 'bg-pink-500 text-white shadow-sm')\r
            : (t.key === 'danger' ? 'bg-red-50 text-[#B81104] hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600')"\r
                (click)="detailsTab.set(t.key)"
              >{{ t.label | translate }}</button>
            }
          </div>
          @if (error()) {
            <div class="mt-2 text-sm text-[#B81104] dark:text-red-400">{{ error() }}</div>
          }
          @if (success()) {
            <div class="mt-2 text-sm text-pink-500 dark:text-pink-400">{{ success() }}</div>
          }
          <!-- Tab content -->
          <div class="mt-3 min-h-0 flex-1 overflow-y-auto">
            <!-- Profile -->
            @if (detailsTab() === 'profile') {
              <div class="grid gap-2 text-sm sm:grid-cols-2">
                <div class="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                  <div class="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'common.name' | translate }}</div>
                  <div class="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{{ u.name }}</div>
                </div>
                <div class="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                  <div class="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'common.email' | translate }}</div>
                  <div class="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{{ u.email }}</div>
                </div>
                <div class="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                  <div class="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'common.roles' | translate }}</div>
                  <div class="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{{ u.roles.join(', ') }}</div>
                </div>
                <div class="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                  <div class="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'common.branch' | translate }}</div>
                  <div class="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{{ u.branchName || u.branchCode || ('common.allBranches' | translate) }}</div>
                </div>
                @if (u.viewBranches?.length) {
                  <div class="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                    <div class="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'users.viewBranches' | translate }}</div>
                    <div class="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{{ u.viewBranches!.join(', ') }}</div>
                  </div>
                }
                <div class="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-700/40">
                  <div class="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'common.status' | translate }}</div>
                  <div class="mt-0.5 font-semibold" [ngClass]="u.active ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#B81104] dark:text-red-400'">{{ u.active ? ('common.active' | translate) : ('common.inactive' | translate) }}</div>
                </div>
              </div>
            }
            <!-- Assign roles -->
            @if (detailsTab() === 'roles') {
              <div>
                <div class="text-xs text-slate-500 dark:text-slate-400">{{ 'users.details.rolesHint' | translate }}</div>
                <div class="mt-3 flex flex-wrap gap-2">
                  @for (r of roles(); track r) {
                    <label
                      class="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition"
              [ngClass]="roleSel().has(r)\r
                ? 'border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-700 dark:bg-violet-900/30 dark:text-violet-300'\r
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700'"\r
                      >
                      <input type="checkbox" class="h-4 w-4 accent-violet-500" [checked]="roleSel().has(r)" (change)="toggleRole(r)" />
                      {{ r }}
                    </label>
                  }
                </div>
                <div class="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                    [disabled]="loading() || roleSel().size === 0"
                    (click)="saveRoles()"
                  >{{ 'common.save' | translate }}</button>
                  <span class="text-[11px] text-slate-500 dark:text-slate-400">{{ 'users.details.rolesNote' | translate }}</span>
                </div>
              </div>
            }
            <!-- Permissions -->
            @if (detailsTab() === 'permissions') {
              <div>
                <cis-permission-matrix ownerKind="user" [ownerId]="u.id" />
              </div>
            }
            <!-- Edit user -->
            @if (detailsTab() === 'edit') {
              <form class="grid max-w-lg gap-3" [formGroup]="editForm" (ngSubmit)="saveEdit()">
                <cis-form-fields [form]="editForm" [fields]="editFields">
                  <ng-template cisField="viewBranches">
                    <div class="grid gap-1.5">
                      <div class="text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'users.viewBranches' | translate }}</div>
                      <div class="flex flex-wrap gap-2">
                        @for (b of viewBranchOptions(editForm.value.branchId); track b) {
                          <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700" [class.bg-pink-50]="viewBranchesSel().has(b.code)" [class.border-pink-300]="viewBranchesSel().has(b.code)">
                            <input type="checkbox" class="h-3.5 w-3.5 accent-pink-500" [checked]="viewBranchesSel().has(b.code)" (change)="toggleViewBranch(b.code)" />
                            {{ b.code }}
                          </label>
                        }
                      </div>
                    </div>
                  </ng-template>
                </cis-form-fields>
                <div class="mt-1 flex items-center justify-end gap-2">
                  <button
                    class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                    type="submit"
                    [disabled]="editForm.invalid || loading()"
                    >
                    {{ 'common.save' | translate }}
                  </button>
                </div>
              </form>
            }
            <!-- Disable / danger -->
            @if (detailsTab() === 'danger') {
              <div class="max-w-lg">
                <div class="rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
                  <div class="text-sm font-bold text-[#B81104] dark:text-red-300">
                    {{ u.active ? ('users.details.disableTitle' | translate) : ('users.details.enableTitle' | translate) }}
                  </div>
                  <div class="mt-1 text-xs text-red-700 dark:text-red-300">
                    {{ u.active ? ('users.details.disableDesc' | translate) : ('users.details.enableDesc' | translate) }}
                  </div>
                  <div class="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      class="rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                      [ngClass]="u.active ? 'bg-red-500 hover:bg-red-600' : 'bg-emerald-500 hover:bg-emerald-600'"
                      [disabled]="loading()"
                      (click)="toggleActive()"
                      >
                      {{ u.active ? ('users.details.disableBtn' | translate) : ('users.details.enableBtn' | translate) }}
                    </button>
                    @if (perm.canDelete('USERS_ROLES')) {
                      <button
                        type="button"
                        class="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#B81104] ring-1 ring-red-200 hover:bg-red-50 dark:bg-slate-800 dark:text-red-300 dark:ring-red-800"
                        (click)="openDelete(u)"
                      >{{ 'common.delete' | translate }}</button>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      }
    </div>
  </div>
}

<!-- Edit user (standalone) -->
@if (editOpen()) {
  <div class="cis-modal-overlay fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/40" (click)="closeEdit()"></div>
    <div class="absolute inset-0 flex items-center justify-center p-4">
      <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ 'common.editUser' | translate }}</div>
            <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ editingUser()?.email }}</div>
          </div>
          <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="closeEdit()">\u2715</button>
        </div>
        <form class="mt-4 grid gap-3" [formGroup]="editForm" (ngSubmit)="saveEdit()">
          <cis-form-fields [form]="editForm" [fields]="editFields">
            <ng-template cisField="viewBranches">
              <div class="grid gap-1.5">
                <div class="text-xs font-semibold text-slate-600 dark:text-slate-300">{{ 'users.viewBranches' | translate }}</div>
                <div class="flex flex-wrap gap-2">
                  @for (b of viewBranchOptions(editForm.value.branchId); track b) {
                    <label class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700" [class.bg-pink-50]="viewBranchesSel().has(b.code)" [class.border-pink-300]="viewBranchesSel().has(b.code)">
                      <input type="checkbox" class="h-3.5 w-3.5 accent-pink-500" [checked]="viewBranchesSel().has(b.code)" (change)="toggleViewBranch(b.code)" />
                      {{ b.code }}
                    </label>
                  }
                </div>
              </div>
            </ng-template>
          </cis-form-fields>
          <div class="mt-1 flex items-center justify-end gap-2">
            <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600" (click)="closeEdit()">
              {{ 'common.close' | translate }}
            </button>
            <button
              class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
              [disabled]="editForm.invalid || loading()"
              >
              {{ 'common.save' | translate }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
}

<!-- Delete user -->
@if (deleteOpen()) {
  <div class="cis-modal-overlay fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/40" (click)="closeDelete()"></div>
    <div class="absolute inset-0 flex items-center justify-center p-4">
      <div class="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-700" (click)="$event.stopPropagation()">
        <div class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ 'common.deleteUser' | translate }}</div>
        <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {{ 'common.deleteUserConfirm' | translate }} <b>{{ pendingDelete()?.name }}</b>?
        </div>
        <div class="mt-4 flex items-center justify-end gap-2">
          <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600" (click)="closeDelete()">
            {{ 'common.cancel' | translate }}
          </button>
          <button type="button" class="rounded-xl bg-[#B81104] px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70" [disabled]="loading()" (click)="confirmDelete()">
            {{ 'common.delete' | translate }}
          </button>
        </div>
      </div>
    </div>
  </div>
}
` }]
  }], () => [{ type: GraphqlService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsersPage, { className: "UsersPage", filePath: "app/features/users/users.page.ts", lineNumber: 63 });
})();
export {
  UsersPage
};
//# sourceMappingURL=chunk-XKF3X4C5.js.map
