import {
  MoneyPipe
} from "./chunk-PU3GLBLC.js";
import {
  PagerComponent
} from "./chunk-YBZUVDR6.js";
import {
  TranslatePipe
} from "./chunk-NI4MFNYK.js";
import {
  CommonModule,
  Component,
  ContentChildren,
  Directive,
  ElementRef,
  Input,
  NgClass,
  NgTemplateOutlet,
  NgZone,
  Output,
  TemplateRef,
  computed,
  contentChildren,
  effect,
  forwardRef,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵHostDirectivesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuerySignal,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-YVWVIYO4.js";

// src/app/shared/ui/table/table-shell.component.ts
var _c0 = [[["", "actions", ""]], "*"];
var _c1 = ["[actions]", "*"];
function TableShellComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.title);
  }
}
function TableShellComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle);
  }
}
function TableShellComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div");
    \u0275\u0275conditionalCreate(2, TableShellComponent_Conditional_1_Conditional_2_Template, 2, 1, "div", 4);
    \u0275\u0275conditionalCreate(3, TableShellComponent_Conditional_1_Conditional_3_Template, 2, 1, "div", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275projection(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.title ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.subtitle ? 3 : -1);
  }
}
function TableShellComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projection(0, 1);
  }
}
function TableShellComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.emptyMessage);
  }
}
var ResponsiveTablesDirective = class _ResponsiveTablesDirective {
  element = inject(ElementRef);
  zone = inject(NgZone);
  observer;
  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      this.refresh();
      if (typeof MutationObserver === "undefined")
        return;
      this.observer = new MutationObserver(() => this.refresh());
      this.observer.observe(this.element.nativeElement, { childList: true, characterData: true, subtree: true });
    });
  }
  ngOnDestroy() {
    this.observer?.disconnect();
  }
  refresh() {
    for (const table of Array.from(this.element.nativeElement.querySelectorAll("table"))) {
      const header = table.tHead?.rows.item(0);
      if (!header)
        continue;
      table.classList.add("cis-responsive-table");
      table.setAttribute("role", "table");
      table.tHead.setAttribute("role", "rowgroup");
      header.setAttribute("role", "row");
      const labels = Array.from(header.cells).flatMap((cell) => {
        cell.setAttribute("role", "columnheader");
        cell.setAttribute("scope", "col");
        return Array(cell.colSpan).fill(cell.textContent?.trim() ?? "");
      });
      for (const body of Array.from(table.tBodies)) {
        body.setAttribute("role", "rowgroup");
        for (const row of Array.from(body.rows)) {
          row.setAttribute("role", "row");
          let column = 0;
          for (const cell of Array.from(row.cells)) {
            cell.setAttribute("role", cell.tagName === "TH" ? "rowheader" : "cell");
            if (cell.colSpan > 1) {
              cell.setAttribute("data-full-width", "");
              cell.removeAttribute("data-label");
            } else {
              cell.removeAttribute("data-full-width");
              cell.setAttribute("data-label", labels[column] ?? "");
            }
            column += cell.colSpan;
          }
        }
      }
    }
  }
  static \u0275fac = function ResponsiveTablesDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResponsiveTablesDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _ResponsiveTablesDirective, selectors: [["", "cisResponsiveTables", ""]] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResponsiveTablesDirective, [{
    type: Directive,
    args: [{
      selector: "[cisResponsiveTables]",
      standalone: true
    }]
  }], null, null);
})();
var TableShellComponent = class _TableShellComponent {
  title = null;
  subtitle = null;
  empty = false;
  emptyMessage = "No data";
  static \u0275fac = function TableShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TableShellComponent, selectors: [["cis-table-shell"]], inputs: { title: "title", subtitle: "subtitle", empty: "empty", emptyMessage: "emptyMessage" }, features: [\u0275\u0275HostDirectivesFeature([ResponsiveTablesDirective])], ngContentSelectors: _c1, decls: 5, vars: 3, consts: [[1, "cis-table-surface", "rounded-2xl", "bg-white", "dark:bg-slate-800", "p-4", "shadow-sm", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "cis-table-content", 3, "ngClass"], [1, "rounded-xl", "bg-slate-50", "p-4", "text-sm", "text-slate-600", "ring-1", "ring-slate-100"], [1, "text-base", "font-semibold", "text-slate-900"], [1, "mt-1", "text-xs", "text-slate-500"]], template: function TableShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef(_c0);
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, TableShellComponent_Conditional_1_Template, 5, 2, "div", 1);
      \u0275\u0275elementStart(2, "div", 2);
      \u0275\u0275conditionalCreate(3, TableShellComponent_Conditional_3_Template, 1, 0)(4, TableShellComponent_Conditional_4_Template, 2, 1, "div", 3);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.title || ctx.subtitle ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.title || ctx.subtitle ? "mt-3" : "");
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.empty ? 3 : 4);
    }
  }, dependencies: [CommonModule, NgClass], styles: ["\n\n[_nghost-%COMP%], \n.cis-table-surface[_ngcontent-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.cis-table-content[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n@media (max-width: 767px) {\n  .cis-table-surface[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n}\n/*# sourceMappingURL=table-shell.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableShellComponent, [{
    type: Component,
    args: [{ selector: "cis-table-shell", standalone: true, imports: [CommonModule], hostDirectives: [ResponsiveTablesDirective], template: `<div class="cis-table-surface rounded-2xl bg-white dark:bg-slate-800 p-4 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
  @if (title || subtitle) {
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        @if (title) {
          <div class="text-base font-semibold text-slate-900">{{ title }}</div>
        }
        @if (subtitle) {
          <div class="mt-1 text-xs text-slate-500">{{ subtitle }}</div>
        }
      </div>
      <ng-content select="[actions]" />
    </div>
  }

  <div class="cis-table-content" [ngClass]="(title || subtitle) ? 'mt-3' : ''">
    @if (!empty) {
      <ng-content />
    } @else {
      <div class="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 ring-1 ring-slate-100">{{ emptyMessage }}</div>
    }
  </div>
</div>
`, styles: ["/* src/app/shared/ui/table/table-shell.component.scss */\n:host,\n.cis-table-surface {\n  display: block;\n  min-width: 0;\n}\n.cis-table-content {\n  overflow-x: auto;\n}\n@media (max-width: 767px) {\n  .cis-table-surface {\n    padding: 12px;\n  }\n}\n/*# sourceMappingURL=table-shell.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], subtitle: [{
    type: Input
  }], empty: [{
    type: Input
  }], emptyMessage: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TableShellComponent, { className: "TableShellComponent", filePath: "app/shared/ui/table/table-shell.component.ts", lineNumber: 69 });
})();

// src/app/shared/ui/table/data-table.component.ts
var _c02 = (a0, a1) => [a0, a1];
var _c12 = (a0, a1) => ({ $implicit: a0, index: a1 });
function CisDataTableComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "cis-pager", 7);
    \u0275\u0275twoWayListener("pageSizeChange", function CisDataTableComponent_Conditional_0_Template_cis_pager_pageSizeChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.pageSize, $event) || (ctx_r1.pageSize = $event);
      return \u0275\u0275resetView($event);
    })("pageIndexChange", function CisDataTableComponent_Conditional_0_Template_cis_pager_pageIndexChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.pageIndex, $event) || (ctx_r1.pageIndex = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("total", ctx_r1.rows().length);
    \u0275\u0275twoWayProperty("pageSize", ctx_r1.pageSize)("pageIndex", ctx_r1.pageIndex);
  }
}
function CisDataTableComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 4);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(4, _c02, ctx_r1.alignClass(c_r3.align), c_r3.class ?? ""));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, c_r3.label));
  }
}
function CisDataTableComponent_For_9_For_2_Case_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CisDataTableComponent_For_9_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CisDataTableComponent_For_9_For_2_Case_1_ng_container_0_Template, 1, 0, "ng-container", 11);
  }
  if (rf & 2) {
    const c_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r6 = \u0275\u0275nextContext();
    const row_r5 = ctx_r6.$implicit;
    const \u0275$index_19_r8 = ctx_r6.$index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.templateFor(c_r6.key))("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c12, row_r5, \u0275$index_19_r8));
  }
}
function CisDataTableComponent_For_9_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "money");
  }
  if (rf & 2) {
    const c_r6 = \u0275\u0275nextContext().$implicit;
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx_r1.cellMoney(c_r6, row_r5)), " ");
  }
}
function CisDataTableComponent_For_9_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r6 = \u0275\u0275nextContext().$implicit;
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.badgeClass(c_r6, row_r5));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cellValue(c_r6, row_r5));
  }
}
function CisDataTableComponent_For_9_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const c_r6 = \u0275\u0275nextContext().$implicit;
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r1.cellValue(c_r6, row_r5) ?? "\u2014", " ");
  }
}
function CisDataTableComponent_For_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 9);
    \u0275\u0275conditionalCreate(1, CisDataTableComponent_For_9_For_2_Case_1_Template, 1, 5, "ng-container")(2, CisDataTableComponent_For_9_For_2_Case_2_Template, 2, 3)(3, CisDataTableComponent_For_9_For_2_Case_3_Template, 2, 2, "span", 10)(4, CisDataTableComponent_For_9_For_2_Case_4_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_22_0;
    const c_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(2, _c02, ctx_r1.alignClass(c_r6.align), c_r6.class ?? ""));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_22_0 = c_r6.type ?? "text") === "template" ? 1 : tmp_22_0 === "money" ? 2 : tmp_22_0 === "badge" ? 3 : 4);
  }
}
function CisDataTableComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 8);
    \u0275\u0275listener("click", function CisDataTableComponent_For_9_Template_tr_click_0_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rowClick.emit(row_r5));
    });
    \u0275\u0275repeaterCreate(1, CisDataTableComponent_For_9_For_2_Template, 5, 5, "td", 9, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("cursor-pointer", ctx_r1.clickable());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.columns());
  }
}
function CisDataTableComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 6)(1, "td", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.columns().length);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, ctx_r1.emptyMessage()), " ");
  }
}
function CisDataTableComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 6)(1, "td", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.columns().length);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "common.loading"), " ");
  }
}
var CisCellDirective = class _CisCellDirective {
  cisCell = input.required(...ngDevMode ? [{ debugName: "cisCell" }] : []);
  template = inject(TemplateRef);
  static \u0275fac = function CisCellDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CisCellDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _CisCellDirective, selectors: [["ng-template", "cisCell", ""]], inputs: { cisCell: [1, "cisCell"] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CisCellDirective, [{
    type: Directive,
    args: [{
      selector: "ng-template[cisCell]",
      standalone: true
    }]
  }], null, { cisCell: [{ type: Input, args: [{ isSignal: true, alias: "cisCell", required: true }] }] });
})();
var CisDataTableComponent = class _CisDataTableComponent {
  columns = input.required(...ngDevMode ? [{ debugName: "columns" }] : []);
  rows = input.required(...ngDevMode ? [{ debugName: "rows" }] : []);
  loading = input(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  /** Translation key (or text) for the empty state. */
  emptyMessage = input("common.noData", ...ngDevMode ? [{ debugName: "emptyMessage" }] : []);
  /** Built-in pager; set false when the page handles pagination itself. */
  paged = input(true, ...ngDevMode ? [{ debugName: "paged" }] : []);
  pageSize = signal(10, ...ngDevMode ? [{ debugName: "pageSize" }] : []);
  pageIndex = signal(0, ...ngDevMode ? [{ debugName: "pageIndex" }] : []);
  /** Set true when handling rowClick — rows show pointer cursor. */
  clickable = input(false, ...ngDevMode ? [{ debugName: "clickable" }] : []);
  rowClick = output();
  cellTemplates = contentChildren(CisCellDirective, ...ngDevMode ? [{ debugName: "cellTemplates" }] : []);
  templateMap = computed(() => {
    const map = /* @__PURE__ */ new Map();
    for (const d of this.cellTemplates())
      map.set(d.cisCell(), d.template);
    return map;
  }, ...ngDevMode ? [{ debugName: "templateMap" }] : []);
  displayed = computed(() => {
    if (!this.paged())
      return this.rows();
    const start = this.pageIndex() * this.pageSize();
    return this.rows().slice(start, start + this.pageSize());
  }, ...ngDevMode ? [{ debugName: "displayed" }] : []);
  /** Clamp page when the row set shrinks (filters, deletes). */
  clamp = effect(() => {
    const total = this.rows().length;
    const size = this.pageSize();
    if (this.pageIndex() > 0 && this.pageIndex() * size >= Math.max(total, 1)) {
      this.pageIndex.set(Math.max(0, Math.ceil(Math.max(total, 1) / size) - 1));
    }
  }, ...ngDevMode ? [{ debugName: "clamp" }] : []);
  templateFor(key) {
    return this.templateMap().get(key) ?? null;
  }
  cellValue(col, row) {
    if (col.value)
      return col.value(row);
    return row?.[col.key];
  }
  cellMoney(col, row) {
    const v = this.cellValue(col, row);
    const n = Number(v);
    return v == null || Number.isNaN(n) ? null : n;
  }
  badgeClass(col, row) {
    return col.badgeClass?.(row) ?? "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300";
  }
  alignClass(align) {
    return align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";
  }
  static \u0275fac = function CisDataTableComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CisDataTableComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CisDataTableComponent, selectors: [["cis-data-table"]], contentQueries: function CisDataTableComponent_ContentQueries(rf, ctx, dirIndex) {
    if (rf & 1) {
      \u0275\u0275contentQuerySignal(dirIndex, ctx.cellTemplates, CisCellDirective, 4);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { columns: [1, "columns"], rows: [1, "rows"], loading: [1, "loading"], emptyMessage: [1, "emptyMessage"], paged: [1, "paged"], clickable: [1, "clickable"] }, outputs: { rowClick: "rowClick" }, features: [\u0275\u0275HostDirectivesFeature([ResponsiveTablesDirective])], decls: 12, vars: 3, consts: [[1, "mb-3", "block", 3, "total", "pageSize", "pageIndex"], [1, "overflow-auto", "rounded-xl", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "w-full", "border-collapse", "text-sm"], [1, "bg-slate-50", "dark:bg-slate-700"], [1, "px-3", "py-2", "text-xs", "font-semibold", "text-slate-600", "dark:text-slate-300", 3, "ngClass"], [1, "border-t", "border-slate-100", "dark:border-slate-700", 3, "cursor-pointer"], [1, "border-t", "border-slate-100", "dark:border-slate-700"], [1, "mb-3", "block", 3, "pageSizeChange", "pageIndexChange", "total", "pageSize", "pageIndex"], [1, "border-t", "border-slate-100", "dark:border-slate-700", 3, "click"], [1, "px-3", "py-2", "text-slate-900", "dark:text-slate-300", 3, "ngClass"], [1, "inline-block", "rounded-full", "px-2", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "px-3", "py-6", "text-center", "text-sm", "text-slate-500", "dark:text-slate-400"]], template: function CisDataTableComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, CisDataTableComponent_Conditional_0_Template, 1, 3, "cis-pager", 0);
      \u0275\u0275elementStart(1, "div", 1)(2, "table", 2)(3, "thead", 3)(4, "tr");
      \u0275\u0275repeaterCreate(5, CisDataTableComponent_For_6_Template, 3, 7, "th", 4, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "tbody");
      \u0275\u0275repeaterCreate(8, CisDataTableComponent_For_9_Template, 3, 2, "tr", 5, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275conditionalCreate(10, CisDataTableComponent_Conditional_10_Template, 4, 4, "tr", 6);
      \u0275\u0275conditionalCreate(11, CisDataTableComponent_Conditional_11_Template, 4, 4, "tr", 6);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.paged() && ctx.rows().length > 0 ? 0 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275repeater(ctx.columns());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.displayed());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.loading() && ctx.rows().length === 0 ? 10 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 11 : -1);
    }
  }, dependencies: [CommonModule, NgClass, NgTemplateOutlet, PagerComponent, TranslatePipe, MoneyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CisDataTableComponent, [{
    type: Component,
    args: [{
      selector: "cis-data-table",
      standalone: true,
      imports: [CommonModule, TranslatePipe, MoneyPipe, PagerComponent],
      hostDirectives: [ResponsiveTablesDirective],
      template: `
    @if (paged() && rows().length > 0) {
      <cis-pager
        class="mb-3 block"
        [total]="rows().length"
        [(pageSize)]="pageSize"
        [(pageIndex)]="pageIndex"
        />
    }
    
    <div class="overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">
      <table class="w-full border-collapse text-sm">
        <thead class="bg-slate-50 dark:bg-slate-700">
          <tr>
            @for (c of columns(); track c) {
              <th
                class="px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300"
                [ngClass]="[alignClass(c.align), c.class ?? '']"
              >{{ c.label | translate }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of displayed(); track row; let i = $index) {
            <tr
              class="border-t border-slate-100 dark:border-slate-700"
              [class.cursor-pointer]="clickable()"
              (click)="rowClick.emit(row)"
              >
              @for (c of columns(); track c) {
                <td
                  class="px-3 py-2 text-slate-900 dark:text-slate-300"
                  [ngClass]="[alignClass(c.align), c.class ?? '']"
                  >
                  @switch (c.type ?? 'text') {
                    @case ('template') {
                      <ng-container *ngTemplateOutlet="templateFor(c.key); context: { $implicit: row, index: i }" />
                    }
                    @case ('money') {
                      {{ cellMoney(c, row) | money }}
                    }
                    @case ('badge') {
                      <span class="inline-block rounded-full px-2 py-0.5 text-xs font-semibold" [ngClass]="badgeClass(c, row)">{{ cellValue(c, row) }}</span>
                    }
                    @default {
                      {{ cellValue(c, row) ?? '\u2014' }}
                    }
                  }
                </td>
              }
            </tr>
          }
          @if (!loading() && rows().length === 0) {
            <tr class="border-t border-slate-100 dark:border-slate-700">
              <td [attr.colspan]="columns().length" class="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {{ emptyMessage() | translate }}
              </td>
            </tr>
          }
          @if (loading()) {
            <tr class="border-t border-slate-100 dark:border-slate-700">
              <td [attr.colspan]="columns().length" class="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {{ 'common.loading' | translate }}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
    `
    }]
  }], null, { columns: [{ type: Input, args: [{ isSignal: true, alias: "columns", required: true }] }], rows: [{ type: Input, args: [{ isSignal: true, alias: "rows", required: true }] }], loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], emptyMessage: [{ type: Input, args: [{ isSignal: true, alias: "emptyMessage", required: false }] }], paged: [{ type: Input, args: [{ isSignal: true, alias: "paged", required: false }] }], clickable: [{ type: Input, args: [{ isSignal: true, alias: "clickable", required: false }] }], rowClick: [{ type: Output, args: ["rowClick"] }], cellTemplates: [{ type: ContentChildren, args: [forwardRef(() => CisCellDirective), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CisDataTableComponent, { className: "CisDataTableComponent", filePath: "app/shared/ui/table/data-table.component.ts", lineNumber: 137 });
})();
var CIS_TABLE_IMPORTS = [CisDataTableComponent, CisCellDirective];

export {
  ResponsiveTablesDirective,
  CisCellDirective,
  CisDataTableComponent,
  CIS_TABLE_IMPORTS
};
//# sourceMappingURL=chunk-2AZVXFMG.js.map
