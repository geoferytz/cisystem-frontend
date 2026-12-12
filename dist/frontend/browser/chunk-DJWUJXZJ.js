import {
  BranchContext,
  EMPTY,
  GraphqlService,
  Injectable,
  Subject,
  catchError,
  effect,
  inject,
  merge,
  setClassMetadata,
  signal,
  switchMap,
  timer,
  ɵɵdefineInjectable
} from "./chunk-YVWVIYO4.js";

// src/app/shared/services/calendar.service.ts
var calendarFields = "id title kind branch start end allDay done mine";
var dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Dar_es_Salaam",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
function calendarDate(value) {
  const parts = dateFormatter.formatToParts(new Date(value));
  return ["year", "month", "day"].map((key) => parts.find((p) => p.type === key)?.value).join("-");
}
var CalendarService = class _CalendarService {
  gql = inject(GraphqlService);
  branch = inject(BranchContext);
  alerts = signal([], ...ngDevMode ? [{ debugName: "alerts" }] : []);
  refresh = new Subject();
  constructor() {
    effect((onCleanup) => {
      if (!this.branch.loaded())
        return;
      const branch = this.branch.effective();
      this.alerts.set([]);
      const sub = merge(timer(0, 6e4), this.refresh).pipe(switchMap(() => this.gql.request(`query($branch:String){calendarAlerts(branch:$branch){${calendarFields}}}`, { branch }).pipe(catchError(() => EMPTY)))).subscribe((res) => this.alerts.set(res.calendarAlerts));
      onCleanup(() => sub.unsubscribe());
    });
  }
  refreshAlerts() {
    this.refresh.next();
  }
  static \u0275fac = function CalendarService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CalendarService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CalendarService, factory: _CalendarService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CalendarService, [{
    type: Injectable
  }], () => [], null);
})();

export {
  calendarFields,
  calendarDate,
  CalendarService
};
//# sourceMappingURL=chunk-DJWUJXZJ.js.map
