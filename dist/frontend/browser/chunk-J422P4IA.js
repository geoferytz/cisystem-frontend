import {
  PendingReceivingService
} from "./chunk-EYCA7UZJ.js";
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
  PermissionService
} from "./chunk-XHETWVNB.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-M3DWOT55.js";
import {
  BranchContext,
  CommonModule,
  Component,
  DatePipe,
  EventEmitter,
  GraphqlService,
  Input,
  Output,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-YVWVIYO4.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-Y5RQAIA6.js";

// src/app/features/purchasing/repurchase.types.ts
var orderFields = "id supplier invoiceNumber createdAt createdBy activation receivedPurchaseId branch lines { productId sku productName quantity buyingPrice sellingPrice batchNumber expiryDate location }";

// src/app/features/purchasing/pending-repurchases.component.ts
function PendingRepurchasesComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.notice());
  }
}
function PendingRepurchasesComponent_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function PendingRepurchasesComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.emptyText);
  }
}
function PendingRepurchasesComponent_Conditional_0_For_14_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function PendingRepurchasesComponent_Conditional_0_For_14_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const order_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteTarget.set(order_r4));
    });
    \u0275\u0275text(1, "Delete");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function PendingRepurchasesComponent_Conditional_0_For_14_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function PendingRepurchasesComponent_Conditional_0_For_14_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const order_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openReceipt(order_r4));
    });
    \u0275\u0275text(1, "Receive");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function PendingRepurchasesComponent_Conditional_0_For_14_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "money");
    \u0275\u0275pipe(8, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", line_r6.productName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r6.sku);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", line_r6.quantity, " pcs \xB7 Buying ", \u0275\u0275pipeBind1(7, 5, line_r6.buyingPrice), " \xB7 Selling ", \u0275\u0275pipeBind1(8, 7, line_r6.sellingPrice));
  }
}
function PendingRepurchasesComponent_Conditional_0_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 13)(1, "div", 10)(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 6);
    \u0275\u0275conditionalCreate(14, PendingRepurchasesComponent_Conditional_0_For_14_Conditional_14_Template, 2, 1, "button", 15);
    \u0275\u0275conditionalCreate(15, PendingRepurchasesComponent_Conditional_0_For_14_Conditional_15_Template, 2, 1, "button", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "details")(17, "summary");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(19, PendingRepurchasesComponent_Conditional_0_For_14_For_20_Template, 9, 9, "div", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const order_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(order_r4.supplier || "Repurchase order");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", order_r4.invoiceNumber || order_r4.id.slice(0, 8), " \xB7 ", \u0275\u0275pipeBind2(7, 8, order_r4.createdAt, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(order_r4.activation ? "New product \u2014 pending receipt" : "Pending receipt");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, ctx_r1.orderTotal(order_r4.lines)));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canDeleteOrder() ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canReceive() ? 15 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("View ", order_r4.lines.length, " product(s)");
    \u0275\u0275advance();
    \u0275\u0275repeater(order_r4.lines);
  }
}
function PendingRepurchasesComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9)(1, "div", 10)(2, "div")(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 6)(8, "button", 7);
    \u0275\u0275listener("click", function PendingRepurchasesComponent_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.refresh());
    });
    \u0275\u0275text(9, "Refresh");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(10, PendingRepurchasesComponent_Conditional_0_Conditional_10_Template, 2, 1, "p", 11);
    \u0275\u0275conditionalCreate(11, PendingRepurchasesComponent_Conditional_0_Conditional_11_Template, 2, 1, "p", 5);
    \u0275\u0275conditionalCreate(12, PendingRepurchasesComponent_Conditional_0_Conditional_12_Template, 2, 1, "p", 12);
    \u0275\u0275repeaterCreate(13, PendingRepurchasesComponent_Conditional_0_For_14_Template, 21, 13, "article", 13, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("rp-panel-flat", ctx_r1.flat);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.subtitle);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.notice() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.error() && !ctx_r1.receiptOrder() ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.pending().length ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pending());
  }
}
function PendingRepurchasesComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 4)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275pipe(6, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 19)(8, "label");
    \u0275\u0275text(9, "Qty");
    \u0275\u0275elementStart(10, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function PendingRepurchasesComponent_For_10_Template_input_ngModelChange_10_listener($event) {
      const line_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(line_r8.qty, $event) || (line_r8.qty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "label");
    \u0275\u0275text(12, "Batch code ");
    \u0275\u0275elementStart(13, "small");
    \u0275\u0275text(14, "(auto if empty)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function PendingRepurchasesComponent_For_10_Template_input_ngModelChange_15_listener($event) {
      const line_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(line_r8.batchNumber, $event) || (line_r8.batchNumber = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label");
    \u0275\u0275text(17, "Expiry date");
    \u0275\u0275elementStart(18, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function PendingRepurchasesComponent_For_10_Template_input_ngModelChange_18_listener($event) {
      const line_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(line_r8.expiryDate, $event) || (line_r8.expiryDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const line_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r8.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Buying ", \u0275\u0275pipeBind1(5, 9, line_r8.buyingPrice), " \xB7 Selling ", \u0275\u0275pipeBind1(6, 11, line_r8.sellingPrice));
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", line_r8.qty);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", line_r8.batchNumber);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", line_r8.expiryDate);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function PendingRepurchasesComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
var PendingRepurchasesComponent = class _PendingRepurchasesComponent {
  title = "Pending repurchase orders";
  subtitle = "Receive deliveries to add stock at MAIN.";
  flat = false;
  kind = "all";
  emptyText = "No pending repurchase orders.";
  hideWhenEmpty = false;
  received = new EventEmitter();
  ordersLoaded = new EventEmitter();
  perm = inject(PermissionService);
  gql = inject(GraphqlService);
  branchCtx = inject(BranchContext);
  badge = inject(PendingReceivingService);
  allPending = signal([], ...ngDevMode ? [{ debugName: "allPending" }] : []);
  pending = computed(() => this.allPending().filter((o) => this.kind === "all" || this.kind === "activation" === !!o.activation), ...ngDevMode ? [{ debugName: "pending" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  loaded = signal(false, ...ngDevMode ? [{ debugName: "loaded" }] : []);
  visible = computed(() => !this.hideWhenEmpty || !this.loaded() || this.pending().length > 0 || !!this.error(), ...ngDevMode ? [{ debugName: "visible" }] : []);
  notice = signal(null, ...ngDevMode ? [{ debugName: "notice" }] : []);
  receiptOrder = signal(null, ...ngDevMode ? [{ debugName: "receiptOrder" }] : []);
  receiptLines = [];
  deleteTarget = signal(null, ...ngDevMode ? [{ debugName: "deleteTarget" }] : []);
  constructor() {
    this.perm.load();
    this.refresh();
  }
  canReceive() {
    return this.perm.canCreate("PURCHASING") || this.perm.can("INVENTORY", "RECEIVE");
  }
  canDeleteOrder() {
    return this.perm.canDelete("PURCHASING") || this.perm.can("INVENTORY", "DELETE_PENDING");
  }
  refresh() {
    this.gql.request(`query PendingRepurchases($branch: String) { pendingRepurchases(branch: $branch) { ${orderFields} } }`, { branch: this.branchCtx.effective() }).subscribe({
      next: (res) => {
        this.allPending.set(res.pendingRepurchases);
        this.loaded.set(true);
        this.badge.sync(res.pendingRepurchases);
        this.ordersLoaded.emit(res.pendingRepurchases);
      },
      error: (e) => this.error.set(e instanceof Error ? e.message : "Could not load pending repurchases. Please refresh.")
    });
  }
  showNotice(message) {
    this.notice.set(message);
  }
  orderTotal(lines) {
    return lines.reduce((sum, l) => sum + l.buyingPrice * l.quantity, 0);
  }
  openReceipt(order) {
    this.error.set(null);
    this.receiptLines = order.lines.map((l) => __spreadProps(__spreadValues({}, l), {
      batchNumber: l.batchNumber?.trim() || "",
      expiryDate: l.expiryDate ?? "",
      qty: l.quantity
    }));
    this.receiptOrder.set(order);
  }
  deleteOrder() {
    const order = this.deleteTarget();
    if (!order || this.busy() || !this.canDeleteOrder())
      return;
    this.busy.set(true);
    this.error.set(null);
    this.gql.request(`mutation DeletePendingRepurchase($id: ID!) {
      deletePendingRepurchase(id: $id)
    }`, { id: order.id }).subscribe({
      next: () => {
        this.busy.set(false);
        this.deleteTarget.set(null);
        this.notice.set(order.activation ? "Pending product deleted." : "Pending order deleted.");
        this.refresh();
        this.received.emit();
      },
      error: (e) => {
        this.busy.set(false);
        this.deleteTarget.set(null);
        this.error.set(e instanceof Error ? e.message : "Could not delete the pending order.");
      }
    });
  }
  receiveOrder() {
    const order = this.receiptOrder();
    if (!order || this.busy() || !this.canReceive())
      return;
    const now = /* @__PURE__ */ new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    if (this.receiptLines.some((l) => (l.batchNumber ?? "").trim().length > 80 || !/^\d{4}-\d{2}-\d{2}$/.test(l.expiryDate) || l.expiryDate < today || !(l.qty > 0))) {
      this.error.set("Enter a quantity and a non-expired expiry date for every product.");
      return;
    }
    this.busy.set(true);
    this.error.set(null);
    this.gql.request(`mutation ReceiveRepurchase($input: ReceiveRepurchaseOrderInput!) {
      receiveRepurchase(input: $input) { ${orderFields} }
    }`, { input: { id: order.id, lines: this.receiptLines.map(({ productId, batchNumber, expiryDate, qty }) => ({ productId, batchNumber: (batchNumber ?? "").trim() || null, expiryDate, quantity: Math.round(qty) })) } }).subscribe({
      next: () => {
        this.busy.set(false);
        this.receiptOrder.set(null);
        this.notice.set(`Purchase received. Inventory at ${order.branch || "MAIN"} and approved price changes have been updated.`);
        this.refresh();
        this.received.emit();
      },
      error: (e) => {
        this.busy.set(false);
        this.error.set(e instanceof Error ? e.message : "Could not receive order. You can safely retry.");
      }
    });
  }
  static \u0275fac = function PendingRepurchasesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PendingRepurchasesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PendingRepurchasesComponent, selectors: [["cis-pending-repurchases"]], inputs: { title: "title", subtitle: "subtitle", flat: "flat", kind: "kind", emptyText: "emptyText", hideWhenEmpty: "hideWhenEmpty" }, outputs: { received: "received", ordersLoaded: "ordersLoaded" }, decls: 17, vars: 10, consts: [[1, "rp-panel", 3, "rp-panel-flat"], ["confirmText", "Delete", "cancelText", "Keep", "confirmButtonClass", "bg-[#B81104] hover:bg-[#7f0c03]", 3, "confirm", "cancel", "open", "title", "message"], ["title", "Receive repurchase order", "maxWidthClass", "max-w-3xl", 3, "close", "open"], [1, "rp-receipt"], [1, "rp-cart-line"], ["role", "alert", 1, "rp-error"], [1, "rp-actions"], ["type", "button", 3, "click", "disabled"], ["type", "button", 1, "primary", 3, "click", "disabled"], [1, "rp-panel"], [1, "rp-heading"], ["role", "status", 1, "rp-notice"], [1, "rp-empty"], [1, "rp-pending"], [1, "rp-badge"], ["type", "button", 1, "danger", 3, "disabled"], ["type", "button", 1, "primary", 3, "disabled"], [1, "rp-order-line"], ["type", "button", 1, "danger", 3, "click", "disabled"], [1, "rp-prices"], ["type", "number", "min", "1", 3, "ngModelChange", "ngModel", "disabled"], ["maxlength", "80", 3, "ngModelChange", "ngModel", "disabled"], ["type", "date", 3, "ngModelChange", "ngModel", "disabled"]], template: function PendingRepurchasesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, PendingRepurchasesComponent_Conditional_0_Template, 15, 8, "section", 0);
      \u0275\u0275elementStart(1, "cis-confirm-dialog", 1);
      \u0275\u0275listener("confirm", function PendingRepurchasesComponent_Template_cis_confirm_dialog_confirm_1_listener() {
        return ctx.deleteOrder();
      })("cancel", function PendingRepurchasesComponent_Template_cis_confirm_dialog_cancel_1_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "cis-modal", 2);
      \u0275\u0275listener("close", function PendingRepurchasesComponent_Template_cis_modal_close_2_listener() {
        return !ctx.busy() && ctx.receiptOrder.set(null);
      });
      \u0275\u0275elementStart(3, "div", 3)(4, "p");
      \u0275\u0275text(5, "Confirm the delivery below. Stock will be added to ");
      \u0275\u0275elementStart(6, "b");
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275text(8, ". Adjust quantities if needed and enter each product's expiry date \u2014 leave batch empty for an auto-generated code.");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(9, PendingRepurchasesComponent_For_10_Template, 19, 13, "article", 4, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275conditionalCreate(11, PendingRepurchasesComponent_Conditional_11_Template, 2, 1, "p", 5);
      \u0275\u0275elementStart(12, "div", 6)(13, "button", 7);
      \u0275\u0275listener("click", function PendingRepurchasesComponent_Template_button_click_13_listener() {
        return ctx.receiptOrder.set(null);
      });
      \u0275\u0275text(14, "Close");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "button", 8);
      \u0275\u0275listener("click", function PendingRepurchasesComponent_Template_button_click_15_listener() {
        return ctx.receiveOrder();
      });
      \u0275\u0275text(16);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_2_0;
      let tmp_3_0;
      let tmp_5_0;
      \u0275\u0275conditional(ctx.visible() ? 0 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteTarget())("title", ((tmp_2_0 = ctx.deleteTarget()) == null ? null : tmp_2_0.activation) ? "Delete pending product?" : "Delete pending order?")("message", ((tmp_3_0 = ctx.deleteTarget()) == null ? null : tmp_3_0.activation) ? "This removes the order and the new product(s) in it. They were never received, so no stock is affected. This cannot be undone." : "This removes the pending order. Products and stock are not changed. This cannot be undone.");
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.receiptOrder());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(((tmp_5_0 = ctx.receiptOrder()) == null ? null : tmp_5_0.branch) || "MAIN");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.receiptLines);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.error() ? 11 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy());
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.busy());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.busy() ? "Receiving\u2026" : "Confirm receipt & add stock");
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, NgModel, ModalComponent, ConfirmDialogComponent, DatePipe, MoneyPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  color: var(--cis-text);\n}\n.rp-panel[_ngcontent-%COMP%] {\n  padding: 22px;\n  border: 1px solid var(--cis-border);\n  border-radius: 20px;\n  background: var(--cis-surface);\n}\n.rp-panel-flat[_ngcontent-%COMP%] {\n  border: 0;\n  padding: 0;\n  margin-top: 20px;\n  background: transparent;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 750;\n}\nh4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  overflow-wrap: anywhere;\n}\np[_ngcontent-%COMP%], \nsmall[_ngcontent-%COMP%], \nlabel[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--cis-muted);\n  line-height: 1.6;\n}\np[_ngcontent-%COMP%] {\n  margin: 8px 0;\n}\nbutton[_ngcontent-%COMP%] {\n  min-height: 44px;\n  border-radius: 10px;\n  padding: 8px 14px;\n  font-size: 12px;\n  font-weight: 650;\n  background: var(--cis-page);\n  color: var(--cis-primary-strong);\n}\nbutton.primary[_ngcontent-%COMP%] {\n  background: var(--cis-primary);\n  color: white;\n}\nbutton.primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--cis-primary-hover);\n}\nbutton.danger[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #b81104;\n}\nbutton.danger[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f9d3ce;\n}\n.dark[_nghost-%COMP%]   button.danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   button.danger[_ngcontent-%COMP%] {\n  background: rgba(184, 17, 4, 0.18);\n  color: #fca5a5;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.rp-heading[_ngcontent-%COMP%], \n.rp-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.rp-actions[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n}\n.rp-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 11px;\n  padding: 5px 10px;\n  border-radius: 20px;\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.rp-notice[_ngcontent-%COMP%] {\n  padding: 12px;\n  background: var(--cis-primary-soft);\n  border-radius: 12px;\n  color: var(--cis-primary-strong);\n}\n.rp-error[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  padding: 10px;\n  border: 1px solid currentColor;\n  border-radius: 10px;\n}\n.dark[_nghost-%COMP%]   .rp-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .rp-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.rp-empty[_ngcontent-%COMP%] {\n  padding: 20px 0;\n  text-align: center;\n}\n.rp-pending[_ngcontent-%COMP%] {\n  padding: 16px 0;\n  border-top: 1px solid var(--cis-border);\n  margin-top: 14px;\n}\nsummary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  font-size: 12px;\n  padding: 10px 0;\n  color: var(--cis-primary-strong);\n}\n.rp-order-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 8px 0;\n  font-size: 12px;\n}\n.rp-order-line[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\nlabel[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 5px;\n  margin-bottom: 12px;\n}\ninput[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  min-height: 44px;\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  padding: 8px 10px;\n  background: var(--cis-surface);\n  color: var(--cis-text);\n}\n.rp-cart-line[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--cis-border);\n  padding: 16px 0;\n}\n.rp-cart-line[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.rp-prices[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n  margin-top: 10px;\n}\n@media (max-width: 767px) {\n  .rp-panel[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .rp-prices[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n/*# sourceMappingURL=pending-repurchases.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PendingRepurchasesComponent, [{
    type: Component,
    args: [{ selector: "cis-pending-repurchases", standalone: true, imports: [CommonModule, FormsModule, MoneyPipe, ModalComponent, ConfirmDialogComponent], template: `@if (visible()) {\r
  <section class="rp-panel" [class.rp-panel-flat]="flat">\r
    <div class="rp-heading">\r
      <div><h3>{{ title }}</h3><p>{{ subtitle }}</p></div>\r
      <div class="rp-actions">\r
        <button type="button" (click)="refresh()" [disabled]="busy()">Refresh</button>\r
      </div>\r
    </div>\r
    @if (notice()) {\r
      <p class="rp-notice" role="status">{{ notice() }}</p>\r
    }\r
    @if (error() && !receiptOrder()) {\r
      <p class="rp-error" role="alert">{{ error() }}</p>\r
    }\r
    @if (!pending().length) {\r
      <p class="rp-empty">{{ emptyText }}</p>\r
    }\r
    @for (order of pending(); track order) {\r
      <article class="rp-pending">\r
        <div class="rp-heading">\r
          <div><strong>{{ order.supplier || 'Repurchase order' }}</strong><p>{{ order.invoiceNumber || order.id.slice(0, 8) }} \xB7 {{ order.createdAt | date:'medium' }}</p></div>\r
          <span class="rp-badge">{{ order.activation ? 'New product \u2014 pending receipt' : 'Pending receipt' }}</span>\r
          <strong>{{ orderTotal(order.lines) | money }}</strong>\r
          <div class="rp-actions">\r
            @if (canDeleteOrder()) {\r
              <button type="button" class="danger" [disabled]="busy()" (click)="deleteTarget.set(order)">Delete</button>\r
            }\r
            @if (canReceive()) {\r
              <button type="button" class="primary" [disabled]="busy()" (click)="openReceipt(order)">Receive</button>\r
            }\r
          </div>\r
        </div>\r
        <details><summary>View {{ order.lines.length }} product(s)</summary>\r
        @for (line of order.lines; track line) {\r
          <div class="rp-order-line">\r
            <span>{{ line.productName }} <small>{{ line.sku }}</small></span>\r
            <span>{{ line.quantity }} pcs \xB7 Buying {{ line.buyingPrice | money }} \xB7 Selling {{ line.sellingPrice | money }}</span>\r
          </div>\r
        }\r
      </details>\r
    </article>\r
  }\r
</section>\r
}\r
\r
<cis-confirm-dialog\r
  [open]="!!deleteTarget()"\r
  [title]="deleteTarget()?.activation ? 'Delete pending product?' : 'Delete pending order?'"\r
  [message]="deleteTarget()?.activation\r
    ? 'This removes the order and the new product(s) in it. They were never received, so no stock is affected. This cannot be undone.'\r
    : 'This removes the pending order. Products and stock are not changed. This cannot be undone.'"\r
  confirmText="Delete"\r
  cancelText="Keep"\r
  confirmButtonClass="bg-[#B81104] hover:bg-[#7f0c03]"\r
  (confirm)="deleteOrder()"\r
  (cancel)="deleteTarget.set(null)"\r
/>\r
\r
<cis-modal [open]="!!receiptOrder()" title="Receive repurchase order" maxWidthClass="max-w-3xl" (close)="!busy() && receiptOrder.set(null)">\r
  <div class="rp-receipt">\r
    <p>Confirm the delivery below. Stock will be added to <b>{{ receiptOrder()?.branch || 'MAIN' }}</b>. Adjust quantities if needed and enter each product's expiry date \u2014 leave batch empty for an auto-generated code.</p>\r
    @for (line of receiptLines; track line) {\r
      <article class="rp-cart-line">\r
        <strong>{{ line.productName }}</strong><p>Buying {{ line.buyingPrice | money }} \xB7 Selling {{ line.sellingPrice | money }}</p>\r
        <div class="rp-prices">\r
          <label>Qty<input type="number" min="1" [(ngModel)]="line.qty" [disabled]="busy()" /></label>\r
          <label>Batch code <small>(auto if empty)</small><input [(ngModel)]="line.batchNumber" maxlength="80" [disabled]="busy()" /></label>\r
          <label>Expiry date<input type="date" [(ngModel)]="line.expiryDate" [disabled]="busy()" /></label>\r
        </div>\r
      </article>\r
    }\r
    @if (error()) {\r
      <p class="rp-error" role="alert">{{ error() }}</p>\r
    }\r
    <div class="rp-actions"><button type="button" [disabled]="busy()" (click)="receiptOrder.set(null)">Close</button><button type="button" class="primary" [disabled]="busy()" (click)="receiveOrder()">{{ busy() ? 'Receiving\u2026' : 'Confirm receipt & add stock' }}</button></div>\r
  </div>\r
</cis-modal>\r
`, styles: ["/* src/app/features/purchasing/pending-repurchases.component.scss */\n:host {\n  display: block;\n  color: var(--cis-text);\n}\n.rp-panel {\n  padding: 22px;\n  border: 1px solid var(--cis-border);\n  border-radius: 20px;\n  background: var(--cis-surface);\n}\n.rp-panel-flat {\n  border: 0;\n  padding: 0;\n  margin-top: 20px;\n  background: transparent;\n}\nh3 {\n  font-size: 18px;\n  font-weight: 750;\n}\nh4 {\n  font-size: 14px;\n  font-weight: 700;\n  overflow-wrap: anywhere;\n}\np,\nsmall,\nlabel {\n  font-size: 12px;\n  color: var(--cis-muted);\n  line-height: 1.6;\n}\np {\n  margin: 8px 0;\n}\nbutton {\n  min-height: 44px;\n  border-radius: 10px;\n  padding: 8px 14px;\n  font-size: 12px;\n  font-weight: 650;\n  background: var(--cis-page);\n  color: var(--cis-primary-strong);\n}\nbutton.primary {\n  background: var(--cis-primary);\n  color: white;\n}\nbutton.primary:hover:not(:disabled) {\n  background: var(--cis-primary-hover);\n}\nbutton.danger {\n  background: #fdecea;\n  color: #b81104;\n}\nbutton.danger:hover:not(:disabled) {\n  background: #f9d3ce;\n}\n:host-context(.dark) button.danger {\n  background: rgba(184, 17, 4, 0.18);\n  color: #fca5a5;\n}\nbutton:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.rp-heading,\n.rp-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.rp-actions {\n  justify-content: flex-end;\n}\n.rp-badge {\n  display: inline-block;\n  font-size: 11px;\n  padding: 5px 10px;\n  border-radius: 20px;\n  background: var(--cis-primary-soft);\n  color: var(--cis-primary-strong);\n}\n.rp-notice {\n  padding: 12px;\n  background: var(--cis-primary-soft);\n  border-radius: 12px;\n  color: var(--cis-primary-strong);\n}\n.rp-error {\n  color: #b91c1c;\n  padding: 10px;\n  border: 1px solid currentColor;\n  border-radius: 10px;\n}\n:host-context(.dark) .rp-error {\n  color: #fca5a5;\n}\n.rp-empty {\n  padding: 20px 0;\n  text-align: center;\n}\n.rp-pending {\n  padding: 16px 0;\n  border-top: 1px solid var(--cis-border);\n  margin-top: 14px;\n}\nsummary {\n  cursor: pointer;\n  font-size: 12px;\n  padding: 10px 0;\n  color: var(--cis-primary-strong);\n}\n.rp-order-line {\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 8px 0;\n  font-size: 12px;\n}\n.rp-order-line small {\n  display: block;\n}\nlabel {\n  display: grid;\n  gap: 5px;\n  margin-bottom: 12px;\n}\ninput {\n  width: 100%;\n  min-width: 0;\n  min-height: 44px;\n  border: 1px solid var(--cis-border);\n  border-radius: 10px;\n  padding: 8px 10px;\n  background: var(--cis-surface);\n  color: var(--cis-text);\n}\n.rp-cart-line {\n  border-top: 1px solid var(--cis-border);\n  padding: 16px 0;\n}\n.rp-cart-line strong {\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.rp-prices {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n  margin-top: 10px;\n}\n@media (max-width: 767px) {\n  .rp-panel {\n    padding: 16px;\n  }\n  .rp-prices {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  input {\n    font-size: 16px;\n  }\n}\n/*# sourceMappingURL=pending-repurchases.component.css.map */\n"] }]
  }], () => [], { title: [{
    type: Input
  }], subtitle: [{
    type: Input
  }], flat: [{
    type: Input
  }], kind: [{
    type: Input
  }], emptyText: [{
    type: Input
  }], hideWhenEmpty: [{
    type: Input
  }], received: [{
    type: Output
  }], ordersLoaded: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PendingRepurchasesComponent, { className: "PendingRepurchasesComponent", filePath: "app/features/purchasing/pending-repurchases.component.ts", lineNumber: 20 });
})();

export {
  orderFields,
  PendingRepurchasesComponent
};
//# sourceMappingURL=chunk-J422P4IA.js.map
