import {
  BaseChartDirective
} from "./chunk-P3BRDKEI.js";
import {
  MoneyPipe
} from "./chunk-PU3GLBLC.js";
import {
  RouterLink
} from "./chunk-HQY3GGCP.js";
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
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-YVWVIYO4.js";
import "./chunk-Y5RQAIA6.js";

// src/app/features/product-dashboard/product-dashboard.page.ts
function ProductDashboardPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "productDashboard.loading"));
  }
}
function ProductDashboardPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function ProductDashboardPage_Conditional_98_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 46);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 47)(5, "label", 46);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementStart(8, "select", 48);
    \u0275\u0275listener("change", function ProductDashboardPage_Conditional_98_Template_select_change_8_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setAlertsPageSize($event.target.value));
    });
    \u0275\u0275elementStart(9, "option", 49);
    \u0275\u0275text(10, "5");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "option", 49);
    \u0275\u0275text(12, "10");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 49);
    \u0275\u0275text(14, "20");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "option", 49);
    \u0275\u0275text(16, "50");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "button", 50);
    \u0275\u0275listener("click", function ProductDashboardPage_Conditional_98_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.alertsPrevPage());
    });
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 46);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 50);
    \u0275\u0275listener("click", function ProductDashboardPage_Conditional_98_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.alertsNextPage());
    });
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(3, 15, "productDashboard.total"), ": ", ctx_r0.alerts().length);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 17, "productDashboard.show"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r0.alertsPageSize());
    \u0275\u0275advance();
    \u0275\u0275property("value", 5);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 10);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 20);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 50);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.alertsPageIndex() === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 19, "productDashboard.prev"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", \u0275\u0275pipeBind1(22, 21, "productDashboard.page"), " ", ctx_r0.alertsPageIndex() + 1, " / ", ctx_r0.alertsTotalPages());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.alertsPageIndex() >= ctx_r0.alertsTotalPages() - 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 23, "productDashboard.next"), " ");
  }
}
function ProductDashboardPage_Conditional_99_For_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275element(1, "span", 62);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "productDashboard.outOfStock"), " ");
  }
}
function ProductDashboardPage_Conditional_99_For_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58);
    \u0275\u0275element(1, "span", 63);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "productDashboard.runningLow"), " ");
  }
}
function ProductDashboardPage_Conditional_99_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 55)(1, "td", 56);
    \u0275\u0275conditionalCreate(2, ProductDashboardPage_Conditional_99_For_17_Conditional_2_Template, 4, 3, "span", 57);
    \u0275\u0275conditionalCreate(3, ProductDashboardPage_Conditional_99_For_17_Conditional_3_Template, 4, 3, "span", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 59);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 60);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 61);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275conditional(a_r3.status === "out_of_stock" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(a_r3.status === "running_low" ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r3.sku);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r3.productName);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", a_r3.status === "out_of_stock" ? "text-red-700 dark:text-red-400" : "text-amber-700 dark:text-amber-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", a_r3.qtyOnHand, " ");
  }
}
function ProductDashboardPage_Conditional_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "table", 51)(2, "thead", 52)(3, "tr")(4, "th", 53);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 53);
    \u0275\u0275text(8, "SKU");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 53);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 54);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275repeaterCreate(16, ProductDashboardPage_Conditional_99_For_17_Template, 10, 6, "tr", 55, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "productDashboard.status"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 5, "productDashboard.product"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 7, "productDashboard.qtyOnHand"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.displayedAlerts());
  }
}
function ProductDashboardPage_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 64);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "productDashboard.allGood"));
  }
}
function ProductDashboardPage_Conditional_101_For_27_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 69);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", d_r5.daysSinceLastSale, " ", \u0275\u0275pipeBind1(2, 2, "productDashboard.daysAgo"));
  }
}
function ProductDashboardPage_Conditional_101_For_27_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "productDashboard.neverSold"));
  }
}
function ProductDashboardPage_Conditional_101_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 55)(1, "td", 59);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 60);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 67);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 68);
    \u0275\u0275conditionalCreate(8, ProductDashboardPage_Conditional_101_For_27_Conditional_8_Template, 3, 4, "span", 69);
    \u0275\u0275conditionalCreate(9, ProductDashboardPage_Conditional_101_For_27_Conditional_9_Template, 3, 3, "span", 70);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r5.sku);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r5.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r5.qtyOnHand);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(d_r5.daysSinceLastSale !== null ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r5.daysSinceLastSale === null ? 9 : -1);
  }
}
function ProductDashboardPage_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 0)(2, "div")(3, "h3", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 40);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "cis-pager", 65);
    \u0275\u0275twoWayListener("pageSizeChange", function ProductDashboardPage_Conditional_101_Template_cis_pager_pageSizeChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.deadStockPageSize, $event) || (ctx_r0.deadStockPageSize = $event);
      return \u0275\u0275resetView($event);
    })("pageIndexChange", function ProductDashboardPage_Conditional_101_Template_cis_pager_pageIndexChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.deadStockPageIndex, $event) || (ctx_r0.deadStockPageIndex = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 66)(11, "table", 51)(12, "thead", 52)(13, "tr")(14, "th", 53);
    \u0275\u0275text(15, "SKU");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 53);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 54);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th", 54);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "tbody");
    \u0275\u0275repeaterCreate(26, ProductDashboardPage_Conditional_101_For_27_Template, 10, 5, "tr", 55, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 9, "productDashboard.deadStockDetails"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r0.deadStockItems().length, " ", \u0275\u0275pipeBind1(8, 11, "productDashboard.deadStockDescription"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("total", ctx_r0.deadStockItems().length);
    \u0275\u0275twoWayProperty("pageSize", ctx_r0.deadStockPageSize)("pageIndex", ctx_r0.deadStockPageIndex);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 13, "productDashboard.product"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 15, "productDashboard.qtyOnHand"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 17, "productDashboard.daysSinceSale"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.displayedDeadStock());
  }
}
var ProductDashboardPage = class _ProductDashboardPage {
  gql = inject(GraphqlService);
  branchCtx = inject(BranchContext);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  totalProducts = signal(0, ...ngDevMode ? [{ debugName: "totalProducts" }] : []);
  totalStockQty = signal(0, ...ngDevMode ? [{ debugName: "totalStockQty" }] : []);
  lowStockCount = signal(0, ...ngDevMode ? [{ debugName: "lowStockCount" }] : []);
  outOfStockCount = signal(0, ...ngDevMode ? [{ debugName: "outOfStockCount" }] : []);
  inventoryValue = signal(null, ...ngDevMode ? [{ debugName: "inventoryValue" }] : []);
  alerts = signal([], ...ngDevMode ? [{ debugName: "alerts" }] : []);
  alertsPageSize = signal(5, ...ngDevMode ? [{ debugName: "alertsPageSize" }] : []);
  alertsPageIndex = signal(0, ...ngDevMode ? [{ debugName: "alertsPageIndex" }] : []);
  displayedAlerts = computed(() => {
    const all = this.alerts();
    const size = this.alertsPageSize();
    const idx = this.alertsPageIndex();
    return all.slice(idx * size, idx * size + size);
  }, ...ngDevMode ? [{ debugName: "displayedAlerts" }] : []);
  alertsTotalPages = computed(() => {
    const size = this.alertsPageSize();
    const total = this.alerts().length;
    return Math.max(1, Math.ceil(total / size));
  }, ...ngDevMode ? [{ debugName: "alertsTotalPages" }] : []);
  lowStockThreshold = 10;
  // Chart 1: Stock by Category
  categoryLabels = signal([], ...ngDevMode ? [{ debugName: "categoryLabels" }] : []);
  categoryValues = signal([], ...ngDevMode ? [{ debugName: "categoryValues" }] : []);
  categoryChartData = computed(() => ({
    labels: this.categoryLabels(),
    datasets: [
      {
        data: this.categoryValues(),
        backgroundColor: [
          "#6366f1",
          "#ec4899",
          "#f59e0b",
          "#10b981",
          "#3b82f6",
          "#8b5cf6",
          "#ef4444",
          "#8476d0",
          "#f97316",
          "#64748b"
        ]
      }
    ]
  }), ...ngDevMode ? [{ debugName: "categoryChartData" }] : []);
  categoryChartOptions = {
    responsive: true,
    plugins: { legend: { position: "bottom" } }
  };
  // Chart 2: Most Sold Products
  mostSoldLabels = signal([], ...ngDevMode ? [{ debugName: "mostSoldLabels" }] : []);
  mostSoldValues = signal([], ...ngDevMode ? [{ debugName: "mostSoldValues" }] : []);
  mostSoldChartData = computed(() => ({
    labels: this.mostSoldLabels(),
    datasets: [
      {
        label: "Qty Sold",
        data: this.mostSoldValues(),
        backgroundColor: "rgba(99, 102, 241, 0.75)",
        borderColor: "#6366f1",
        borderWidth: 1
      }
    ]
  }), ...ngDevMode ? [{ debugName: "mostSoldChartData" }] : []);
  mostSoldChartOptions = {
    responsive: true,
    indexAxis: "y",
    plugins: { legend: { display: false } },
    scales: {
      x: { beginAtZero: true },
      y: { ticks: { autoSkip: false } }
    }
  };
  // Chart 3: Dead Stock
  deadStockItems = signal([], ...ngDevMode ? [{ debugName: "deadStockItems" }] : []);
  deadStockPageSize = signal(10, ...ngDevMode ? [{ debugName: "deadStockPageSize" }] : []);
  deadStockPageIndex = signal(0, ...ngDevMode ? [{ debugName: "deadStockPageIndex" }] : []);
  displayedDeadStock = computed(() => {
    const all = this.deadStockItems();
    const start = this.deadStockPageIndex() * this.deadStockPageSize();
    return all.slice(start, start + this.deadStockPageSize());
  }, ...ngDevMode ? [{ debugName: "displayedDeadStock" }] : []);
  deadStockLabels = signal([], ...ngDevMode ? [{ debugName: "deadStockLabels" }] : []);
  deadStockValues = signal([], ...ngDevMode ? [{ debugName: "deadStockValues" }] : []);
  deadStockChartData = computed(() => ({
    labels: this.deadStockLabels(),
    datasets: [
      {
        label: "Qty on Hand (Not Sold 30+ Days)",
        data: this.deadStockValues(),
        backgroundColor: "rgba(239, 68, 68, 0.75)",
        borderColor: "#ef4444",
        borderWidth: 1
      }
    ]
  }), ...ngDevMode ? [{ debugName: "deadStockChartData" }] : []);
  deadStockChartOptions = {
    responsive: true,
    indexAxis: "y",
    plugins: { legend: { display: false } },
    scales: {
      x: { beginAtZero: true },
      y: { ticks: { autoSkip: false } }
    }
  };
  constructor() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.error.set(null);
    const qProducts = `query { products { id sku name category buyingPrice sellingPrice active } }`;
    const qInventory = `query Inv($branch: String) { inventory(filter: { includeZero: true, branch: $branch }) { id productId sku productName batchId batchNumber qtyOnHand } }`;
    const qSales = `query Sales($branch: String) { salesOrders(branch: $branch) { id soldAt lines { productId productName quantity } } }`;
    const qLowStock = `query LowStock($threshold: Int!, $branch: String) { lowStockAlerts(threshold: $threshold, branch: $branch) { productId sku productName qtyOnHand threshold } }`;
    const qValuation = `query Val($branch: String) { inventoryValuation(branch: $branch) { totalStockValue } }`;
    forkJoin({
      products: this.gql.request(qProducts),
      inventory: this.gql.request(qInventory, { branch: this.branchCtx.effective() }),
      sales: this.gql.request(qSales, { branch: this.branchCtx.effective() }),
      lowStock: this.gql.request(qLowStock, {
        threshold: this.lowStockThreshold,
        branch: this.branchCtx.effective()
      }),
      valuation: this.gql.request(qValuation, { branch: this.branchCtx.effective() })
    }).subscribe({
      next: ({ products, inventory, sales, lowStock, valuation }) => {
        this.processData(products, inventory, sales, lowStock, valuation);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to load product dashboard");
        this.loading.set(false);
      }
    });
  }
  processData(products, inventory, sales, lowStock, valuation) {
    const allActive = products.products.filter((p) => p.active);
    const inventoryItems = inventory.inventory;
    const totalQty = inventoryItems.reduce((sum, item) => sum + Number(item.qtyOnHand ?? 0), 0);
    this.totalStockQty.set(totalQty);
    this.inventoryValue.set(valuation.inventoryValuation.totalStockValue);
    const productQtyMap = /* @__PURE__ */ new Map();
    for (const item of inventoryItems) {
      const current = productQtyMap.get(item.productId) ?? 0;
      productQtyMap.set(item.productId, current + Number(item.qtyOnHand ?? 0));
    }
    const branchScoped = this.branchCtx.effective() != null;
    const stockedIds = new Set(inventoryItems.map((i) => String(i.productId)));
    const activeProducts = branchScoped ? allActive.filter((p) => stockedIds.has(String(p.id))) : allActive;
    this.totalProducts.set(activeProducts.length);
    const outOfStock = [];
    for (const p of activeProducts) {
      const qty = productQtyMap.get(p.id) ?? 0;
      if (qty <= 0) {
        outOfStock.push({
          productId: p.id,
          sku: p.sku,
          productName: p.name,
          qtyOnHand: 0,
          status: "out_of_stock"
        });
      }
    }
    this.outOfStockCount.set(outOfStock.length);
    const lowStockAlerts = lowStock.lowStockAlerts ?? [];
    this.lowStockCount.set(lowStockAlerts.filter((a) => Number(a.qtyOnHand) > 0).length);
    const runningLow = lowStockAlerts.filter((a) => Number(a.qtyOnHand) > 0).map((a) => ({
      productId: a.productId,
      sku: a.sku,
      productName: a.productName,
      qtyOnHand: Number(a.qtyOnHand),
      status: "running_low"
    }));
    this.alerts.set([...outOfStock, ...runningLow]);
    const categoryMap = /* @__PURE__ */ new Map();
    for (const p of activeProducts) {
      const cat = (p.category ?? "Uncategorized").trim() || "Uncategorized";
      const qty = productQtyMap.get(p.id) ?? 0;
      categoryMap.set(cat, (categoryMap.get(cat) ?? 0) + qty);
    }
    const catEntries = Array.from(categoryMap.entries()).sort((a, b) => b[1] - a[1]);
    this.categoryLabels.set(catEntries.map((e) => e[0]));
    this.categoryValues.set(catEntries.map((e) => e[1]));
    const soldMap = /* @__PURE__ */ new Map();
    for (const order of sales.salesOrders) {
      for (const line of order.lines) {
        const existing = soldMap.get(line.productId);
        if (existing) {
          existing.qty += Number(line.quantity ?? 0);
        } else {
          soldMap.set(line.productId, {
            name: line.productName,
            qty: Number(line.quantity ?? 0)
          });
        }
      }
    }
    const topSold = Array.from(soldMap.values()).sort((a, b) => b.qty - a.qty).slice(0, 10);
    this.mostSoldLabels.set(topSold.map((x) => x.name));
    this.mostSoldValues.set(topSold.map((x) => x.qty));
    const now = /* @__PURE__ */ new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
    const recentlySoldIds = /* @__PURE__ */ new Set();
    const lastSaleMap = /* @__PURE__ */ new Map();
    for (const order of sales.salesOrders) {
      const soldDate = new Date(order.soldAt);
      for (const line of order.lines) {
        const existing = lastSaleMap.get(line.productId);
        if (!existing || soldDate > existing) {
          lastSaleMap.set(line.productId, soldDate);
        }
        if (soldDate >= thirtyDaysAgo) {
          recentlySoldIds.add(line.productId);
        }
      }
    }
    const deadStock = [];
    for (const p of activeProducts) {
      const qty = productQtyMap.get(p.id) ?? 0;
      if (qty > 0 && !recentlySoldIds.has(p.id)) {
        const lastSale = lastSaleMap.get(p.id);
        const daysSince = lastSale ? Math.floor((now.getTime() - lastSale.getTime()) / (24 * 60 * 60 * 1e3)) : null;
        deadStock.push({
          productId: p.id,
          sku: p.sku,
          productName: p.name,
          qtyOnHand: qty,
          daysSinceLastSale: daysSince
        });
      }
    }
    deadStock.sort((a, b) => b.qtyOnHand - a.qtyOnHand);
    this.deadStockItems.set(deadStock);
    const topDead = deadStock.slice(0, 10);
    this.deadStockLabels.set(topDead.map((x) => x.productName));
    this.deadStockValues.set(topDead.map((x) => x.qtyOnHand));
  }
  setAlertsPageSize(size) {
    const next = Number(size);
    if (!Number.isFinite(next) || next <= 0)
      return;
    this.alertsPageSize.set(next);
    this.alertsPageIndex.set(0);
  }
  alertsPrevPage() {
    const idx = this.alertsPageIndex();
    if (idx > 0)
      this.alertsPageIndex.set(idx - 1);
  }
  alertsNextPage() {
    const idx = this.alertsPageIndex();
    if (idx < this.alertsTotalPages() - 1)
      this.alertsPageIndex.set(idx + 1);
  }
  formatCurrency(value) {
    if (value == null)
      return "-";
    return value.toLocaleString(void 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  static \u0275fac = function ProductDashboardPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductDashboardPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductDashboardPage, selectors: [["cis-product-dashboard-page"]], decls: 102, vars: 65, consts: [[1, "flex", "items-center", "justify-between"], [1, "text-xl", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "mt-1", "text-sm", "text-slate-600", "dark:text-slate-400"], ["type", "button", 1, "rounded-xl", "bg-purple-600", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-purple-900", "disabled:opacity-70", 3, "click", "disabled"], [1, "mt-4", "text-sm", "text-slate-600", "dark:text-slate-400"], [1, "mt-4", "text-sm", "text-red-700", "dark:text-red-400"], [1, "cis-stat-grid", "mt-6", "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "lg:grid-cols-3", "xl:grid-cols-5"], [1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "bg-indigo-100", "dark:bg-pink-900/30", "text-indigo-600", "dark:text-indigo-400"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "h-5", "w-5"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M20 7l-8-4-8 4v10l8 4 8-4V7z"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 3v18"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M4 7l8 4 8-4"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400"], [1, "mt-3", "text-3xl", "font-extrabold", "text-slate-900", "dark:text-slate-100"], [1, "mt-1", "text-xs", "text-slate-500", "dark:text-slate-400"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "bg-emerald-100", "dark:bg-emerald-900/30", "text-emerald-600", "dark:text-emerald-400"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M4 13h16v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6z"], [1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-sm", "ring-1", "ring-amber-200", "dark:ring-amber-700"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "bg-amber-100", "dark:bg-amber-900/30", "text-amber-600", "dark:text-amber-400"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 9v4m0 4h.01"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-amber-700", "dark:text-amber-400"], [1, "mt-3", "text-3xl", "font-extrabold", "text-amber-700", "dark:text-amber-400"], [1, "mt-1", "text-xs", "text-amber-600", "dark:text-amber-500"], ["data-tone", "red", 1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-sm", "ring-1", "ring-red-200", "dark:ring-red-700"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "bg-red-100", "dark:bg-red-900/30", "text-red-600", "dark:text-red-400"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-red-700", "dark:text-red-400"], [1, "mt-3", "text-3xl", "font-extrabold", "text-red-700", "dark:text-red-400"], [1, "mt-1", "text-xs", "text-red-600", "dark:text-red-500"], ["data-tone", "blue", 1, "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-5", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "bg-purple-100", "dark:bg-purple-900/30", "text-purple-600", "dark:text-purple-400"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 8c-1.5 0-3 .5-3 2s1.5 2 3 2 3 .5 3 2-1.5 2-3 2"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 6v2m0 10v2"], [1, "mt-3", "text-2xl", "font-extrabold", "text-slate-900", "dark:text-slate-100"], [1, "mt-8"], [1, "text-lg", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "mt-1", "text-sm", "text-slate-500", "dark:text-slate-400"], ["routerLink", "/expiry-alerts", 1, "text-sm", "font-semibold", "text-purple-900", "dark:text-purple-400", "hover:underline"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "mt-3", "overflow-auto", "rounded-2xl", "bg-white", "dark:bg-slate-800", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "mt-4", "rounded-2xl", "bg-emerald-50", "dark:bg-emerald-900/20", "p-6", "text-center", "ring-1", "ring-emerald-200", "dark:ring-emerald-700"], [1, "mt-6"], [1, "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-400"], [1, "flex", "items-center", "gap-2"], [1, "ml-2", "rounded-lg", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-2", "py-1", "text-xs", "text-slate-900", "dark:text-slate-100", 3, "change", "value"], [3, "value"], [1, "rounded-lg", "bg-slate-100", "dark:bg-slate-700", "px-2", "py-1", "text-xs", "font-semibold", "text-slate-700", "dark:text-slate-200", "disabled:cursor-not-allowed", "disabled:opacity-60", 3, "click", "disabled"], [1, "w-full", "border-collapse", "text-sm"], [1, "bg-slate-50", "dark:bg-slate-700"], [1, "px-4", "py-3", "text-left", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-slate-600", "dark:text-slate-300"], [1, "px-4", "py-3", "text-right", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-slate-600", "dark:text-slate-300"], [1, "border-t", "border-slate-100", "dark:border-slate-700", "hover:bg-slate-50/50", "dark:hover:bg-slate-700/50"], [1, "px-4", "py-3"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-red-50", "dark:bg-red-900/30", "px-2.5", "py-1", "text-xs", "font-semibold", "text-red-700", "dark:text-red-400"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-amber-50", "dark:bg-amber-900/30", "px-2.5", "py-1", "text-xs", "font-semibold", "text-amber-700", "dark:text-amber-400"], [1, "px-4", "py-3", "font-mono", "text-xs", "text-slate-600", "dark:text-slate-300"], [1, "px-4", "py-3", "font-medium", "text-slate-900", "dark:text-slate-100"], [1, "px-4", "py-3", "text-right", "font-semibold", 3, "ngClass"], [1, "h-2", "w-2", "rounded-full", "bg-red-500"], [1, "h-2", "w-2", "rounded-full", "bg-amber-500"], [1, "text-sm", "font-semibold", "text-emerald-700", "dark:text-emerald-400"], [1, "mt-4", "block", 3, "pageSizeChange", "pageIndexChange", "total", "pageSize", "pageIndex"], [1, "mt-4", "overflow-auto", "rounded-2xl", "bg-white", "dark:bg-slate-800", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "px-4", "py-3", "text-right", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "px-4", "py-3", "text-right"], [1, "font-semibold", "text-red-600", "dark:text-red-400"], [1, "text-xs", "text-slate-400", "dark:text-slate-500"]], template: function ProductDashboardPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h2", 1);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 2);
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 3);
      \u0275\u0275listener("click", function ProductDashboardPage_Template_button_click_8_listener() {
        return ctx.load();
      });
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(11, ProductDashboardPage_Conditional_11_Template, 3, 3, "div", 4);
      \u0275\u0275conditionalCreate(12, ProductDashboardPage_Conditional_12_Template, 2, 1, "div", 5);
      \u0275\u0275elementStart(13, "div", 6)(14, "section", 7)(15, "div", 8)(16, "div", 9);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(17, "svg", 10);
      \u0275\u0275element(18, "path", 11)(19, "path", 12)(20, "path", 13);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(21, "div", 14);
      \u0275\u0275text(22);
      \u0275\u0275pipe(23, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 15);
      \u0275\u0275text(25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 16);
      \u0275\u0275text(27);
      \u0275\u0275pipe(28, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "section", 7)(30, "div", 8)(31, "div", 17);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(32, "svg", 10);
      \u0275\u0275element(33, "path", 18)(34, "path", 19);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(35, "div", 14);
      \u0275\u0275text(36);
      \u0275\u0275pipe(37, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "div", 15);
      \u0275\u0275text(39);
      \u0275\u0275pipe(40, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div", 16);
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "section", 20)(45, "div", 8)(46, "div", 21);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(47, "svg", 10);
      \u0275\u0275element(48, "path", 22)(49, "path", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(50, "div", 24);
      \u0275\u0275text(51);
      \u0275\u0275pipe(52, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "div", 25);
      \u0275\u0275text(54);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "div", 26);
      \u0275\u0275text(56);
      \u0275\u0275pipe(57, "translate");
      \u0275\u0275pipe(58, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(59, "section", 27)(60, "div", 8)(61, "div", 28);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(62, "svg", 10);
      \u0275\u0275element(63, "path", 29);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(64, "div", 30);
      \u0275\u0275text(65);
      \u0275\u0275pipe(66, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(67, "div", 31);
      \u0275\u0275text(68);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "div", 32);
      \u0275\u0275text(70);
      \u0275\u0275pipe(71, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(72, "section", 33)(73, "div", 8)(74, "div", 34);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(75, "svg", 10);
      \u0275\u0275element(76, "path", 35)(77, "path", 36);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(78, "div", 14);
      \u0275\u0275text(79);
      \u0275\u0275pipe(80, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(81, "div", 37);
      \u0275\u0275text(82);
      \u0275\u0275pipe(83, "money");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "div", 16);
      \u0275\u0275text(85, "\u03A3 (costPrice \xD7 quantity)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(86, "div", 38)(87, "div", 0)(88, "div")(89, "h3", 39);
      \u0275\u0275text(90);
      \u0275\u0275pipe(91, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "div", 40);
      \u0275\u0275text(93);
      \u0275\u0275pipe(94, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "a", 41);
      \u0275\u0275text(96);
      \u0275\u0275pipe(97, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(98, ProductDashboardPage_Conditional_98_Template, 26, 25, "div", 42);
      \u0275\u0275conditionalCreate(99, ProductDashboardPage_Conditional_99_Template, 18, 9, "div", 43);
      \u0275\u0275conditionalCreate(100, ProductDashboardPage_Conditional_100_Template, 4, 3, "div", 44);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(101, ProductDashboardPage_Conditional_101_Template, 28, 19, "div", 45);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 29, "productDashboard.title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 31, "productDashboard.subtitle"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 33, "productDashboard.refresh"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 11 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 12 : -1);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 35, "productDashboard.totalProducts"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.totalProducts());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 37, "productDashboard.activeProducts"));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(37, 39, "productDashboard.totalStock"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 41, ctx.totalStockQty()));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 43, "productDashboard.totalUnits"));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(52, 45, "productDashboard.lowStock"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.lowStockCount());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate3("", \u0275\u0275pipeBind1(57, 47, "productDashboard.lowStockHelp"), " (\u2264 ", ctx.lowStockThreshold, " ", \u0275\u0275pipeBind1(58, 49, "productDashboard.units"), ")");
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(66, 51, "productDashboard.outOfStock"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.outOfStockCount());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(71, 53, "productDashboard.zeroQtyProducts"));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(80, 55, "productDashboard.inventoryValue"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(83, 57, ctx.inventoryValue()));
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(91, 59, "productDashboard.stockAlerts"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(94, 61, "productDashboard.stockAlertsSubtitle"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(97, 63, "productDashboard.viewAllAlerts"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.alerts().length > 0 ? 98 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.alerts().length > 0 ? 99 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.alerts().length === 0 && !ctx.loading() ? 100 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.deadStockItems().length > 0 ? 101 : -1);
    }
  }, dependencies: [CommonModule, NgClass, RouterLink, PagerComponent, DecimalPipe, MoneyPipe, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductDashboardPage, [{
    type: Component,
    args: [{ selector: "cis-product-dashboard-page", standalone: true, imports: [CommonModule, RouterLink, BaseChartDirective, MoneyPipe, TranslatePipe, PagerComponent], template: `<!-- Header -->
<div class="flex items-center justify-between">
  <div>
    <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">{{ 'productDashboard.title' | translate }}</h2>
    <div class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ 'productDashboard.subtitle' | translate }}</div>
  </div>
  <button
    type="button"
    class="rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-900 disabled:opacity-70"
    (click)="load()"
    [disabled]="loading()"
    >
    {{ 'productDashboard.refresh' | translate }}
  </button>
</div>

@if (loading()) {
  <div class="mt-4 text-sm text-slate-600 dark:text-slate-400">{{ 'productDashboard.loading' | translate }}</div>
}
@if (error()) {
  <div class="mt-4 text-sm text-red-700 dark:text-red-400">{{ error() }}</div>
}

<!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
<!-- SECTION 1 \u2014 Top Summary Cards                                  -->
<!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
<div class="cis-stat-grid mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
  <!-- Total Products -->
  <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
    <div class="flex items-center gap-3">
      <div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-100 dark:bg-pink-900/30 text-indigo-600 dark:text-indigo-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4v10l8 4 8-4V7z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 7l8 4 8-4" />
        </svg>
      </div>
      <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'productDashboard.totalProducts' | translate }}</div>
    </div>
    <div class="mt-3 text-3xl font-extrabold text-slate-900 dark:text-slate-100">{{ totalProducts() }}</div>
    <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ 'productDashboard.activeProducts' | translate }}</div>
  </section>

  <!-- Total Stock Quantity -->
  <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
    <div class="flex items-center gap-3">
      <div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 13h16v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6z" />
        </svg>
      </div>
      <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'productDashboard.totalStock' | translate }}</div>
    </div>
    <div class="mt-3 text-3xl font-extrabold text-slate-900 dark:text-slate-100">{{ totalStockQty() | number }}</div>
    <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ 'productDashboard.totalUnits' | translate }}</div>
  </section>

  <!-- Low Stock Items -->
  <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-amber-200 dark:ring-amber-700">
    <div class="flex items-center gap-3">
      <div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01" />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            />
          </svg>
        </div>
        <div class="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">{{ 'productDashboard.lowStock' | translate }}</div>
      </div>
      <div class="mt-3 text-3xl font-extrabold text-amber-700 dark:text-amber-400">{{ lowStockCount() }}</div>
      <div class="mt-1 text-xs text-amber-600 dark:text-amber-500">{{ 'productDashboard.lowStockHelp' | translate }} (&le; {{ lowStockThreshold }} {{ 'productDashboard.units' | translate }})</div>
    </section>

    <!-- Out of Stock -->
    <section data-tone="red" class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-red-200 dark:ring-red-700">
      <div class="flex items-center gap-3">
        <div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
          </div>
          <div class="text-xs font-semibold uppercase tracking-wide text-red-700 dark:text-red-400">{{ 'productDashboard.outOfStock' | translate }}</div>
        </div>
        <div class="mt-3 text-3xl font-extrabold text-red-700 dark:text-red-400">{{ outOfStockCount() }}</div>
        <div class="mt-1 text-xs text-red-600 dark:text-red-500">{{ 'productDashboard.zeroQtyProducts' | translate }}</div>
      </section>

      <!-- Inventory Value -->
      <section data-tone="blue" class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
        <div class="flex items-center gap-3">
          <div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.5 0-3 .5-3 2s1.5 2 3 2 3 .5 3 2-1.5 2-3 2" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v2m0 10v2" />
            </svg>
          </div>
          <div class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ 'productDashboard.inventoryValue' | translate }}</div>
        </div>
        <div class="mt-3 text-2xl font-extrabold text-slate-900 dark:text-slate-100">{{ inventoryValue() | money }}</div>
        <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">&Sigma; (costPrice &times; quantity)</div>
      </section>
    </div>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <!-- SECTION 2 \u2014 Stock Alerts                                       -->
    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <div class="mt-8">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ 'productDashboard.stockAlerts' | translate }}</h3>
          <div class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ 'productDashboard.stockAlertsSubtitle' | translate }}</div>
        </div>
        <a class="text-sm font-semibold text-purple-900 dark:text-purple-400 hover:underline" routerLink="/expiry-alerts">{{ 'productDashboard.viewAllAlerts' | translate }}</a>
      </div>

      <!-- Alerts Pagination -->
      @if (alerts().length > 0) {
        <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-semibold text-slate-600 dark:text-slate-400">{{ 'productDashboard.total' | translate }}: {{ alerts().length }}</div>
          <div class="flex items-center gap-2">
            <label class="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {{ 'productDashboard.show' | translate }}
              <select
                class="ml-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                [value]="alertsPageSize()"
                (change)="setAlertsPageSize(($any($event.target)).value)"
                >
                <option [value]="5">5</option>
                <option [value]="10">10</option>
                <option [value]="20">20</option>
                <option [value]="50">50</option>
              </select>
            </label>
            <button
              class="rounded-lg bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
              (click)="alertsPrevPage()"
              [disabled]="alertsPageIndex() === 0"
              >
              {{ 'productDashboard.prev' | translate }}
            </button>
            <div class="text-xs font-semibold text-slate-600 dark:text-slate-400">{{ 'productDashboard.page' | translate }} {{ alertsPageIndex() + 1 }} / {{ alertsTotalPages() }}</div>
            <button
              class="rounded-lg bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
              (click)="alertsNextPage()"
              [disabled]="alertsPageIndex() >= alertsTotalPages() - 1"
              >
              {{ 'productDashboard.next' | translate }}
            </button>
          </div>
        </div>
      }

      <!-- Alerts Table -->
      @if (alerts().length > 0) {
        <div class="mt-3 overflow-auto rounded-2xl bg-white dark:bg-slate-800 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
          <table class="w-full border-collapse text-sm">
            <thead class="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{{ 'productDashboard.status' | translate }}</th>
                <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">SKU</th>
                <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{{ 'productDashboard.product' | translate }}</th>
                <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{{ 'productDashboard.qtyOnHand' | translate }}</th>
              </tr>
            </thead>
            <tbody>
              @for (a of displayedAlerts(); track a) {
                <tr class="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
                  <td class="px-4 py-3">
                    @if (a.status === 'out_of_stock') {
                      <span
                        class="inline-flex items-center gap-1.5 rounded-full bg-red-50 dark:bg-red-900/30 px-2.5 py-1 text-xs font-semibold text-red-700 dark:text-red-400"
                        >
                        <span class="h-2 w-2 rounded-full bg-red-500"></span>
                        {{ 'productDashboard.outOfStock' | translate }}
                      </span>
                    }
                    @if (a.status === 'running_low') {
                      <span
                        class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400"
                        >
                        <span class="h-2 w-2 rounded-full bg-amber-500"></span>
                        {{ 'productDashboard.runningLow' | translate }}
                      </span>
                    }
                  </td>
                  <td class="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{{ a.sku }}</td>
                  <td class="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{{ a.productName }}</td>
                  <td
                    class="px-4 py-3 text-right font-semibold"
                    [ngClass]="a.status === 'out_of_stock' ? 'text-red-700 dark:text-red-400' : 'text-amber-700 dark:text-amber-400'"
                    >
                    {{ a.qtyOnHand }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      <!-- No Alerts -->
      @if (alerts().length === 0 && !loading()) {
        <div
          class="mt-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 p-6 text-center ring-1 ring-emerald-200 dark:ring-emerald-700"
          >
          <div class="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{{ 'productDashboard.allGood' | translate }}</div>
        </div>
      }
    </div>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <!-- SECTION 3 \u2014 Charts                                             -->
    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <!-- <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3"> -->
    <!-- Chart 1: Stock by Category -->
    <!-- <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
    <h4 class="text-base font-semibold text-slate-900 dark:text-slate-100">Stock by Category</h4>
    <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">Inventory distribution across categories</div>
    <div class="mt-4" *ngIf="categoryLabels().length > 0">
      <canvas baseChart [type]="'doughnut'" [data]="categoryChartData()" [options]="categoryChartOptions"></canvas>
    </div>
    <div class="mt-4 py-8 text-center text-sm text-slate-400 dark:text-slate-500" *ngIf="categoryLabels().length === 0 && !loading()">
      No category data available
    </div>
  </section> -->

  <!-- Chart 2: Most Sold Products -->
  <!-- <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
  <h4 class="text-base font-semibold text-slate-900 dark:text-slate-100">Most Sold Products</h4>
  <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">Top 10 by total quantity sold (from sales)</div>
  <div class="mt-4" *ngIf="mostSoldLabels().length > 0">
    <canvas baseChart [type]="'bar'" [data]="mostSoldChartData()" [options]="mostSoldChartOptions"></canvas>
  </div>
  <div class="mt-4 py-8 text-center text-sm text-slate-400 dark:text-slate-500" *ngIf="mostSoldLabels().length === 0 && !loading()">
    No sales data available
  </div>
</section> -->

<!-- Chart 3: Dead Stock -->
<!-- <section class="rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
<h4 class="text-base font-semibold text-slate-900 dark:text-slate-100">Dead Stock</h4>
<div class="mt-1 text-xs text-slate-500 dark:text-slate-400">Products not sold in 30+ days (still in inventory)</div>
<div class="mt-4" *ngIf="deadStockLabels().length > 0">
  <canvas baseChart [type]="'bar'" [data]="deadStockChartData()" [options]="deadStockChartOptions"></canvas>
</div>
<div class="mt-4 py-8 text-center text-sm text-slate-400 dark:text-slate-500" *ngIf="deadStockLabels().length === 0 && !loading()">
  No dead stock detected
</div>
</section> -->
<!-- </div> -->

<!-- Dead Stock Detail Table -->
@if (deadStockItems().length > 0) {
  <div class="mt-6">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ 'productDashboard.deadStockDetails' | translate }}</h3>
        <div class="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {{ deadStockItems().length }} {{ 'productDashboard.deadStockDescription' | translate }}
        </div>
      </div>
    </div>
    <cis-pager class="mt-4 block" [total]="deadStockItems().length" [(pageSize)]="deadStockPageSize" [(pageIndex)]="deadStockPageIndex" />
    <div class="mt-4 overflow-auto rounded-2xl bg-white dark:bg-slate-800 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
      <table class="w-full border-collapse text-sm">
        <thead class="bg-slate-50 dark:bg-slate-700">
          <tr>
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">SKU</th>
            <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{{ 'productDashboard.product' | translate }}</th>
            <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{{ 'productDashboard.qtyOnHand' | translate }}</th>
            <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{{ 'productDashboard.daysSinceSale' | translate }}</th>
          </tr>
        </thead>
        <tbody>
          @for (d of displayedDeadStock(); track d) {
            <tr class="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
              <td class="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{{ d.sku }}</td>
              <td class="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{{ d.productName }}</td>
              <td class="px-4 py-3 text-right font-semibold text-slate-900 dark:text-slate-100">{{ d.qtyOnHand }}</td>
              <td class="px-4 py-3 text-right">
                @if (d.daysSinceLastSale !== null) {
                  <span class="font-semibold text-red-600 dark:text-red-400"
                    >{{ d.daysSinceLastSale }} {{ 'productDashboard.daysAgo' | translate }}</span
                    >
                  }
                  @if (d.daysSinceLastSale === null) {
                    <span class="text-xs text-slate-400 dark:text-slate-500">{{ 'productDashboard.neverSold' | translate }}</span>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  }
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductDashboardPage, { className: "ProductDashboardPage", filePath: "app/features/product-dashboard/product-dashboard.page.ts", lineNumber: 80 });
})();
export {
  ProductDashboardPage
};
//# sourceMappingURL=chunk-TJQAJAIN.js.map
