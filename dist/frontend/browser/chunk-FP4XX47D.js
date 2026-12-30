import {
  ReceiptPrintService,
  WhatsappApiService
} from "./chunk-S5QBJLZ2.js";
import {
  takeUntilDestroyed
} from "./chunk-V7QCAAYC.js";
import {
  ModalComponent
} from "./chunk-BBD5LARU.js";
import {
  MoneyPipe
} from "./chunk-PU3GLBLC.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-M3DWOT55.js";
import {
  TranslatePipe
} from "./chunk-R3N3EUHE.js";
import {
  ApplicationRef,
  CommonModule,
  Component,
  DatePipe,
  DestroyRef,
  EventEmitter,
  GraphqlService,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NEVER,
  NgClass,
  NgModule,
  NgZone,
  Observable,
  Output,
  RuntimeError,
  Subject,
  ViewChild,
  computed,
  filter,
  formatRuntimeError,
  inject,
  makeEnvironmentProviders,
  map,
  provideAppInitializer,
  setClassMetadata,
  signal,
  switchMap,
  take,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵinterpolate,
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
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-YVWVIYO4.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-Y5RQAIA6.js";

// src/app/shared/ui/barcode-scanner/barcode-scanner.component.ts
var _c0 = ["preview"];
function BarcodeScannerComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "span", 9);
    \u0275\u0275elementEnd();
  }
}
function BarcodeScannerComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Starting camera\u2026");
    \u0275\u0275elementEnd();
  }
}
function BarcodeScannerComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Point the camera at the product barcode.");
    \u0275\u0275elementEnd();
  }
}
function BarcodeScannerComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
var BarcodeScannerComponent = class _BarcodeScannerComponent {
  open = false;
  title = "Scan barcode";
  scanned = new EventEmitter();
  close = new EventEmitter();
  preview;
  status = "idle";
  errorMessage = "";
  controls;
  generation = 0;
  ngOnChanges(changes) {
    if (!changes["open"])
      return;
    if (this.open) {
      this.status = "starting";
      this.errorMessage = "";
      setTimeout(() => this.start());
    } else {
      this.stop();
    }
  }
  ngOnDestroy() {
    this.stop();
  }
  requestClose() {
    this.stop();
    this.close.emit();
  }
  start() {
    return __async(this, null, function* () {
      const generation = ++this.generation;
      if (!this.open)
        return;
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        this.status = "error";
        this.errorMessage = "Camera scanning needs a secure (HTTPS) connection or localhost.";
        return;
      }
      const video = this.preview?.nativeElement;
      if (!video)
        return;
      try {
        const [{ BrowserMultiFormatReader, BarcodeFormat }, { DecodeHintType }] = yield Promise.all([
          import("./chunk-7BHFTDZJ.js"),
          import("./chunk-2MDFZV3M.js")
        ]);
        if (generation !== this.generation)
          return;
        const hints = /* @__PURE__ */ new Map();
        hints.set(DecodeHintType.POSSIBLE_FORMATS, [
          BarcodeFormat.EAN_13,
          BarcodeFormat.EAN_8,
          BarcodeFormat.UPC_A,
          BarcodeFormat.UPC_E,
          BarcodeFormat.CODE_128,
          BarcodeFormat.CODE_39,
          BarcodeFormat.CODE_93,
          BarcodeFormat.ITF,
          BarcodeFormat.QR_CODE,
          BarcodeFormat.DATA_MATRIX
        ]);
        const reader = new BrowserMultiFormatReader(hints, { delayBetweenScanAttempts: 200, delayBetweenScanSuccess: 1500 });
        const controls = yield reader.decodeFromConstraints({ video: { facingMode: "environment" }, audio: false }, video, (result, _error, scanControls) => {
          if (!result || generation !== this.generation)
            return;
          const text = result.getText().trim();
          if (!text)
            return;
          scanControls.stop();
          this.scanned.emit(text);
          this.requestClose();
        });
        if (generation !== this.generation) {
          controls.stop();
          return;
        }
        this.controls = controls;
        this.status = "scanning";
      } catch (error) {
        if (generation !== this.generation)
          return;
        this.status = "error";
        this.errorMessage = this.describeError(error);
      }
    });
  }
  stop() {
    this.generation++;
    this.controls?.stop();
    this.controls = void 0;
    const video = this.preview?.nativeElement;
    const stream = video?.srcObject;
    if (stream instanceof MediaStream)
      stream.getTracks().forEach((track) => track.stop());
    if (video)
      video.srcObject = null;
    if (this.status !== "error")
      this.status = "idle";
  }
  describeError(error) {
    if (error instanceof DOMException) {
      if (error.name === "NotAllowedError")
        return "Camera permission was denied. Allow camera access for this site and try again.";
      if (error.name === "NotFoundError" || error.name === "OverconstrainedError")
        return "No camera was found on this device.";
      if (error.name === "NotReadableError")
        return "The camera is busy in another app. Close it and try again.";
      if (error.name === "SecurityError")
        return "Camera scanning needs a secure (HTTPS) connection or localhost.";
    }
    return "Could not start the camera. Check browser permissions and try again.";
  }
  static \u0275fac = function BarcodeScannerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BarcodeScannerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BarcodeScannerComponent, selectors: [["cis-barcode-scanner"]], viewQuery: function BarcodeScannerComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.preview = _t.first);
    }
  }, inputs: { open: "open", title: "title" }, outputs: { scanned: "scanned", close: "close" }, features: [\u0275\u0275NgOnChangesFeature], decls: 11, vars: 6, consts: [["preview", ""], ["maxWidthClass", "max-w-md", 3, "close", "open", "title"], [1, "scanner-body"], ["playsinline", "", "muted", "", "autoplay", "", 1, "scanner-video"], ["aria-hidden", "true", 1, "scanner-overlay"], ["role", "status", 1, "scanner-status"], ["role", "alert", 1, "scanner-error"], [1, "scanner-actions"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "hover:bg-slate-200", "dark:bg-slate-700", "dark:text-slate-200", "dark:hover:bg-slate-600", 3, "click"], [1, "scanner-frame"]], template: function BarcodeScannerComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "cis-modal", 1);
      \u0275\u0275listener("close", function BarcodeScannerComponent_Template_cis_modal_close_0_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.requestClose());
      });
      \u0275\u0275elementStart(1, "div", 2);
      \u0275\u0275element(2, "video", 3, 0);
      \u0275\u0275conditionalCreate(4, BarcodeScannerComponent_Conditional_4_Template, 2, 0, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, BarcodeScannerComponent_Conditional_5_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(6, BarcodeScannerComponent_Conditional_6_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(7, BarcodeScannerComponent_Conditional_7_Template, 2, 1, "p", 6);
      \u0275\u0275elementStart(8, "div", 7)(9, "button", 8);
      \u0275\u0275listener("click", function BarcodeScannerComponent_Template_button_click_9_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.requestClose());
      });
      \u0275\u0275text(10, "Cancel");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275property("open", ctx.open)("title", ctx.title);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.status === "starting" || ctx.status === "scanning" ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.status === "starting" ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.status === "scanning" ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.status === "error" ? 7 : -1);
    }
  }, dependencies: [ModalComponent], styles: ["\n\n.scanner-body[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border-radius: 14px;\n  background: #0f172a;\n}\n.scanner-video[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  aspect-ratio: 4/3;\n  object-fit: cover;\n}\n.scanner-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.scanner-frame[_ngcontent-%COMP%] {\n  width: 72%;\n  height: 55%;\n  border: 3px solid rgba(167, 139, 250, 0.95);\n  border-radius: 14px;\n  box-shadow: 0 0 0 9999px rgba(15, 23, 42, 0.4);\n}\n.scanner-status[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  font-size: 13px;\n  color: #64748b;\n  text-align: center;\n}\n.scanner-error[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  font-size: 13px;\n  color: #b81104;\n  text-align: center;\n}\n.scanner-actions[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  display: flex;\n  justify-content: flex-end;\n}\n/*# sourceMappingURL=barcode-scanner.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BarcodeScannerComponent, [{
    type: Component,
    args: [{ selector: "cis-barcode-scanner", standalone: true, imports: [ModalComponent], template: `<cis-modal [open]="open" [title]="title" maxWidthClass="max-w-md" (close)="requestClose()">
  <div class="scanner-body">
    <video #preview class="scanner-video" playsinline muted autoplay></video>
    @if (status === 'starting' || status === 'scanning') {
      <div class="scanner-overlay" aria-hidden="true"><span class="scanner-frame"></span></div>
    }
  </div>
  @if (status === 'starting') {
    <p class="scanner-status" role="status">Starting camera\u2026</p>
  }
  @if (status === 'scanning') {
    <p class="scanner-status" role="status">Point the camera at the product barcode.</p>
  }
  @if (status === 'error') {
    <p class="scanner-error" role="alert">{{ errorMessage }}</p>
  }
  <div class="scanner-actions">
    <button type="button" class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600" (click)="requestClose()">Cancel</button>
  </div>
</cis-modal>
`, styles: ["/* src/app/shared/ui/barcode-scanner/barcode-scanner.component.scss */\n.scanner-body {\n  position: relative;\n  overflow: hidden;\n  border-radius: 14px;\n  background: #0f172a;\n}\n.scanner-video {\n  display: block;\n  width: 100%;\n  aspect-ratio: 4/3;\n  object-fit: cover;\n}\n.scanner-overlay {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.scanner-frame {\n  width: 72%;\n  height: 55%;\n  border: 3px solid rgba(167, 139, 250, 0.95);\n  border-radius: 14px;\n  box-shadow: 0 0 0 9999px rgba(15, 23, 42, 0.4);\n}\n.scanner-status {\n  margin-top: 10px;\n  font-size: 13px;\n  color: #64748b;\n  text-align: center;\n}\n.scanner-error {\n  margin-top: 10px;\n  font-size: 13px;\n  color: #b81104;\n  text-align: center;\n}\n.scanner-actions {\n  margin-top: 14px;\n  display: flex;\n  justify-content: flex-end;\n}\n/*# sourceMappingURL=barcode-scanner.component.css.map */\n"] }]
  }], null, { open: [{
    type: Input,
    args: [{ required: true }]
  }], title: [{
    type: Input
  }], scanned: [{
    type: Output
  }], close: [{
    type: Output
  }], preview: [{
    type: ViewChild,
    args: ["preview"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BarcodeScannerComponent, { className: "BarcodeScannerComponent", filePath: "app/shared/ui/barcode-scanner/barcode-scanner.component.ts", lineNumber: 15 });
})();

// src/app/shared/ui/return-dialog/return-dialog.component.ts
function ReturnDialogComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "common.loading"));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 27);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "customers.debt"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, s_r2.customerDebt));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_18_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 28)(1, "input", 29);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_18_Conditional_4_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.overrideWindow.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r3.overrideWindow());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "returns.overrideWindow"), " ");
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275conditionalCreate(4, ReturnDialogComponent_Conditional_10_Conditional_18_Conditional_4_Template, 4, 4, "label", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind1(2, 4, "returns.windowPassed"), " (", s_r2.windowDays, " ", \u0275\u0275pipeBind1(3, 6, "returns.days"), ") ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.isAdmin ? 4 : -1);
  }
}
function ReturnDialogComponent_Conditional_10_For_44_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" \xB7 ", \u0275\u0275pipeBind1(2, 2, "returns.alreadyReturned"), ": ", r_r7.line.returnedQuantity);
  }
}
function ReturnDialogComponent_Conditional_10_For_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 30)(1, "td", 31)(2, "input", 32);
    \u0275\u0275listener("change", function ReturnDialogComponent_Conditional_10_For_44_Template_input_change_2_listener() {
      const \u0275$index_104_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleRow(\u0275$index_104_r6));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td", 33)(4, "div", 23);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 34);
    \u0275\u0275text(7);
    \u0275\u0275conditionalCreate(8, ReturnDialogComponent_Conditional_10_For_44_Conditional_8_Template, 3, 4, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td", 35);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 36);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 35);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 37)(17, "input", 38);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_For_44_Template_input_ngModelChange_17_listener($event) {
      const \u0275$index_104_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setQty(\u0275$index_104_r6, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 33)(19, "select", 39);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_For_44_Template_select_ngModelChange_19_listener($event) {
      const \u0275$index_104_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.setCondition(\u0275$index_104_r6, $event));
    });
    \u0275\u0275elementStart(20, "option", 40);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 41);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "option", 42);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const r_r7 = ctx.$implicit;
    \u0275\u0275classProp("opacity-50", r_r7.line.returnableQuantity <= 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", r_r7.selected)("disabled", r_r7.line.returnableQuantity <= 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r7.line.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r7.line.sku);
    \u0275\u0275advance();
    \u0275\u0275conditional(r_r7.line.returnedQuantity > 0 ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r7.line.soldQuantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r7.line.returnableQuantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 18, r_r7.line.effectiveUnitPrice));
    \u0275\u0275advance(3);
    \u0275\u0275property("max", r_r7.line.returnableQuantity)("ngModel", r_r7.qty)("disabled", !r_r7.selected);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", r_r7.condition)("disabled", !r_r7.selected);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 20, "returns.cond.RESALABLE"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 22, "returns.cond.DAMAGED"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 24, "returns.cond.EXPIRED"));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_For_2_Template_button_click_0_listener() {
      const p_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.addProduct(p_r10));
    });
    \u0275\u0275elementStart(1, "span")(2, "span", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 51);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 52);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r10 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xB7 ", p_r10.sku);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 3, p_r10.sellingPrice));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "common.noData"));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275repeaterCreate(1, ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_For_2_Template, 9, 5, "button", 48, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(3, ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_Conditional_3_Template, 3, 3, "div", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.filteredProducts());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r3.filteredProducts().length ? 3 : -1);
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 30)(1, "td", 33)(2, "div", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 54);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 37)(7, "input", 55);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_For_19_Template_input_ngModelChange_7_listener($event) {
      const \u0275$index_220_r12 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.setNewQty(\u0275$index_220_r12, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 37)(9, "input", 56);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_For_19_Template_input_ngModelChange_9_listener($event) {
      const \u0275$index_220_r12 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.setNewPrice(\u0275$index_220_r12, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 36);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 37)(14, "button", 57);
    \u0275\u0275listener("click", function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_For_19_Template_button_click_14_listener() {
      const \u0275$index_220_r12 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.removeNewLine(\u0275$index_220_r12));
    });
    \u0275\u0275text(15, "\xD7");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const l_r13 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r13.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r13.sku);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", l_r13.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", l_r13.unitPrice);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 5, l_r13.quantity * l_r13.unitPrice));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "table", 12)(2, "thead", 13)(3, "tr")(4, "th", 15);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 16);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 16);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 16);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "th", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_For_19_Template, 16, 7, "tr", 30, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, "common.product"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 6, "common.quantity"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 8, "common.price"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 10, "common.total"));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.newLines());
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44)(4, "input", 45);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_48_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.productQuery.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_6_Template, 4, 1, "div", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ReturnDialogComponent_Conditional_10_Conditional_48_Conditional_7_Template, 20, 12, "div", 47);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 6, "returns.newProducts"));
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind1(5, 8, "returns.searchProduct")))("ngModel", ctx_r3.productQuery());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.productQuery().trim() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.newLines().length ? 7 : -1);
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 22);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 23);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 58)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "returns.newTotal"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 7, ctx_r3.newTotal()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.difference() > 0 ? "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300" : ctx_r3.difference() < 0 ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, ctx_r3.difference() > 0 ? "returns.customerPays" : ctx_r3.difference() < 0 ? "returns.shopRefunds" : "returns.evenExchange"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 11, ctx_r3.difference() < 0 ? -ctx_r3.difference() : ctx_r3.difference()));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_60_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 2, ctx_r3.difference() - (ctx_r3.amountReceived() ?? ctx_r3.difference())), " ", \u0275\u0275pipeBind1(3, 4, "returns.debtNote"));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "select", 59);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_60_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.paymentMethod.set($event));
    });
    \u0275\u0275elementStart(4, "option", 60);
    \u0275\u0275text(5, "Cash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "option", 61);
    \u0275\u0275text(7, "M-Pesa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "option", 62);
    \u0275\u0275text(9, "Airtel Money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 63);
    \u0275\u0275text(11, "Tigo-Pesa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option", 64);
    \u0275\u0275text(13, "Card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "option", 65);
    \u0275\u0275text(15, "Bank");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "option", 66);
    \u0275\u0275text(17, "Other");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "label", 25);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementStart(21, "input", 67);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_60_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.amountReceived.set($event === "" ? null : +$event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, ReturnDialogComponent_Conditional_10_Conditional_60_Conditional_22_Template, 4, 6, "div", 68);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(2, 5, "customers.paymentMethod"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r3.paymentMethod());
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(20, 7, "customers.receivedAmount"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r3.amountReceived() ?? ctx_r3.difference());
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r3.amountReceived() ?? ctx_r3.difference()) < ctx_r3.difference() ? 22 : -1);
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "div", 70);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 71)(5, "input", 72);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_0_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.debtCredit.set($event === "" || $event === null ? null : +$event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 73);
    \u0275\u0275listener("click", function ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.useFullDebtCredit());
    });
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "returns.debtChoice"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r3.debtCredit());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 5, "returns.applyToDebt"));
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "select", 59);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_1_Template_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.refundMethod.set($event));
    });
    \u0275\u0275elementStart(7, "option", 60);
    \u0275\u0275text(8, "Cash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "option", 61);
    \u0275\u0275text(10, "M-Pesa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "option", 62);
    \u0275\u0275text(12, "Airtel Money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 63);
    \u0275\u0275text(14, "Tigo-Pesa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "option", 65);
    \u0275\u0275text(16, "Bank");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 66);
    \u0275\u0275text(18, "Other");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(2, 3, "returns.refundMethod"), " \u2014 ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 5, ctx_r3.cashRefund()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r3.refundMethod());
  }
}
function ReturnDialogComponent_Conditional_10_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_0_Template, 9, 7, "div", 69);
    \u0275\u0275conditionalCreate(1, ReturnDialogComponent_Conditional_10_Conditional_61_Conditional_1_Template, 19, 7, "label", 25);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r3.hasDebt() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.cashRefund() > 0 ? 1 : -1);
  }
}
function ReturnDialogComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div")(2, "span", 9);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "span", 9);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div")(12, "span", 9);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, ReturnDialogComponent_Conditional_10_Conditional_17_Template, 7, 6, "div");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, ReturnDialogComponent_Conditional_10_Conditional_18_Template, 5, 8, "div", 10);
    \u0275\u0275elementStart(19, "div", 11)(20, "table", 12)(21, "thead", 13)(22, "tr");
    \u0275\u0275element(23, "th", 14);
    \u0275\u0275elementStart(24, "th", 15);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th", 16);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "th", 16);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "th", 16);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "th", 16);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "th", 15);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "tbody");
    \u0275\u0275repeaterCreate(43, ReturnDialogComponent_Conditional_10_For_44_Template, 29, 26, "tr", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "p", 18);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(48, ReturnDialogComponent_Conditional_10_Conditional_48_Template, 8, 10);
    \u0275\u0275elementStart(49, "div", 19)(50, "div", 20)(51, "div", 21)(52, "span", 22);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 23);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(58, ReturnDialogComponent_Conditional_10_Conditional_58_Template, 14, 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 24);
    \u0275\u0275conditionalCreate(60, ReturnDialogComponent_Conditional_10_Conditional_60_Template, 23, 9);
    \u0275\u0275conditionalCreate(61, ReturnDialogComponent_Conditional_10_Conditional_61_Template, 2, 2);
    \u0275\u0275elementStart(62, "label", 25);
    \u0275\u0275text(63);
    \u0275\u0275pipe(64, "translate");
    \u0275\u0275elementStart(65, "input", 26);
    \u0275\u0275listener("ngModelChange", function ReturnDialogComponent_Conditional_10_Template_input_ngModelChange_65_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.reason.set($event));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const s_r2 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 23, "common.reference"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r2.referenceNumber || "#" + s_r2.salesOrderId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 25, "common.customer"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r2.customer || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(14, 27, "customers.date"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(16, 29, s_r2.soldAt, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.hasDebt() ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!s_r2.withinWindow ? 18 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 32, "common.product"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 34, "returns.sold"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 36, "returns.returnable"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 38, "common.price"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 40, "returns.qtyToReturn"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 42, "returns.condition"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.rows());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 44, "returns.conditionHint"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.mode() === "exchange" ? 48 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(54, 46, "returns.returnValue"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 48, ctx_r3.returnValue()));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.mode() === "exchange" ? 58 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.mode() === "exchange" && ctx_r3.difference() > 0 ? 60 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.refundTotal() > 0 ? 61 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(64, 50, "returns.reason"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r3.reason());
  }
}
function ReturnDialogComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.error());
  }
}
var RESULT_FIELDS = "id reference isExchange returnValue lossAmount refundAmount debtCreditAmount settlementAmount exchangeReference";
var ReturnDialogComponent = class _ReturnDialogComponent {
  gql = inject(GraphqlService);
  open = false;
  salesOrderId = null;
  isAdmin = false;
  location = null;
  close = new EventEmitter();
  completed = new EventEmitter();
  mode = signal("return", ...ngDevMode ? [{ debugName: "mode" }] : []);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  sale = signal(null, ...ngDevMode ? [{ debugName: "sale" }] : []);
  rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : []);
  reason = signal("", ...ngDevMode ? [{ debugName: "reason" }] : []);
  refundMethod = signal("CASH", ...ngDevMode ? [{ debugName: "refundMethod" }] : []);
  debtCredit = signal(null, ...ngDevMode ? [{ debugName: "debtCredit" }] : []);
  overrideWindow = signal(false, ...ngDevMode ? [{ debugName: "overrideWindow" }] : []);
  products = signal([], ...ngDevMode ? [{ debugName: "products" }] : []);
  productQuery = signal("", ...ngDevMode ? [{ debugName: "productQuery" }] : []);
  newLines = signal([], ...ngDevMode ? [{ debugName: "newLines" }] : []);
  paymentMethod = signal("CASH", ...ngDevMode ? [{ debugName: "paymentMethod" }] : []);
  amountReceived = signal(null, ...ngDevMode ? [{ debugName: "amountReceived" }] : []);
  selectedRows = computed(() => this.rows().filter((r) => r.selected && r.qty > 0), ...ngDevMode ? [{ debugName: "selectedRows" }] : []);
  returnValue = computed(() => this.selectedRows().reduce((s, r) => s + r.qty * r.line.effectiveUnitPrice, 0), ...ngDevMode ? [{ debugName: "returnValue" }] : []);
  newTotal = computed(() => this.newLines().reduce((s, l) => s + l.quantity * l.unitPrice, 0), ...ngDevMode ? [{ debugName: "newTotal" }] : []);
  /** + customer pays extra, − shop refunds the difference. */
  difference = computed(() => this.newTotal() - this.returnValue(), ...ngDevMode ? [{ debugName: "difference" }] : []);
  refundTotal = computed(() => this.mode() === "return" ? this.returnValue() : Math.max(0, -this.difference()), ...ngDevMode ? [{ debugName: "refundTotal" }] : []);
  cashRefund = computed(() => Math.max(0, this.refundTotal() - (this.debtCredit() ?? 0)), ...ngDevMode ? [{ debugName: "cashRefund" }] : []);
  hasDebt = computed(() => (this.sale()?.customerDebt ?? 0) > 0 && !!this.sale()?.customerId, ...ngDevMode ? [{ debugName: "hasDebt" }] : []);
  windowBlocked = computed(() => !!this.sale() && !this.sale().withinWindow && !(this.isAdmin && this.overrideWindow()), ...ngDevMode ? [{ debugName: "windowBlocked" }] : []);
  filteredProducts = computed(() => {
    const q = this.productQuery().trim().toLowerCase();
    const list = this.products().filter((p) => p.active);
    if (!q)
      return list.slice(0, 30);
    return list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)).slice(0, 30);
  }, ...ngDevMode ? [{ debugName: "filteredProducts" }] : []);
  canSubmit = computed(() => {
    if (this.saving() || this.loading() || this.windowBlocked() || !this.selectedRows().length)
      return false;
    if (this.mode() === "exchange" && !this.newLines().length)
      return false;
    const credit = this.debtCredit() ?? 0;
    if (credit < 0 || credit > this.refundTotal() + 1e-3)
      return false;
    if (credit > (this.sale()?.customerDebt ?? 0) + 1e-3)
      return false;
    return true;
  }, ...ngDevMode ? [{ debugName: "canSubmit" }] : []);
  ngOnChanges(changes) {
    if ((changes["open"] || changes["salesOrderId"]) && this.open && this.salesOrderId != null)
      this.load();
    if (changes["open"] && !this.open)
      this.reset();
  }
  setMode(mode) {
    this.mode.set(mode);
    this.error.set(null);
    if (mode === "exchange" && !this.products().length)
      this.loadProducts();
  }
  toggleRow(i) {
    this.rows.update((rows) => rows.map((r, idx) => idx === i ? __spreadProps(__spreadValues({}, r), { selected: !r.selected, qty: !r.selected && r.qty === 0 ? r.line.returnableQuantity : r.qty }) : r));
  }
  setQty(i, value) {
    const n = Math.floor(Number(value) || 0);
    this.rows.update((rows) => rows.map((r, idx) => idx === i ? __spreadProps(__spreadValues({}, r), { qty: Math.max(0, Math.min(r.line.returnableQuantity, n)) }) : r));
  }
  setCondition(i, value) {
    this.rows.update((rows) => rows.map((r, idx) => idx === i ? __spreadProps(__spreadValues({}, r), { condition: value }) : r));
  }
  addProduct(p) {
    this.newLines.update((lines) => {
      const existing = lines.find((l) => l.productId === p.id);
      if (existing)
        return lines.map((l) => l.productId === p.id ? __spreadProps(__spreadValues({}, l), { quantity: l.quantity + 1 }) : l);
      return [...lines, { productId: p.id, sku: p.sku, name: p.name, quantity: 1, unitPrice: Number(p.sellingPrice ?? 0) }];
    });
    this.productQuery.set("");
  }
  setNewQty(i, value) {
    const n = Math.max(1, Math.floor(Number(value) || 1));
    this.newLines.update((lines) => lines.map((l, idx) => idx === i ? __spreadProps(__spreadValues({}, l), { quantity: n }) : l));
  }
  setNewPrice(i, value) {
    const n = Math.max(0, Number(value) || 0);
    this.newLines.update((lines) => lines.map((l, idx) => idx === i ? __spreadProps(__spreadValues({}, l), { unitPrice: n }) : l));
  }
  removeNewLine(i) {
    this.newLines.update((lines) => lines.filter((_, idx) => idx !== i));
  }
  useFullDebtCredit() {
    this.debtCredit.set(Math.min(this.refundTotal(), this.sale()?.customerDebt ?? 0));
  }
  submit() {
    if (!this.canSubmit() || !this.sale())
      return;
    this.saving.set(true);
    this.error.set(null);
    const lines = this.selectedRows().map((r) => ({ salesOrderLineId: r.line.lineId, quantity: r.qty, condition: r.condition }));
    const common = {
      salesOrderId: this.sale().salesOrderId,
      reason: this.reason().trim() || null,
      refundMethod: this.refundMethod(),
      debtCreditAmount: this.debtCredit() || null,
      overrideWindow: this.isAdmin && this.overrideWindow()
    };
    const req = this.mode() === "return" ? this.gql.request(`mutation CreateSalesReturn($input: CreateSalesReturnInput!) { createSalesReturn(input: $input) { ${RESULT_FIELDS} } }`, { input: __spreadProps(__spreadValues({}, common), { lines }) }) : this.gql.request(`mutation CreateExchange($input: CreateExchangeInput!) { createExchange(input: $input) { ${RESULT_FIELDS} } }`, { input: __spreadProps(__spreadValues({}, common), {
      returnLines: lines,
      newLines: this.newLines().map((l) => ({ productId: l.productId, quantity: l.quantity, unitPrice: l.unitPrice, location: this.location })),
      paymentMethod: this.paymentMethod(),
      amountReceived: this.difference() > 0 ? this.amountReceived() ?? this.difference() : 0
    }) });
    req.subscribe({
      next: (res) => {
        this.saving.set(false);
        const result = res.createSalesReturn ?? res.createExchange;
        if (result)
          this.completed.emit(result);
        this.close.emit();
      },
      error: (e) => {
        this.saving.set(false);
        this.error.set(e instanceof Error ? e.message : "Failed to record return");
      }
    });
  }
  load() {
    this.loading.set(true);
    this.error.set(null);
    this.gql.request(`query ReturnableLines($id: ID!) { returnableLines(salesOrderId: $id) {
        salesOrderId referenceNumber customer customerId soldAt withinWindow windowDays customerDebt
        lines { lineId productId sku productName soldQuantity returnedQuantity returnableQuantity unitPrice effectiveUnitPrice location }
      } }`, { id: String(this.salesOrderId) }).subscribe({
      next: (res) => {
        this.sale.set(res.returnableLines);
        this.rows.set(res.returnableLines.lines.map((line) => ({ line, selected: false, qty: 0, condition: "RESALABLE" })));
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e instanceof Error ? e.message : "Failed to load sale");
        this.loading.set(false);
      }
    });
  }
  loadProducts() {
    this.gql.request("query ReturnProducts { products { id sku name sellingPrice active } }").subscribe({
      next: (res) => this.products.set(res.products ?? []),
      error: () => this.products.set([])
    });
  }
  reset() {
    this.mode.set("return");
    this.sale.set(null);
    this.rows.set([]);
    this.reason.set("");
    this.refundMethod.set("CASH");
    this.debtCredit.set(null);
    this.overrideWindow.set(false);
    this.newLines.set([]);
    this.productQuery.set("");
    this.paymentMethod.set("CASH");
    this.amountReceived.set(null);
    this.error.set(null);
  }
  static \u0275fac = function ReturnDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReturnDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReturnDialogComponent, selectors: [["cis-return-dialog"]], inputs: { open: "open", salesOrderId: "salesOrderId", isAdmin: "isAdmin", location: "location" }, outputs: { close: "close", completed: "completed" }, features: [\u0275\u0275NgOnChangesFeature], decls: 20, vars: 25, consts: [["maxWidthClass", "max-w-4xl", 3, "close", "open", "title"], [1, "flex", "gap-1", "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "p-1", "w-fit"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", "text-xs", "font-semibold", 3, "click", "ngClass"], [1, "mt-4", "text-sm", "text-slate-500", "dark:text-slate-400"], [1, "mt-3", "text-sm", "text-[#B81104]", "dark:text-red-400"], [1, "mt-4", "flex", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "bg-slate-100", "dark:bg-slate-700", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-800", "dark:text-slate-200", 3, "click", "disabled"], ["type", "button", 1, "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600", "disabled:cursor-not-allowed", "disabled:opacity-60", 3, "click", "disabled"], [1, "mt-3", "grid", "grid-cols-2", "gap-x-6", "gap-y-1", "text-xs", "text-slate-600", "dark:text-slate-400", "sm:grid-cols-4"], [1, "font-semibold"], [1, "mt-3", "rounded-xl", "border", "border-amber-200", "bg-amber-50", "px-3", "py-2", "text-xs", "text-amber-800", "dark:border-amber-700", "dark:bg-amber-900/30", "dark:text-amber-200"], [1, "mt-3", "overflow-auto", "rounded-xl", "ring-1", "ring-slate-100", "dark:ring-slate-700"], [1, "w-full", "border-collapse", "text-xs"], [1, "bg-slate-50", "dark:bg-slate-700"], [1, "w-8", "px-3", "py-2"], [1, "px-3", "py-2", "text-left", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "font-semibold", "text-slate-600", "dark:text-slate-300"], [1, "border-t", "border-slate-100", "dark:border-slate-700", 3, "opacity-50"], [1, "mt-1", "text-[11px]", "text-slate-500", "dark:text-slate-400"], [1, "mt-4", "grid", "gap-3", "rounded-xl", "border", "border-slate-200", "bg-slate-50", "p-3", "text-sm", "dark:border-slate-600", "dark:bg-slate-700/50", "sm:grid-cols-2"], [1, "grid", "gap-1"], [1, "flex", "justify-between"], [1, "text-slate-600", "dark:text-slate-400"], [1, "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "grid", "gap-2"], [1, "grid", "gap-1", "text-xs", "text-slate-700", "dark:text-slate-300"], ["type", "text", "maxlength", "1000", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], [1, "text-red-600", "dark:text-red-400"], [1, "ml-3", "inline-flex", "items-center", "gap-1.5", "font-semibold"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "border-t", "border-slate-100", "dark:border-slate-700"], [1, "px-3", "py-2", "text-center"], ["type", "checkbox", 3, "change", "checked", "disabled"], [1, "px-3", "py-2"], [1, "text-[11px]", "text-slate-500", "dark:text-slate-400"], [1, "px-3", "py-2", "text-right", "text-slate-900", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right", "font-semibold", "text-slate-900", "dark:text-slate-300"], [1, "px-3", "py-2", "text-right"], ["type", "number", "min", "0", 1, "w-20", "rounded-lg", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-2", "py-1", "text-right", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "max", "ngModel", "disabled"], [1, "rounded-lg", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-2", "py-1", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel", "disabled"], ["value", "RESALABLE"], ["value", "DAMAGED"], ["value", "EXPIRED"], [1, "mt-4", "text-sm", "font-semibold", "text-slate-900", "dark:text-slate-100"], [1, "relative", "mt-2"], ["type", "text", 1, "w-full", "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel", "placeholder"], [1, "absolute", "z-10", "mt-1", "max-h-56", "w-full", "overflow-auto", "rounded-xl", "bg-white", "dark:bg-slate-800", "shadow-lg", "ring-1", "ring-slate-200", "dark:ring-slate-700"], [1, "mt-2", "overflow-auto", "rounded-xl", "ring-1", "ring-slate-100", "dark:ring-slate-700"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "px-3", "py-2", "text-left", "text-xs", "hover:bg-slate-50", "dark:hover:bg-slate-700"], [1, "px-3", "py-2", "text-xs", "text-slate-500"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "px-3", "py-2", "text-left", "text-xs", "hover:bg-slate-50", "dark:hover:bg-slate-700", 3, "click"], [1, "text-slate-500"], [1, "font-semibold", "text-slate-700", "dark:text-slate-300"], [1, "w-8"], [1, "text-[11px]", "text-slate-500"], ["type", "number", "min", "1", 1, "w-16", "rounded-lg", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-2", "py-1", "text-right", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", 1, "w-24", "rounded-lg", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-2", "py-1", "text-right", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Remove", 1, "text-slate-400", "hover:text-red-600", 3, "click"], [1, "mt-1", "flex", "justify-between", "rounded-lg", "px-2", "py-1.5", "font-bold", 3, "ngClass"], [1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], ["value", "CASH"], ["value", "M-PESA"], ["value", "AIRTEL_MONEY"], ["value", "TIGO_PESA"], ["value", "CARD"], ["value", "BANK"], ["value", "OTHER"], ["type", "number", "min", "0", 1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-600", "bg-white", "dark:bg-slate-700", "px-3", "py-2", "text-sm", "text-slate-900", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], [1, "text-xs", "font-semibold", "text-amber-600", "dark:text-amber-400"], [1, "rounded-lg", "border", "border-amber-200", "bg-amber-50", "p-2", "text-xs", "dark:border-amber-700", "dark:bg-amber-900/20"], [1, "font-semibold", "text-amber-800", "dark:text-amber-200"], [1, "mt-1", "flex", "items-center", "gap-2"], ["type", "number", "min", "0", "placeholder", "0", 1, "w-32", "rounded-lg", "border", "border-amber-300", "bg-white", "px-2", "py-1", "text-slate-900", "dark:border-amber-600", "dark:bg-slate-800", "dark:text-slate-100", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "text-xs", "font-semibold", "text-amber-800", "underline", "dark:text-amber-200", 3, "click"]], template: function ReturnDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "cis-modal", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275listener("close", function ReturnDialogComponent_Template_cis_modal_close_0_listener() {
        return !ctx.saving() && ctx.close.emit();
      });
      \u0275\u0275elementStart(2, "div", 1)(3, "button", 2);
      \u0275\u0275listener("click", function ReturnDialogComponent_Template_button_click_3_listener() {
        return ctx.setMode("return");
      });
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "button", 2);
      \u0275\u0275listener("click", function ReturnDialogComponent_Template_button_click_6_listener() {
        return ctx.setMode("exchange");
      });
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, ReturnDialogComponent_Conditional_9_Template, 3, 3, "div", 3);
      \u0275\u0275conditionalCreate(10, ReturnDialogComponent_Conditional_10_Template, 66, 52);
      \u0275\u0275conditionalCreate(11, ReturnDialogComponent_Conditional_11_Template, 2, 1, "div", 4);
      \u0275\u0275elementStart(12, "div", 5)(13, "button", 6);
      \u0275\u0275listener("click", function ReturnDialogComponent_Template_button_click_13_listener() {
        return ctx.close.emit();
      });
      \u0275\u0275text(14);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "button", 7);
      \u0275\u0275listener("click", function ReturnDialogComponent_Template_button_click_16_listener() {
        return ctx.submit();
      });
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_7_0;
      \u0275\u0275property("open", ctx.open)("title", \u0275\u0275pipeBind1(1, 13, ctx.mode() === "return" ? "returns.title" : "returns.exchangeTitle"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngClass", ctx.mode() === "return" ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow" : "text-slate-500 dark:text-slate-400");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 15, "returns.tabReturn"));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", ctx.mode() === "exchange" ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow" : "text-slate-500 dark:text-slate-400");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 17, "returns.tabExchange"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_7_0 = ctx.sale()) ? 10 : -1, tmp_7_0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 11 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 19, "common.cancel"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.canSubmit());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.saving() ? \u0275\u0275pipeBind1(18, 21, "common.saving") : \u0275\u0275pipeBind1(19, 23, ctx.mode() === "return" ? "returns.submitReturn" : "returns.submitExchange"), " ");
    }
  }, dependencies: [CommonModule, NgClass, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, MaxValidator, NgModel, ModalComponent, DatePipe, MoneyPipe, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReturnDialogComponent, [{
    type: Component,
    args: [{ selector: "cis-return-dialog", standalone: true, imports: [CommonModule, FormsModule, ModalComponent, MoneyPipe, TranslatePipe], template: `<cis-modal [open]="open" [title]="(mode() === 'return' ? 'returns.title' : 'returns.exchangeTitle') | translate" maxWidthClass="max-w-4xl" (close)="!saving() && close.emit()">
  <!-- Mode tabs -->
  <div class="flex gap-1 rounded-xl bg-slate-100 dark:bg-slate-700 p-1 w-fit">
    <button type="button" class="rounded-lg px-4 py-1.5 text-xs font-semibold"
      [ngClass]="mode() === 'return' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow' : 'text-slate-500 dark:text-slate-400'"
    (click)="setMode('return')">{{ 'returns.tabReturn' | translate }}</button>
    <button type="button" class="rounded-lg px-4 py-1.5 text-xs font-semibold"
      [ngClass]="mode() === 'exchange' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-slate-100 shadow' : 'text-slate-500 dark:text-slate-400'"
    (click)="setMode('exchange')">{{ 'returns.tabExchange' | translate }}</button>
  </div>

  @if (loading()) {
    <div class="mt-4 text-sm text-slate-500 dark:text-slate-400">{{ 'common.loading' | translate }}</div>
  }

  @if (sale(); as s) {
    <!-- Sale header -->
    <div class="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-600 dark:text-slate-400 sm:grid-cols-4">
      <div><span class="font-semibold">{{ 'common.reference' | translate }}:</span> {{ s.referenceNumber || '#' + s.salesOrderId }}</div>
      <div><span class="font-semibold">{{ 'common.customer' | translate }}:</span> {{ s.customer || '-' }}</div>
      <div><span class="font-semibold">{{ 'customers.date' | translate }}:</span> {{ s.soldAt | date:'medium' }}</div>
      @if (hasDebt()) {
        <div><span class="font-semibold">{{ 'customers.debt' | translate }}:</span> <span class="text-red-600 dark:text-red-400">{{ s.customerDebt | money }}</span></div>
      }
    </div>
    <!-- Window warning -->
    @if (!s.withinWindow) {
      <div class="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-200">
        {{ 'returns.windowPassed' | translate }} ({{ s.windowDays }} {{ 'returns.days' | translate }})
        @if (isAdmin) {
          <label class="ml-3 inline-flex items-center gap-1.5 font-semibold">
            <input type="checkbox" [ngModel]="overrideWindow()" (ngModelChange)="overrideWindow.set($event)" /> {{ 'returns.overrideWindow' | translate }}
          </label>
        }
      </div>
    }
    <!-- Return lines -->
    <div class="mt-3 overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">
      <table class="w-full border-collapse text-xs">
        <thead class="bg-slate-50 dark:bg-slate-700">
          <tr>
            <th class="w-8 px-3 py-2"></th>
            <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'common.product' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'returns.sold' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'returns.returnable' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'common.price' | translate }}</th>
            <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'returns.qtyToReturn' | translate }}</th>
            <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'returns.condition' | translate }}</th>
          </tr>
        </thead>
        <tbody>
          @for (r of rows(); track r; let i = $index) {
            <tr class="border-t border-slate-100 dark:border-slate-700" [class.opacity-50]="r.line.returnableQuantity <= 0">
              <td class="px-3 py-2 text-center"><input type="checkbox" [checked]="r.selected" (change)="toggleRow(i)" [disabled]="r.line.returnableQuantity <= 0" /></td>
              <td class="px-3 py-2">
                <div class="font-semibold text-slate-900 dark:text-slate-100">{{ r.line.productName }}</div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ r.line.sku }}@if (r.line.returnedQuantity > 0) {
                  <span> \xB7 {{ 'returns.alreadyReturned' | translate }}: {{ r.line.returnedQuantity }}</span>
                }</div>
              </td>
              <td class="px-3 py-2 text-right text-slate-900 dark:text-slate-300">{{ r.line.soldQuantity }}</td>
              <td class="px-3 py-2 text-right font-semibold text-slate-900 dark:text-slate-300">{{ r.line.returnableQuantity }}</td>
              <td class="px-3 py-2 text-right text-slate-900 dark:text-slate-300">{{ r.line.effectiveUnitPrice | money }}</td>
              <td class="px-3 py-2 text-right">
                <input type="number" min="0" [max]="r.line.returnableQuantity" class="w-20 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1 text-right text-slate-900 dark:text-slate-100"
                  [ngModel]="r.qty" (ngModelChange)="setQty(i, $event)" [disabled]="!r.selected" />
              </td>
              <td class="px-3 py-2">
                <select class="rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1 text-slate-900 dark:text-slate-100" [ngModel]="r.condition" (ngModelChange)="setCondition(i, $event)" [disabled]="!r.selected">
                  <option value="RESALABLE">{{ 'returns.cond.RESALABLE' | translate }}</option>
                  <option value="DAMAGED">{{ 'returns.cond.DAMAGED' | translate }}</option>
                  <option value="EXPIRED">{{ 'returns.cond.EXPIRED' | translate }}</option>
                </select>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
    <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{{ 'returns.conditionHint' | translate }}</p>
    <!-- Exchange: new products -->
    @if (mode() === 'exchange') {
      <div class="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">{{ 'returns.newProducts' | translate }}</div>
      <div class="relative mt-2">
        <input type="text" class="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
          [ngModel]="productQuery()" (ngModelChange)="productQuery.set($event)" placeholder="{{ 'returns.searchProduct' | translate }}" />
        @if (productQuery().trim()) {
          <div class="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-xl bg-white dark:bg-slate-800 shadow-lg ring-1 ring-slate-200 dark:ring-slate-700">
            @for (p of filteredProducts(); track p) {
              <button type="button" class="flex w-full items-center justify-between px-3 py-2 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-700" (click)="addProduct(p)">
                <span><span class="font-semibold text-slate-900 dark:text-slate-100">{{ p.name }}</span> <span class="text-slate-500">\xB7 {{ p.sku }}</span></span>
                <span class="font-semibold text-slate-700 dark:text-slate-300">{{ p.sellingPrice | money }}</span>
              </button>
            }
            @if (!filteredProducts().length) {
              <div class="px-3 py-2 text-xs text-slate-500">{{ 'common.noData' | translate }}</div>
            }
          </div>
        }
      </div>
      @if (newLines().length) {
        <div class="mt-2 overflow-auto rounded-xl ring-1 ring-slate-100 dark:ring-slate-700">
          <table class="w-full border-collapse text-xs">
            <thead class="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{{ 'common.product' | translate }}</th>
                <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'common.quantity' | translate }}</th>
                <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'common.price' | translate }}</th>
                <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">{{ 'common.total' | translate }}</th>
                <th class="w-8"></th>
              </tr>
            </thead>
            <tbody>
              @for (l of newLines(); track l; let i = $index) {
                <tr class="border-t border-slate-100 dark:border-slate-700">
                  <td class="px-3 py-2"><div class="font-semibold text-slate-900 dark:text-slate-100">{{ l.name }}</div><div class="text-[11px] text-slate-500">{{ l.sku }}</div></td>
                  <td class="px-3 py-2 text-right"><input type="number" min="1" class="w-16 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1 text-right text-slate-900 dark:text-slate-100" [ngModel]="l.quantity" (ngModelChange)="setNewQty(i, $event)" /></td>
                  <td class="px-3 py-2 text-right"><input type="number" min="0" class="w-24 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1 text-right text-slate-900 dark:text-slate-100" [ngModel]="l.unitPrice" (ngModelChange)="setNewPrice(i, $event)" /></td>
                  <td class="px-3 py-2 text-right font-semibold text-slate-900 dark:text-slate-300">{{ l.quantity * l.unitPrice | money }}</td>
                  <td class="px-3 py-2 text-right"><button type="button" class="text-slate-400 hover:text-red-600" (click)="removeNewLine(i)" aria-label="Remove">\xD7</button></td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    }
    <!-- Summary -->
    <div class="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-600 dark:bg-slate-700/50 sm:grid-cols-2">
      <div class="grid gap-1">
        <div class="flex justify-between"><span class="text-slate-600 dark:text-slate-400">{{ 'returns.returnValue' | translate }}</span><span class="font-semibold text-slate-900 dark:text-slate-100">{{ returnValue() | money }}</span></div>
        @if (mode() === 'exchange') {
          <div class="flex justify-between"><span class="text-slate-600 dark:text-slate-400">{{ 'returns.newTotal' | translate }}</span><span class="font-semibold text-slate-900 dark:text-slate-100">{{ newTotal() | money }}</span></div>
          <div class="mt-1 flex justify-between rounded-lg px-2 py-1.5 font-bold"
            [ngClass]="difference() > 0 ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300' : difference() < 0 ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'">
            <span>{{ (difference() > 0 ? 'returns.customerPays' : difference() < 0 ? 'returns.shopRefunds' : 'returns.evenExchange') | translate }}</span>
            <span>{{ (difference() < 0 ? -difference() : difference()) | money }}</span>
          </div>
        }
      </div>
      <div class="grid gap-2">
        <!-- Exchange: customer pays extra -->
        @if (mode() === 'exchange' && difference() > 0) {
          <label class="grid gap-1 text-xs text-slate-700 dark:text-slate-300">{{ 'customers.paymentMethod' | translate }}
            <select class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" [ngModel]="paymentMethod()" (ngModelChange)="paymentMethod.set($event)">
              <option value="CASH">Cash</option><option value="M-PESA">M-Pesa</option><option value="AIRTEL_MONEY">Airtel Money</option><option value="TIGO_PESA">Tigo-Pesa</option><option value="CARD">Card</option><option value="BANK">Bank</option><option value="OTHER">Other</option>
            </select>
          </label>
          <label class="grid gap-1 text-xs text-slate-700 dark:text-slate-300">{{ 'customers.receivedAmount' | translate }}
            <input type="number" min="0" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" [ngModel]="amountReceived() ?? difference()" (ngModelChange)="amountReceived.set($event === '' ? null : +$event)" />
          </label>
          @if ((amountReceived() ?? difference()) < difference()) {
            <div class="text-xs font-semibold text-amber-600 dark:text-amber-400">{{ (difference() - (amountReceived() ?? difference())) | money }} {{ 'returns.debtNote' | translate }}</div>
          }
        }
        <!-- Refund (return, or exchange where shop owes customer) -->
        @if (refundTotal() > 0) {
          @if (hasDebt()) {
            <div class="rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs dark:border-amber-700 dark:bg-amber-900/20">
              <div class="font-semibold text-amber-800 dark:text-amber-200">{{ 'returns.debtChoice' | translate }}</div>
              <div class="mt-1 flex items-center gap-2">
                <input type="number" min="0" class="w-32 rounded-lg border border-amber-300 bg-white px-2 py-1 text-slate-900 dark:border-amber-600 dark:bg-slate-800 dark:text-slate-100" [ngModel]="debtCredit()" (ngModelChange)="debtCredit.set($event === '' || $event === null ? null : +$event)" placeholder="0" />
                <button type="button" class="text-xs font-semibold text-amber-800 underline dark:text-amber-200" (click)="useFullDebtCredit()">{{ 'returns.applyToDebt' | translate }}</button>
              </div>
            </div>
          }
          @if (cashRefund() > 0) {
            <label class="grid gap-1 text-xs text-slate-700 dark:text-slate-300">{{ 'returns.refundMethod' | translate }} \u2014 <strong>{{ cashRefund() | money }}</strong>
            <select class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" [ngModel]="refundMethod()" (ngModelChange)="refundMethod.set($event)">
              <option value="CASH">Cash</option><option value="M-PESA">M-Pesa</option><option value="AIRTEL_MONEY">Airtel Money</option><option value="TIGO_PESA">Tigo-Pesa</option><option value="BANK">Bank</option><option value="OTHER">Other</option>
            </select>
          </label>
        }
      }
      <label class="grid gap-1 text-xs text-slate-700 dark:text-slate-300">{{ 'returns.reason' | translate }}
        <input type="text" maxlength="1000" class="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100" [ngModel]="reason()" (ngModelChange)="reason.set($event)" />
      </label>
    </div>
  </div>
}

@if (error()) {
  <div class="mt-3 text-sm text-[#B81104] dark:text-red-400">{{ error() }}</div>
}

<div class="mt-4 flex justify-end gap-2">
  <button type="button" class="rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200" (click)="close.emit()" [disabled]="saving()">{{ 'common.cancel' | translate }}</button>
  <button type="button" class="rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-600 disabled:cursor-not-allowed disabled:opacity-60" (click)="submit()" [disabled]="!canSubmit()">
    {{ saving() ? ('common.saving' | translate) : ((mode() === 'return' ? 'returns.submitReturn' : 'returns.submitExchange') | translate) }}
  </button>
</div>
</cis-modal>
` }]
  }], null, { open: [{
    type: Input,
    args: [{ required: true }]
  }], salesOrderId: [{
    type: Input
  }], isAdmin: [{
    type: Input
  }], location: [{
    type: Input
  }], close: [{
    type: Output
  }], completed: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReturnDialogComponent, { className: "ReturnDialogComponent", filePath: "app/shared/ui/return-dialog/return-dialog.component.ts", lineNumber: 66 });
})();

// src/app/shared/ui/receipt-dialog/receipt-dialog.component.ts
function ReceiptDialogComponent_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Ref / Kumbukumbu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(o_r2.referenceNumber);
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Customer / Mteja");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(o_r2.customer);
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Cashier / Muuzaji");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(o_r2.soldBy);
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Payment / Malipo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(o_r2.paymentMethod);
  }
}
function ReceiptDialogComponent_Conditional_2_For_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "money");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, l_r3.originalPrice));
  }
}
function ReceiptDialogComponent_Conditional_2_For_20_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u21A9 RUDISHWA \xD7", l_r3.returnedQuantity);
  }
}
function ReceiptDialogComponent_Conditional_2_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 30)(2, "span", 31);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 32);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 33);
    \u0275\u0275text(8);
    \u0275\u0275conditionalCreate(9, ReceiptDialogComponent_Conditional_2_For_20_Conditional_9_Template, 3, 3, "span", 34);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, ReceiptDialogComponent_Conditional_2_For_20_Conditional_12_Template, 2, 1, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r3.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, ctx_r3.lineTotal(l_r3)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", l_r3.quantity, " \xD7 ");
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r3.originalPrice && l_r3.originalPrice > l_r3.unitPrice ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 8, l_r3.unitPrice));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((l_r3.returnedQuantity ?? 0) > 0 ? 12 : -1);
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Discount / Punguzo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, ctx_r3.discount(o_r2)));
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Returns / Marejesho");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 6)(7, "span");
    \u0275\u0275text(8, "Net / Iliyobaki");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 2, ctx_r3.returned(o_r2)));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 4, ctx_r3.netAfter(o_r2)));
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2, "Change / Chenji");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r3.change(o_r2)));
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span");
    \u0275\u0275text(2, "DEBT / DENI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r3.debt(o_r2)));
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_58_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 +", s_r5.phone, " ");
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, ReceiptDialogComponent_Conditional_2_Conditional_58_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = ctx;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(s_r5.status === "FAILED" || s_r5.status === "SKIPPED" ? "text-[#B81104] dark:text-red-400" : "text-emerald-600 dark:text-emerald-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.api.statusText(s_r5));
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r5.phone ? 2 : -1);
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "Enter a valid number / Weka namba sahihi");
    \u0275\u0275elementEnd();
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "Inatumwa moja kwa moja kutoka namba ya biashara. / Sent directly from the business WhatsApp number.");
    \u0275\u0275elementEnd();
  }
}
function ReceiptDialogComponent_Conditional_2_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "Opens WhatsApp with the receipt ready \u2014 tap Send. / Inafungua WhatsApp na risiti tayari \u2014 bonyeza Tuma.");
    \u0275\u0275elementEnd();
  }
}
function ReceiptDialogComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
    \u0275\u0275text(2, "GYLA COSMETICS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 3);
    \u0275\u0275text(4, "Your Beauty, Our Duty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 4);
    \u0275\u0275text(6, "SALES RECEIPT / RISITI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "span");
    \u0275\u0275text(10, "Date / Tarehe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(14, ReceiptDialogComponent_Conditional_2_Conditional_14_Template, 5, 1, "div", 6);
    \u0275\u0275conditionalCreate(15, ReceiptDialogComponent_Conditional_2_Conditional_15_Template, 5, 1, "div", 6);
    \u0275\u0275conditionalCreate(16, ReceiptDialogComponent_Conditional_2_Conditional_16_Template, 5, 1, "div", 6);
    \u0275\u0275conditionalCreate(17, ReceiptDialogComponent_Conditional_2_Conditional_17_Template, 5, 1, "div", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "div", 7);
    \u0275\u0275repeaterCreate(19, ReceiptDialogComponent_Conditional_2_For_20_Template, 13, 10, "div", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275element(21, "div", 7);
    \u0275\u0275elementStart(22, "div", 9)(23, "div", 6)(24, "span");
    \u0275\u0275text(25, "Subtotal / Jumla ndogo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(29, ReceiptDialogComponent_Conditional_2_Conditional_29_Template, 6, 3, "div", 6);
    \u0275\u0275elementStart(30, "div", 10)(31, "span");
    \u0275\u0275text(32, "TOTAL / JUMLA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(36, ReceiptDialogComponent_Conditional_2_Conditional_36_Template, 12, 6);
    \u0275\u0275elementStart(37, "div", 6)(38, "span");
    \u0275\u0275text(39, "Paid / Amelipa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span");
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(43, ReceiptDialogComponent_Conditional_2_Conditional_43_Template, 6, 3, "div", 6);
    \u0275\u0275conditionalCreate(44, ReceiptDialogComponent_Conditional_2_Conditional_44_Template, 6, 3, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 12);
    \u0275\u0275text(46, "Asante kwa kununua!");
    \u0275\u0275element(47, "br");
    \u0275\u0275text(48, "Karibu tena \u2014 Thank you");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 13)(50, "label", 14);
    \u0275\u0275text(51, "Customer WhatsApp / Namba ya WhatsApp ya mteja");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 15)(53, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function ReceiptDialogComponent_Conditional_2_Template_input_ngModelChange_53_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.phone, $event) || (ctx_r3.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function ReceiptDialogComponent_Conditional_2_Template_input_keydown_enter_53_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.sendWhatsapp());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "button", 17);
    \u0275\u0275listener("click", function ReceiptDialogComponent_Conditional_2_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.sendWhatsapp());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(55, "svg", 18);
    \u0275\u0275element(56, "path", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(58, ReceiptDialogComponent_Conditional_2_Conditional_58_Template, 3, 4, "span", 20);
    \u0275\u0275conditionalCreate(59, ReceiptDialogComponent_Conditional_2_Conditional_59_Template, 2, 0, "span", 21)(60, ReceiptDialogComponent_Conditional_2_Conditional_60_Template, 2, 0, "span", 22)(61, ReceiptDialogComponent_Conditional_2_Conditional_61_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(62, "div", 23)(63, "button", 24);
    \u0275\u0275listener("click", function ReceiptDialogComponent_Conditional_2_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.close.emit());
    });
    \u0275\u0275text(64);
    \u0275\u0275pipe(65, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "button", 25);
    \u0275\u0275listener("click", function ReceiptDialogComponent_Conditional_2_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.doPrint());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(67, "svg", 26);
    \u0275\u0275element(68, "path", 27)(69, "path", 28)(70, "rect", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275text(71);
    \u0275\u0275pipe(72, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const o_r2 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 19, o_r2.soldAt, "dd MMM yyyy, HH:mm"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r2.referenceNumber ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r2.customer ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r2.soldBy ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r2.paymentMethod ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(o_r2.lines);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 22, ctx_r3.gross(o_r2)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.discount(o_r2) > 0 ? 29 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 24, ctx_r3.net(o_r2)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.returned(o_r2) > 0 ? 36 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 26, ctx_r3.received(o_r2)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.change(o_r2) > 0 ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.debt(o_r2) > 0 ? 44 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.phone);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.validPhone() || ctx_r3.sending());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.sending() ? "Inatuma\u2026" : ctx_r3.useApi() && ctx_r3.status() ? "Tuma tena" : "WhatsApp", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_18_0 = ctx_r3.status()) ? 58 : -1, tmp_18_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.phone.trim() && !ctx_r3.validPhone() ? 59 : ctx_r3.useApi() ? 60 : 61);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(65, 28, "common.cancel"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(72, 30, "sales.printReceipt"), " ");
  }
}
var ReceiptDialogComponent = class _ReceiptDialogComponent {
  printer = inject(ReceiptPrintService);
  api = inject(WhatsappApiService);
  open = false;
  set order(value) {
    this._order = value;
    this.phone = value?.customerPhone?.trim() ?? "";
    this.status.set(null);
    this.api.load();
    if (value?.id != null)
      this.loadStatus(value.id, true);
  }
  get order() {
    return this._order;
  }
  close = new EventEmitter();
  _order = null;
  phone = "";
  status = signal(null, ...ngDevMode ? [{ debugName: "status" }] : []);
  sending = signal(false, ...ngDevMode ? [{ debugName: "sending" }] : []);
  /** Server-side sending needs the API enabled and a saved sale; otherwise fall back to wa.me. */
  useApi() {
    return this.api.enabled() && this.order?.id != null;
  }
  validPhone() {
    return this.printer.whatsappNumber(this.phone) != null;
  }
  sendWhatsapp() {
    const order = this.order;
    if (!order || !this.validPhone() || this.sending())
      return;
    if (!this.useApi()) {
      this.printer.sendWhatsapp(order, this.phone);
      return;
    }
    this.sending.set(true);
    this.api.sendReceipt(order.id, this.phone).subscribe({
      next: (r) => {
        this.sending.set(false);
        if (this.order === order)
          this.status.set(r.sendWhatsappReceipt);
      },
      error: (e) => {
        this.sending.set(false);
        if (this.order !== order)
          return;
        this.status.set({ id: "", kind: "RECEIPT", status: "FAILED", error: e instanceof Error ? e.message : "Could not send", createdAt: "" });
      }
    });
  }
  /** The sale-time auto send runs in the background, so check again shortly after opening. */
  loadStatus(id, retry) {
    const order = this._order;
    this.api.receiptStatus(id).subscribe({
      next: (r) => {
        if (this._order !== order)
          return;
        this.status.set(r.saleWhatsappReceipt);
        if (!r.saleWhatsappReceipt && retry && this.api.enabled())
          setTimeout(() => this.loadStatus(id, false), 4e3);
      },
      error: () => {
      }
    });
  }
  lineTotal(l) {
    return Number(l.quantity ?? 0) * Number(l.unitPrice ?? 0);
  }
  gross(o) {
    return (o.lines ?? []).reduce((s, l) => s + this.lineTotal(l), 0);
  }
  discount(o) {
    return Number(o.discount ?? 0);
  }
  net(o) {
    return Math.max(0, this.gross(o) - this.discount(o));
  }
  returned(o) {
    return Number(o.returnedValue ?? 0);
  }
  netAfter(o) {
    return Math.max(0, this.net(o) - this.returned(o));
  }
  received(o) {
    return o.amountReceived == null ? this.netAfter(o) : Number(o.amountReceived);
  }
  change(o) {
    return Math.max(0, this.received(o) - this.netAfter(o));
  }
  debt(o) {
    return Math.max(0, this.netAfter(o) - this.received(o));
  }
  doPrint() {
    if (this.order)
      this.printer.print(this.order);
  }
  static \u0275fac = function ReceiptDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReceiptDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReceiptDialogComponent, selectors: [["cis-receipt-dialog"]], inputs: { open: "open", order: "order" }, outputs: { close: "close" }, decls: 3, vars: 5, consts: [["maxWidthClass", "max-w-sm", 3, "close", "open", "title"], [1, "mx-auto", "w-full", "max-w-[300px]", "rounded-lg", "bg-white", "p-4", "font-mono", "text-[12px]", "leading-5", "text-black", "shadow", "ring-1", "ring-slate-200"], [1, "text-center", "text-[15px]", "font-bold", "tracking-wide"], [1, "text-center", "text-[10px]", "italic"], [1, "my-2", "border-y", "border-dashed", "border-black", "py-1", "text-center", "font-bold"], [1, "text-[11px]"], [1, "flex", "justify-between"], [1, "my-2", "border-t", "border-dashed", "border-black"], [1, "border-b", "border-dotted", "border-slate-300", "py-1.5"], [1, "space-y-0.5", "text-[11px]"], [1, "my-1", "flex", "justify-between", "border-y", "border-dashed", "border-black", "py-1", "text-[14px]", "font-bold"], [1, "flex", "justify-between", "font-bold"], [1, "mt-3", "text-center", "text-[10px]"], [1, "mt-4", "grid", "gap-1.5", "text-xs", "text-slate-700", "dark:text-slate-300"], ["for", "receipt-wa-phone"], [1, "flex", "gap-2"], ["id", "receipt-wa-phone", "type", "tel", "inputmode", "tel", "autocomplete", "off", "placeholder", "0712 345 678", 1, "min-w-0", "flex-1", "rounded-xl", "border", "border-slate-200", "bg-white", "px-3", "py-2", "text-sm", "text-slate-900", "outline-none", "focus:border-[#5d4bbf]", "dark:border-slate-600", "dark:bg-slate-700", "dark:text-slate-100", 3, "ngModelChange", "keydown.enter", "ngModel"], ["type", "button", 1, "inline-flex", "shrink-0", "items-center", "gap-1.5", "rounded-xl", "bg-[#25D366]", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-[#1ebe5b]", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true", 1, "h-4", "w-4"], ["d", "M12.04 2a9.9 9.9 0 00-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1012.04 2zm0 18.06a8.1 8.1 0 01-4.14-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.13 8.13 0 1113.31-6.07 8.06 8.06 0 01-6.5 9.79zm4.46-6.06c-.24-.12-1.44-.71-1.66-.79s-.39-.12-.55.12-.63.79-.77.95-.28.18-.53.06a6.66 6.66 0 01-1.96-1.21 7.36 7.36 0 01-1.36-1.69c-.14-.24 0-.37.11-.49s.24-.28.36-.42a1.6 1.6 0 00.24-.4.44.44 0 000-.42c-.06-.12-.55-1.32-.75-1.81s-.4-.41-.55-.42h-.47a.9.9 0 00-.65.3 2.73 2.73 0 00-.85 2.03 4.74 4.74 0 001 2.52 10.85 10.85 0 004.16 3.67c1.55.67 2.16.73 2.93.61a2.5 2.5 0 001.66-1.17 2.05 2.05 0 00.14-1.17c-.06-.1-.22-.16-.46-.28z"], [1, "text-[11px]", "font-semibold", 3, "class"], [1, "text-[11px]", "font-semibold", "text-[#B81104]", "dark:text-red-400"], [1, "text-[11px]", "text-slate-500", "dark:text-slate-400"], [1, "mt-4", "flex", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "border", "border-slate-200", "px-4", "py-2", "text-sm", "font-semibold", "text-slate-600", "hover:bg-slate-50", "dark:border-slate-600", "dark:text-slate-300", "dark:hover:bg-slate-700", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-pink-500", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-pink-600", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "h-4", "w-4"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M6 9V4a1 1 0 011-1h10a1 1 0 011 1v5"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"], ["x", "6", "y", "14", "width", "12", "height", "7", "rx", "1"], [1, "flex", "justify-between", "gap-2"], [1, "min-w-0", "flex-1"], [1, "whitespace-nowrap"], [1, "text-[10px]", "text-slate-600"], [2, "text-decoration", "line-through"], [1, "text-[10px]", "font-bold"], [1, "text-[11px]", "font-semibold"]], template: function ReceiptDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "cis-modal", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275listener("close", function ReceiptDialogComponent_Template_cis_modal_close_0_listener() {
        return ctx.close.emit();
      });
      \u0275\u0275conditionalCreate(2, ReceiptDialogComponent_Conditional_2_Template, 73, 32);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      \u0275\u0275property("open", ctx.open)("title", \u0275\u0275pipeBind1(1, 3, "receipt.title"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_2_0 = ctx.order) ? 2 : -1, tmp_2_0);
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, ModalComponent, DatePipe, TranslatePipe, MoneyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReceiptDialogComponent, [{
    type: Component,
    args: [{
      selector: "cis-receipt-dialog",
      standalone: true,
      imports: [FormsModule, DatePipe, ModalComponent, TranslatePipe, MoneyPipe],
      template: `
  <cis-modal [open]="open" [title]="'receipt.title' | translate" maxWidthClass="max-w-sm" (close)="close.emit()">
    @if (order; as o) {
      <!-- Paper-style receipt preview -->
      <div class="mx-auto w-full max-w-[300px] rounded-lg bg-white p-4 font-mono text-[12px] leading-5 text-black shadow ring-1 ring-slate-200">
        <div class="text-center text-[15px] font-bold tracking-wide">GYLA COSMETICS</div>
        <div class="text-center text-[10px] italic">Your Beauty, Our Duty</div>
        <div class="my-2 border-y border-dashed border-black py-1 text-center font-bold">SALES RECEIPT / RISITI</div>
        <div class="text-[11px]">
          <div class="flex justify-between"><span>Date / Tarehe</span><span>{{ o.soldAt | date: 'dd MMM yyyy, HH:mm' }}</span></div>
          @if (o.referenceNumber) {
            <div class="flex justify-between"><span>Ref / Kumbukumbu</span><span>{{ o.referenceNumber }}</span></div>
          }
          @if (o.customer) {
            <div class="flex justify-between"><span>Customer / Mteja</span><span>{{ o.customer }}</span></div>
          }
          @if (o.soldBy) {
            <div class="flex justify-between"><span>Cashier / Muuzaji</span><span>{{ o.soldBy }}</span></div>
          }
          @if (o.paymentMethod) {
            <div class="flex justify-between"><span>Payment / Malipo</span><span>{{ o.paymentMethod }}</span></div>
          }
        </div>
        <div class="my-2 border-t border-dashed border-black"></div>
        @for (l of o.lines; track l) {
          <div class="border-b border-dotted border-slate-300 py-1.5">
            <div class="flex justify-between gap-2">
              <span class="min-w-0 flex-1">{{ l.productName }}</span>
              <span class="whitespace-nowrap">{{ lineTotal(l) | money }}</span>
            </div>
            <div class="text-[10px] text-slate-600">{{ l.quantity }} \xD7 @if (l.originalPrice && l.originalPrice > l.unitPrice) {<span style="text-decoration: line-through;">{{ l.originalPrice | money }}</span> }{{ l.unitPrice | money }}</div>
            @if ((l.returnedQuantity ?? 0) > 0) {
              <div class="text-[10px] font-bold">\u21A9 RUDISHWA \xD7{{ l.returnedQuantity }}</div>
            }
          </div>
        }
        <div class="my-2 border-t border-dashed border-black"></div>
        <div class="space-y-0.5 text-[11px]">
          <div class="flex justify-between"><span>Subtotal / Jumla ndogo</span><span>{{ gross(o) | money }}</span></div>
          @if (discount(o) > 0) {
            <div class="flex justify-between"><span>Discount / Punguzo</span><span>-{{ discount(o) | money }}</span></div>
          }
          <div class="my-1 flex justify-between border-y border-dashed border-black py-1 text-[14px] font-bold"><span>TOTAL / JUMLA</span><span>{{ net(o) | money }}</span></div>
          @if (returned(o) > 0) {
            <div class="flex justify-between"><span>Returns / Marejesho</span><span>-{{ returned(o) | money }}</span></div>
            <div class="flex justify-between"><span>Net / Iliyobaki</span><span>{{ netAfter(o) | money }}</span></div>
          }
          <div class="flex justify-between"><span>Paid / Amelipa</span><span>{{ received(o) | money }}</span></div>
          @if (change(o) > 0) {
            <div class="flex justify-between"><span>Change / Chenji</span><span>{{ change(o) | money }}</span></div>
          }
          @if (debt(o) > 0) {
            <div class="flex justify-between font-bold"><span>DEBT / DENI</span><span>{{ debt(o) | money }}</span></div>
          }
        </div>
        <div class="mt-3 text-center text-[10px]">Asante kwa kununua!<br/>Karibu tena \u2014 Thank you</div>
      </div>
      <div class="mt-4 grid gap-1.5 text-xs text-slate-700 dark:text-slate-300">
        <label for="receipt-wa-phone">Customer WhatsApp / Namba ya WhatsApp ya mteja</label>
        <div class="flex gap-2">
          <input
            id="receipt-wa-phone"
            type="tel"
            inputmode="tel"
            autocomplete="off"
            placeholder="0712 345 678"
            class="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#5d4bbf] dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            [(ngModel)]="phone"
            (keydown.enter)="sendWhatsapp()"
            />
          <button
            type="button"
            class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="!validPhone() || sending()"
            (click)="sendWhatsapp()"
            >
            <svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 00-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1012.04 2zm0 18.06a8.1 8.1 0 01-4.14-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.13 8.13 0 1113.31-6.07 8.06 8.06 0 01-6.5 9.79zm4.46-6.06c-.24-.12-1.44-.71-1.66-.79s-.39-.12-.55.12-.63.79-.77.95-.28.18-.53.06a6.66 6.66 0 01-1.96-1.21 7.36 7.36 0 01-1.36-1.69c-.14-.24 0-.37.11-.49s.24-.28.36-.42a1.6 1.6 0 00.24-.4.44.44 0 000-.42c-.06-.12-.55-1.32-.75-1.81s-.4-.41-.55-.42h-.47a.9.9 0 00-.65.3 2.73 2.73 0 00-.85 2.03 4.74 4.74 0 001 2.52 10.85 10.85 0 004.16 3.67c1.55.67 2.16.73 2.93.61a2.5 2.5 0 001.66-1.17 2.05 2.05 0 00.14-1.17c-.06-.1-.22-.16-.46-.28z"/></svg>
            {{ sending() ? 'Inatuma\u2026' : (useApi() && status() ? 'Tuma tena' : 'WhatsApp') }}
          </button>
        </div>
        @if (status(); as s) {
          <span class="text-[11px] font-semibold" [class]="s.status === 'FAILED' || s.status === 'SKIPPED' ? 'text-[#B81104] dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'">
            {{ api.statusText(s) }}@if (s.phone) { \xB7 +{{ s.phone }} }
          </span>
        }
        @if (phone.trim() && !validPhone()) {
          <span class="text-[11px] font-semibold text-[#B81104] dark:text-red-400">Enter a valid number / Weka namba sahihi</span>
        } @else if (useApi()) {
          <span class="text-[11px] text-slate-500 dark:text-slate-400">Inatumwa moja kwa moja kutoka namba ya biashara. / Sent directly from the business WhatsApp number.</span>
        } @else {
          <span class="text-[11px] text-slate-500 dark:text-slate-400">Opens WhatsApp with the receipt ready \u2014 tap Send. / Inafungua WhatsApp na risiti tayari \u2014 bonyeza Tuma.</span>
        }
      </div>
      <div class="mt-4 flex justify-end gap-2">
        <button type="button" class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700" (click)="close.emit()">
          {{ 'common.cancel' | translate }}
        </button>
        <button type="button" class="inline-flex items-center gap-1.5 rounded-xl bg-pink-500 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-600" (click)="doPrint()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9V4a1 1 0 011-1h10a1 1 0 011 1v5" /><path stroke-linecap="round" stroke-linejoin="round" d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><rect x="6" y="14" width="12" height="7" rx="1" /></svg>
          {{ 'sales.printReceipt' | translate }}
        </button>
      </div>
    }
  </cis-modal>
  `
    }]
  }], null, { open: [{
    type: Input
  }], order: [{
    type: Input
  }], close: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReceiptDialogComponent, { className: "ReceiptDialogComponent", filePath: "app/shared/ui/receipt-dialog/receipt-dialog.component.ts", lineNumber: 126 });
})();

// node_modules/@angular/service-worker/fesm2022/service-worker.mjs
var ERR_SW_NOT_SUPPORTED = "Service workers are disabled or not supported by this browser";
var NgswCommChannel = class {
  serviceWorker;
  worker;
  registration;
  events;
  constructor(serviceWorker, injector) {
    this.serviceWorker = serviceWorker;
    if (!serviceWorker) {
      this.worker = this.events = this.registration = new Observable((subscriber) => subscriber.error(new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED)));
    } else {
      let currentWorker = null;
      const workerSubject = new Subject();
      this.worker = new Observable((subscriber) => {
        if (currentWorker !== null) {
          subscriber.next(currentWorker);
        }
        return workerSubject.subscribe((v) => subscriber.next(v));
      });
      const updateController = () => {
        const {
          controller
        } = serviceWorker;
        if (controller === null) {
          return;
        }
        currentWorker = controller;
        workerSubject.next(currentWorker);
      };
      serviceWorker.addEventListener("controllerchange", updateController);
      updateController();
      this.registration = this.worker.pipe(switchMap(() => serviceWorker.getRegistration().then((registration) => {
        if (!registration) {
          throw new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED);
        }
        return registration;
      })));
      const _events = new Subject();
      this.events = _events.asObservable();
      const messageListener = (event) => {
        const {
          data
        } = event;
        if (data?.type) {
          _events.next(data);
        }
      };
      serviceWorker.addEventListener("message", messageListener);
      const appRef = injector?.get(ApplicationRef, null, {
        optional: true
      });
      appRef?.onDestroy(() => {
        serviceWorker.removeEventListener("controllerchange", updateController);
        serviceWorker.removeEventListener("message", messageListener);
      });
    }
  }
  postMessage(action, payload) {
    return new Promise((resolve) => {
      this.worker.pipe(take(1)).subscribe((sw) => {
        sw.postMessage(__spreadValues({
          action
        }, payload));
        resolve();
      });
    });
  }
  postMessageWithOperation(type, payload, operationNonce) {
    const waitForOperationCompleted = this.waitForOperationCompleted(operationNonce);
    const postMessage = this.postMessage(type, payload);
    return Promise.all([postMessage, waitForOperationCompleted]).then(([, result]) => result);
  }
  generateNonce() {
    return Math.round(Math.random() * 1e7);
  }
  eventsOfType(type) {
    let filterFn;
    if (typeof type === "string") {
      filterFn = (event) => event.type === type;
    } else {
      filterFn = (event) => type.includes(event.type);
    }
    return this.events.pipe(filter(filterFn));
  }
  nextEventOfType(type) {
    return this.eventsOfType(type).pipe(take(1));
  }
  waitForOperationCompleted(nonce) {
    return new Promise((resolve, reject) => {
      this.eventsOfType("OPERATION_COMPLETED").pipe(filter((event) => event.nonce === nonce), take(1), map((event) => {
        if (event.result !== void 0) {
          return event.result;
        }
        throw new Error(event.error);
      })).subscribe({
        next: resolve,
        error: reject
      });
    });
  }
  get isEnabled() {
    return !!this.serviceWorker;
  }
};
var SwPush = class _SwPush {
  sw;
  /**
   * Emits the payloads of the received push notification messages.
   */
  messages;
  /**
   * Emits the payloads of the received push notification messages as well as the action the user
   * interacted with. If no action was used the `action` property contains an empty string `''`.
   *
   * Note that the `notification` property does **not** contain a
   * [Notification][Mozilla Notification] object but rather a
   * [NotificationOptions](https://notifications.spec.whatwg.org/#dictdef-notificationoptions)
   * object that also includes the `title` of the [Notification][Mozilla Notification] object.
   *
   * [Mozilla Notification]: https://developer.mozilla.org/en-US/docs/Web/API/Notification
   *
   * @see [Notification click handling](ecosystem/service-workers/push-notifications#notification-click-handling)
   *
   */
  notificationClicks;
  /**
   * Emits the payloads of notifications that were closed, along with the action (if any)
   * associated with the close event. If no action was used, the `action` property contains
   * an empty string `''`.
   *
   * Note that the `notification` property does **not** contain a
   * [Notification][Mozilla Notification] object but rather a
   * [NotificationOptions](https://notifications.spec.whatwg.org/#dictdef-notificationoptions)
   * object that also includes the `title` of the [Notification][Mozilla Notification] object.
   *
   * [Mozilla Notification]: https://developer.mozilla.org/en-US/docs/Web/API/Notification
   */
  notificationCloses;
  /**
   * Emits updates to the push subscription, including both the previous (`oldSubscription`)
   * and current (`newSubscription`) values. Either subscription may be `null`, depending on
   * the context:
   *
   * - `oldSubscription` is `null` if no previous subscription existed.
   * - `newSubscription` is `null` if the subscription was invalidated and not replaced.
   *
   * This stream allows clients to react to automatic changes in push subscriptions,
   * such as those triggered by browser expiration or key rotation.
   *
   * [Push API]: https://w3c.github.io/push-api
   */
  pushSubscriptionChanges;
  /**
   * Emits the currently active
   * [PushSubscription](https://developer.mozilla.org/en-US/docs/Web/API/PushSubscription)
   * associated to the Service Worker registration or `null` if there is no subscription.
   */
  subscription;
  /**
   * True if the Service Worker is enabled (supported by the browser and enabled via
   * `ServiceWorkerModule`).
   */
  get isEnabled() {
    return this.sw.isEnabled;
  }
  pushManager = null;
  subscriptionChanges = new Subject();
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.messages = NEVER;
      this.notificationClicks = NEVER;
      this.notificationCloses = NEVER;
      this.pushSubscriptionChanges = NEVER;
      this.subscription = NEVER;
      return;
    }
    this.messages = this.sw.eventsOfType("PUSH").pipe(map((message) => message.data));
    this.notificationClicks = this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(map((message) => message.data));
    this.notificationCloses = this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(map((message) => message.data));
    this.pushSubscriptionChanges = this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(map((message) => message.data));
    this.pushManager = this.sw.registration.pipe(map((registration) => registration.pushManager));
    const workerDrivenSubscriptions = this.pushManager.pipe(switchMap((pm) => pm.getSubscription()));
    this.subscription = new Observable((subscriber) => {
      const workerDrivenSubscription = workerDrivenSubscriptions.subscribe(subscriber);
      const subscriptionChanges = this.subscriptionChanges.subscribe(subscriber);
      return () => {
        workerDrivenSubscription.unsubscribe();
        subscriptionChanges.unsubscribe();
      };
    });
  }
  /**
   * Subscribes to Web Push Notifications,
   * after requesting and receiving user permission.
   *
   * @param options An object containing the `serverPublicKey` string.
   * @returns A Promise that resolves to the new subscription object.
   */
  requestSubscription(options) {
    if (!this.sw.isEnabled || this.pushManager === null) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const pushOptions = {
      userVisibleOnly: true
    };
    let key = this.decodeBase64(options.serverPublicKey.replace(/_/g, "/").replace(/-/g, "+"));
    let applicationServerKey = new Uint8Array(new ArrayBuffer(key.length));
    for (let i = 0; i < key.length; i++) {
      applicationServerKey[i] = key.charCodeAt(i);
    }
    pushOptions.applicationServerKey = applicationServerKey;
    return new Promise((resolve, reject) => {
      this.pushManager.pipe(switchMap((pm) => pm.subscribe(pushOptions)), take(1)).subscribe({
        next: (sub) => {
          this.subscriptionChanges.next(sub);
          resolve(sub);
        },
        error: reject
      });
    });
  }
  /**
   * Unsubscribes from Service Worker push notifications.
   *
   * @returns A Promise that is resolved when the operation succeeds, or is rejected if there is no
   *          active subscription or the unsubscribe operation fails.
   */
  unsubscribe() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const doUnsubscribe = (sub) => {
      if (sub === null) {
        throw new RuntimeError(5602, (typeof ngDevMode === "undefined" || ngDevMode) && "Not subscribed to push notifications.");
      }
      return sub.unsubscribe().then((success) => {
        if (!success) {
          throw new RuntimeError(5603, (typeof ngDevMode === "undefined" || ngDevMode) && "Unsubscribe failed!");
        }
        this.subscriptionChanges.next(null);
      });
    };
    return new Promise((resolve, reject) => {
      this.subscription.pipe(take(1), switchMap(doUnsubscribe)).subscribe({
        next: resolve,
        error: reject
      });
    });
  }
  decodeBase64(input) {
    return atob(input);
  }
  static \u0275fac = function SwPush_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SwPush)(\u0275\u0275inject(NgswCommChannel));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SwPush,
    factory: _SwPush.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwPush, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SwUpdate = class _SwUpdate {
  sw;
  /**
   * Emits a `VersionDetectedEvent` event whenever a new version is detected on the server.
   *
   * Emits a `VersionInstallationFailedEvent` event whenever checking for or downloading a new
   * version fails.
   *
   * Emits a `VersionReadyEvent` event whenever a new version has been downloaded and is ready for
   * activation.
   *
   * @see [Version updates](ecosystem/service-workers/communications#version-updates)
   *
   */
  versionUpdates;
  /**
   * Emits an `UnrecoverableStateEvent` event whenever the version of the app used by the service
   * worker to serve this client is in a broken state that cannot be recovered from without a full
   * page reload.
   */
  unrecoverable;
  /**
   * True if the Service Worker is enabled (supported by the browser and enabled via
   * `ServiceWorkerModule`).
   */
  get isEnabled() {
    return this.sw.isEnabled;
  }
  ongoingCheckForUpdate = null;
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.versionUpdates = NEVER;
      this.unrecoverable = NEVER;
      return;
    }
    this.versionUpdates = this.sw.eventsOfType(["VERSION_DETECTED", "VERSION_INSTALLATION_FAILED", "VERSION_READY", "NO_NEW_VERSION_DETECTED"]);
    this.unrecoverable = this.sw.eventsOfType("UNRECOVERABLE_STATE");
  }
  /**
   * Checks for an update and waits until the new version is downloaded from the server and ready
   * for activation.
   *
   * @returns a promise that
   * - resolves to `true` if a new version was found and is ready to be activated.
   * - resolves to `false` if no new version was found
   * - rejects if any error occurs
   */
  checkForUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    if (this.ongoingCheckForUpdate) {
      return this.ongoingCheckForUpdate;
    }
    const nonce = this.sw.generateNonce();
    this.ongoingCheckForUpdate = this.sw.postMessageWithOperation("CHECK_FOR_UPDATES", {
      nonce
    }, nonce).finally(() => {
      this.ongoingCheckForUpdate = null;
    });
    return this.ongoingCheckForUpdate;
  }
  /**
   * Updates the current client (i.e. browser tab) to the latest version that is ready for
   * activation.
   *
   * In most cases, you should not use this method and instead should update a client by reloading
   * the page.
   *
   * <div class="docs-alert docs-alert-important">
   *
   * Updating a client without reloading can easily result in a broken application due to a version
   * mismatch between the application shell and other page resources,
   * such as lazy-loaded chunks, whose filenames may change between
   * versions.
   *
   * Only use this method, if you are certain it is safe for your specific use case.
   *
   * </div>
   *
   * @returns a promise that
   *  - resolves to `true` if an update was activated successfully
   *  - resolves to `false` if no update was available (for example, the client was already on the
   *    latest version).
   *  - rejects if any error occurs
   */
  activateUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED));
    }
    const nonce = this.sw.generateNonce();
    return this.sw.postMessageWithOperation("ACTIVATE_UPDATE", {
      nonce
    }, nonce);
  }
  static \u0275fac = function SwUpdate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SwUpdate)(\u0275\u0275inject(NgswCommChannel));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SwUpdate,
    factory: _SwUpdate.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwUpdate, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SCRIPT = new InjectionToken(ngDevMode ? "NGSW_REGISTER_SCRIPT" : "");
function ngswAppInitializer() {
  if (false) {
    return;
  }
  const options = inject(SwRegistrationOptions);
  if (!("serviceWorker" in navigator && options.enabled !== false)) {
    return;
  }
  const script = inject(SCRIPT);
  const ngZone = inject(NgZone);
  const appRef = inject(ApplicationRef);
  ngZone.runOutsideAngular(() => {
    const sw = navigator.serviceWorker;
    const onControllerChange = () => sw.controller?.postMessage({
      action: "INITIALIZE"
    });
    sw.addEventListener("controllerchange", onControllerChange);
    appRef.onDestroy(() => {
      sw.removeEventListener("controllerchange", onControllerChange);
    });
  });
  ngZone.runOutsideAngular(() => {
    let readyToRegister;
    const {
      registrationStrategy
    } = options;
    if (typeof registrationStrategy === "function") {
      readyToRegister = new Promise((resolve) => registrationStrategy().subscribe(() => resolve()));
    } else {
      const [strategy, ...args] = (registrationStrategy || "registerWhenStable:30000").split(":");
      switch (strategy) {
        case "registerImmediately":
          readyToRegister = Promise.resolve();
          break;
        case "registerWithDelay":
          readyToRegister = delayWithTimeout(+args[0] || 0);
          break;
        case "registerWhenStable":
          readyToRegister = Promise.race([appRef.whenStable(), delayWithTimeout(+args[0])]);
          break;
        default:
          throw new RuntimeError(5600, (typeof ngDevMode === "undefined" || ngDevMode) && `Unknown ServiceWorker registration strategy: ${options.registrationStrategy}`);
      }
    }
    readyToRegister.then(() => {
      if (appRef.destroyed) {
        return;
      }
      navigator.serviceWorker.register(script, {
        scope: options.scope,
        updateViaCache: options.updateViaCache,
        type: options.type
      }).catch((err) => console.error(formatRuntimeError(5604, (typeof ngDevMode === "undefined" || ngDevMode) && "Service worker registration failed with: " + err)));
    });
  });
}
function delayWithTimeout(timeout) {
  return new Promise((resolve) => setTimeout(resolve, timeout));
}
function ngswCommChannelFactory(opts, injector) {
  const isBrowser = true;
  return new NgswCommChannel(isBrowser && opts.enabled !== false ? navigator.serviceWorker : void 0, injector);
}
var SwRegistrationOptions = class {
  /**
   * Whether the ServiceWorker will be registered and the related services (such as `SwPush` and
   * `SwUpdate`) will attempt to communicate and interact with it.
   *
   * Default: true
   */
  enabled;
  /**
   * The value of the setting used to determine the circumstances in which the browser
   * will consult the HTTP cache when it tries to update the service worker or any scripts that are imported via importScripts().
   * [ServiceWorkerRegistration.updateViaCache](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/updateViaCache)
   */
  updateViaCache;
  /**
   * The type of the ServiceWorker script to register.
   * [ServiceWorkerRegistration#type](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register#type)
   * - `classic`: Registers the script as a classic worker. ES module features such as `import` and `export` are NOT allowed in the script.
   * - `module`: Registers the script as an ES module. Allows use of `import`/`export` syntax and module features.
   *
   * @default 'classic'
   */
  type;
  /**
   * A URL that defines the ServiceWorker's registration scope; that is, what range of URLs it can
   * control. It will be used when calling
   * [ServiceWorkerContainer#register()](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register).
   */
  scope;
  /**
   * Defines the ServiceWorker registration strategy, which determines when it will be registered
   * with the browser.
   *
   * The default behavior of registering once the application stabilizes (i.e. as soon as there are
   * no pending micro- and macro-tasks) is designed to register the ServiceWorker as soon as
   * possible but without affecting the application's first time load.
   *
   * Still, there might be cases where you want more control over when the ServiceWorker is
   * registered (for example, there might be a long-running timeout or polling interval, preventing
   * the app from stabilizing). The available option are:
   *
   * - `registerWhenStable:<timeout>`: Register as soon as the application stabilizes (no pending
   *     micro-/macro-tasks) but no later than `<timeout>` milliseconds. If the app hasn't
   *     stabilized after `<timeout>` milliseconds (for example, due to a recurrent asynchronous
   *     task), the ServiceWorker will be registered anyway.
   *     If `<timeout>` is omitted, the ServiceWorker will only be registered once the app
   *     stabilizes.
   * - `registerImmediately`: Register immediately.
   * - `registerWithDelay:<timeout>`: Register with a delay of `<timeout>` milliseconds. For
   *     example, use `registerWithDelay:5000` to register the ServiceWorker after 5 seconds. If
   *     `<timeout>` is omitted, is defaults to `0`, which will register the ServiceWorker as soon
   *     as possible but still asynchronously, once all pending micro-tasks are completed.
   * - An Observable factory function: A function that returns an `Observable`.
   *     The function will be used at runtime to obtain and subscribe to the `Observable` and the
   *     ServiceWorker will be registered as soon as the first value is emitted.
   *
   * Default: 'registerWhenStable:30000'
   */
  registrationStrategy;
};
function provideServiceWorker(script, options = {}) {
  return makeEnvironmentProviders([SwPush, SwUpdate, {
    provide: SCRIPT,
    useValue: script
  }, {
    provide: SwRegistrationOptions,
    useValue: options
  }, {
    provide: NgswCommChannel,
    useFactory: ngswCommChannelFactory,
    deps: [SwRegistrationOptions, Injector]
  }, provideAppInitializer(ngswAppInitializer)]);
}
var ServiceWorkerModule = class _ServiceWorkerModule {
  /**
   * Register the given Angular Service Worker script.
   *
   * If `enabled` is set to `false` in the given options, the module will behave as if service
   * workers are not supported by the browser, and the service worker will not be registered.
   */
  static register(script, options = {}) {
    return {
      ngModule: _ServiceWorkerModule,
      providers: [provideServiceWorker(script, options)]
    };
  }
  static \u0275fac = function ServiceWorkerModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceWorkerModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ServiceWorkerModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [SwPush, SwUpdate]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServiceWorkerModule, [{
    type: NgModule,
    args: [{
      providers: [SwPush, SwUpdate]
    }]
  }], null, null);
})();

// src/app/core/pwa.service.ts
var PwaService = class _PwaService {
  updates = inject(SwUpdate);
  destroyRef = inject(DestroyRef);
  promptEvent = signal(null, ...ngDevMode ? [{ debugName: "promptEvent" }] : []);
  online = signal(typeof navigator === "undefined" || navigator.onLine, ...ngDevMode ? [{ debugName: "online" }] : []);
  updateAvailable = signal(false, ...ngDevMode ? [{ debugName: "updateAvailable" }] : []);
  installing = signal(false, ...ngDevMode ? [{ debugName: "installing" }] : []);
  installError = signal(null, ...ngDevMode ? [{ debugName: "installError" }] : []);
  canInstall = computed(() => this.promptEvent() !== null && !this.installing(), ...ngDevMode ? [{ debugName: "canInstall" }] : []);
  constructor() {
    if (typeof window !== "undefined") {
      const online = () => this.online.set(true);
      const offline = () => this.online.set(false);
      const beforeInstall = (event) => {
        event.preventDefault();
        this.promptEvent.set(event);
        this.installError.set(null);
      };
      const installed = () => this.promptEvent.set(null);
      window.addEventListener("online", online);
      window.addEventListener("offline", offline);
      window.addEventListener("beforeinstallprompt", beforeInstall);
      window.addEventListener("appinstalled", installed);
      this.destroyRef.onDestroy(() => {
        window.removeEventListener("online", online);
        window.removeEventListener("offline", offline);
        window.removeEventListener("beforeinstallprompt", beforeInstall);
        window.removeEventListener("appinstalled", installed);
      });
    }
    if (this.updates.isEnabled) {
      this.updates.versionUpdates.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((event) => {
        if (event.type === "VERSION_READY")
          this.updateAvailable.set(true);
      });
    }
  }
  install() {
    return __async(this, null, function* () {
      const event = this.promptEvent();
      if (!event || this.installing())
        return;
      this.installing.set(true);
      this.installError.set(null);
      try {
        yield event.prompt();
        yield event.userChoice;
      } catch {
        this.installError.set("Use your browser menu to install or add this app to your home screen.");
      } finally {
        this.promptEvent.set(null);
        this.installing.set(false);
      }
    });
  }
  reload() {
    window.location.reload();
  }
  static \u0275fac = function PwaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PwaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PwaService, factory: _PwaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PwaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  provideServiceWorker,
  BarcodeScannerComponent,
  ReturnDialogComponent,
  ReceiptDialogComponent,
  PwaService
};
/*! Bundled license information:

@angular/service-worker/fesm2022/service-worker.mjs:
  (**
   * @license Angular v20.3.16
   * (c) 2010-2025 Google LLC. https://angular.dev/
   * License: MIT
   *)
  (*!
   * @license
   * Copyright Google LLC All Rights Reserved.
   *
   * Use of this source code is governed by an MIT-style license that can be
   * found in the LICENSE file at https://angular.dev/license
   *)
*/
//# sourceMappingURL=chunk-FP4XX47D.js.map
