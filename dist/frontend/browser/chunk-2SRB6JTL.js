import {
  CalendarService,
  calendarDate,
  calendarFields
} from "./chunk-DJWUJXZJ.js";
import {
  takeUntilDestroyed,
  toSignal
} from "./chunk-V7QCAAYC.js";
import {
  ConfirmDialogComponent
} from "./chunk-FYMQAUSK.js";
import "./chunk-BBD5LARU.js";
import {
  ActivatedRoute
} from "./chunk-HQY3GGCP.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  SelectMultipleControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-M3DWOT55.js";
import {
  TranslatePipe
} from "./chunk-NI4MFNYK.js";
import {
  Component,
  DestroyRef,
  GraphqlService,
  computed,
  effect,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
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
import "./chunk-Y5RQAIA6.js";

// src/app/features/calendar/sticky-notes.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function StickyNotesComponent_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_6_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.load());
    });
    \u0275\u0275text(1, "Retry");
    \u0275\u0275elementEnd();
  }
}
function StickyNotesComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, StickyNotesComponent_Conditional_6_Conditional_2_Template, 2, 0, "button", 6);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.error());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.notes() === null ? 2 : -1);
  }
}
function StickyNotesComponent_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 11);
    \u0275\u0275listener("ngSubmit", function StickyNotesComponent_Conditional_7_Conditional_0_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.save());
    });
    \u0275\u0275elementStart(1, "label", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 13);
    \u0275\u0275twoWayListener("ngModelChange", function StickyNotesComponent_Conditional_7_Conditional_0_Template_textarea_ngModelChange_3_listener($event) {
      const d_r6 = \u0275\u0275restoreView(_r5);
      \u0275\u0275twoWayBindingSet(d_r6.text, $event) || (d_r6.text = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 8)(5, "button", 14);
    \u0275\u0275text(6, "Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 15);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_7_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.draft.set(null));
    });
    \u0275\u0275text(8, "Cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r6 = ctx;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r6.kind === "TODO" ? "To-do" : "Sticky note");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", d_r6.text);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy() || !d_r6.text.trim());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy());
  }
}
function StickyNotesComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 16);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_7_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.draft.set({ kind: "NOTE", text: "" }));
    });
    \u0275\u0275text(2, "+ Sticky note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 16);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_7_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.draft.set({ kind: "TODO", text: "" }));
    });
    \u0275\u0275text(4, "+ To-do");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.busy());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy());
  }
}
function StickyNotesComponent_Conditional_7_For_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_7_For_4_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const n_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggle(n_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r3.busy() || !!ctx_r3.draft());
    \u0275\u0275attribute("aria-pressed", n_r10.done);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r10.done ? "Reopen" : "Mark done");
  }
}
function StickyNotesComponent_Conditional_7_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article")(1, "small");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 17);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 8);
    \u0275\u0275conditionalCreate(6, StickyNotesComponent_Conditional_7_For_4_Conditional_6_Template, 2, 3, "button", 14);
    \u0275\u0275elementStart(7, "button", 16);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_7_For_4_Template_button_click_7_listener() {
      const n_r10 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.draft.set({ id: n_r10.id, kind: n_r10.kind, text: n_r10.text }));
    });
    \u0275\u0275text(8, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 16);
    \u0275\u0275listener("click", function StickyNotesComponent_Conditional_7_For_4_Template_button_click_9_listener() {
      const n_r10 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.pendingDelete.set(n_r10));
    });
    \u0275\u0275text(10, "Delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r10 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("task", n_r10.kind === "TODO");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r10.kind === "NOTE" ? "NOTE" : n_r10.done ? "COMPLETED" : "TO-DO");
    \u0275\u0275advance();
    \u0275\u0275classProp("line-through", n_r10.done);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r10.text);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(n_r10.kind === "TODO" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.busy() || !!ctx_r3.draft());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.busy() || !!ctx_r3.draft());
  }
}
function StickyNotesComponent_Conditional_7_ForEmpty_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "No saved notes or to-dos yet.");
    \u0275\u0275elementEnd();
  }
}
function StickyNotesComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, StickyNotesComponent_Conditional_7_Conditional_0_Template, 9, 4, "form")(1, StickyNotesComponent_Conditional_7_Conditional_1_Template, 5, 2, "div", 8);
    \u0275\u0275elementStart(2, "div", 9);
    \u0275\u0275repeaterCreate(3, StickyNotesComponent_Conditional_7_For_4_Template, 11, 9, "article", 10, _forTrack0, false, StickyNotesComponent_Conditional_7_ForEmpty_5_Template, 2, 0, "p", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_3_0 = ctx_r3.draft()) ? 0 : 1, tmp_3_0);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx);
  }
}
function StickyNotesComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "Loading notes...");
    \u0275\u0275elementEnd();
  }
}
function StickyNotesComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "cis-confirm-dialog", 18);
    \u0275\u0275listener("cancel", function StickyNotesComponent_Conditional_9_Template_cis_confirm_dialog_cancel_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.pendingDelete.set(null));
    })("confirm", function StickyNotesComponent_Conditional_9_Template_cis_confirm_dialog_confirm_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.confirmDelete());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r12 = ctx;
    \u0275\u0275property("open", true)("title", item_r12.kind === "TODO" ? "Delete this to-do?" : "Delete this sticky note?")("message", "This cannot be undone: " + (item_r12.text.length > 120 ? item_r12.text.slice(0, 120) + "..." : item_r12.text));
  }
}
var fields = "id kind text done";
var StickyNotesComponent = class _StickyNotesComponent {
  gql = inject(GraphqlService);
  destroy = inject(DestroyRef);
  notes = signal(null, ...ngDevMode ? [{ debugName: "notes" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  pendingDelete = signal(null, ...ngDevMode ? [{ debugName: "pendingDelete" }] : []);
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : []);
  draft = signal(null, ...ngDevMode ? [{ debugName: "draft" }] : []);
  load() {
    if (this.notes() !== null || this.busy())
      return;
    this.run(this.gql.request(`{myStickyNotes{${fields}}}`), (r) => this.notes.set(r.myStickyNotes));
  }
  save() {
    const draft = this.draft();
    if (!draft || !draft.text.trim())
      return;
    const edit = !!draft.id;
    const request = edit ? `mutation($id:ID!,$text:String!){note:editStickyNote(id:$id,text:$text){${fields}}}` : `mutation($kind:StickyNoteKind!,$text:String!){note:addStickyNote(kind:$kind,text:$text){${fields}}}`;
    this.run(this.gql.request(request, edit ? { id: draft.id, text: draft.text } : { kind: draft.kind, text: draft.text }), (r) => {
      this.notes.update((list) => edit ? list.map((n) => n.id === r.note.id ? r.note : n) : [r.note, ...list]);
      this.draft.set(null);
    });
  }
  toggle(n) {
    this.run(this.gql.request(`mutation($id:ID!,$done:Boolean!){setStickyTaskDone(id:$id,done:$done){${fields}}}`, { id: n.id, done: !n.done }), (r) => this.notes.update((list) => list.map((item) => item.id === n.id ? r.setStickyTaskDone : item)));
  }
  confirmDelete() {
    const n = this.pendingDelete();
    if (!n || this.busy())
      return;
    this.pendingDelete.set(null);
    this.run(this.gql.request(`mutation($id:ID!){deleteStickyNote(id:$id)}`, { id: n.id }), () => this.notes.update((list) => list.filter((item) => item.id !== n.id)));
  }
  run(request, next) {
    if (this.busy())
      return;
    this.busy.set(true);
    this.error.set("");
    request.pipe(takeUntilDestroyed(this.destroy), finalize(() => this.busy.set(false))).subscribe({ next, error: (e) => this.error.set(e.message || "Unable to load or save notes.") });
  }
  static \u0275fac = function StickyNotesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StickyNotesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StickyNotesComponent, selectors: [["cis-sticky-notes"]], decls: 10, vars: 3, consts: [["panel", ""], [3, "toggle"], [1, "hint"], ["role", "status"], ["confirmText", "Delete", "cancelText", "Cancel", 3, "open", "title", "message"], ["role", "alert", 1, "text-red-600"], ["type", "button"], ["type", "button", 3, "click"], [1, "actions"], [1, "board"], [3, "task"], [3, "ngSubmit"], ["for", "sticky-content"], ["id", "sticky-content", "name", "content", "rows", "3", "maxlength", "4000", "required", "", 3, "ngModelChange", "ngModel"], [3, "disabled"], ["type", "button", 3, "click", "disabled"], [3, "click", "disabled"], [1, "content"], ["confirmText", "Delete", "cancelText", "Cancel", 3, "cancel", "confirm", "open", "title", "message"]], template: function StickyNotesComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "details", 1, 0);
      \u0275\u0275listener("toggle", function StickyNotesComponent_Template_details_toggle_0_listener() {
        \u0275\u0275restoreView(_r1);
        const panel_r2 = \u0275\u0275reference(1);
        return \u0275\u0275resetView(panel_r2.open && ctx.load());
      });
      \u0275\u0275elementStart(2, "summary");
      \u0275\u0275text(3, "My sticky notes & to-do list");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 2);
      \u0275\u0275text(5, "Only you can see these. No date or reminder is required.");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, StickyNotesComponent_Conditional_6_Template, 3, 2);
      \u0275\u0275conditionalCreate(7, StickyNotesComponent_Conditional_7_Template, 6, 2)(8, StickyNotesComponent_Conditional_8_Template, 2, 0, "p", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(9, StickyNotesComponent_Conditional_9_Template, 1, 3, "cis-confirm-dialog", 4);
    }
    if (rf & 2) {
      let tmp_2_0;
      let tmp_3_0;
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.error() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_2_0 = ctx.notes()) ? 7 : ctx.busy() ? 8 : -1, tmp_2_0);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_3_0 = ctx.pendingDelete()) ? 9 : -1, tmp_3_0);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm, ConfirmDialogComponent], styles: ["\n\ndetails[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: var(--cis-surface);\n  border: 1px solid var(--cis-border);\n  border-radius: 1rem;\n}\nsummary[_ngcontent-%COMP%], \nlabel[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\nsummary[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.hint[_ngcontent-%COMP%] {\n  margin: 0.5rem 0;\n  color: var(--cis-muted);\n}\n.board[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));\n  gap: 0.75rem;\n  margin-top: 1rem;\n}\narticle[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: #fff3bf;\n  color: #443713;\n  border-top: 3px solid #e4bf57;\n}\narticle.task[_ngcontent-%COMP%] {\n  background: #dcf2e7;\n  color: #173f30;\n  border-color: #7eb99a;\n}\nsmall[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  letter-spacing: 0.12em;\n  font-weight: 700;\n}\n.content[_ngcontent-%COMP%] {\n  margin: 0.5rem 0 0.8rem;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\nbutton[_ngcontent-%COMP%] {\n  border: 1px solid currentColor;\n  padding: 0.25rem 0.65rem;\n  border-radius: 0.4rem;\n  font-size: 0.85rem;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\ntextarea[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  margin: 0.4rem 0;\n  padding: 0.6rem;\n  background: var(--cis-surface);\n  border: 1px solid var(--cis-border);\n  border-radius: 0.5rem;\n}\n/*# sourceMappingURL=sticky-notes.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StickyNotesComponent, [{
    type: Component,
    args: [{ selector: "cis-sticky-notes", standalone: true, imports: [FormsModule, ConfirmDialogComponent], template: `<details #panel (toggle)="panel.open && load()">
  <summary>My sticky notes &amp; to-do list</summary>
  <p class="hint">Only you can see these. No date or reminder is required.</p>
  @if (error()) {
    <p role="alert" class="text-red-600">{{error()}}</p>
    @if (notes() === null) { <button type="button" (click)="load()">Retry</button> }
  }
  @if (notes(); as items) {
    @if (draft(); as d) {
      <form (ngSubmit)="save()">
        <label for="sticky-content">{{ d.kind === 'TODO' ? 'To-do' : 'Sticky note' }}</label>
        <textarea id="sticky-content" name="content" rows="3" maxlength="4000" required [(ngModel)]="d.text"></textarea>
        <div class="actions">
          <button [disabled]="busy() || !d.text.trim()">Save</button>
          <button type="button" [disabled]="busy()" (click)="draft.set(null)">Cancel</button>
        </div>
      </form>
    } @else {
      <div class="actions">
        <button [disabled]="busy()" (click)="draft.set({kind:'NOTE', text:''})">+ Sticky note</button>
        <button [disabled]="busy()" (click)="draft.set({kind:'TODO', text:''})">+ To-do</button>
      </div>
    }
    <div class="board">
      @for (n of items; track n.id) {
        <article [class.task]="n.kind === 'TODO'">
          <small>{{ n.kind === 'NOTE' ? 'NOTE' : n.done ? 'COMPLETED' : 'TO-DO' }}</small>
          <p class="content" [class.line-through]="n.done">{{ n.text }}</p>
          <div class="actions">
            @if (n.kind === 'TODO') {
              <button [disabled]="busy() || !!draft()" [attr.aria-pressed]="n.done" (click)="toggle(n)">{{n.done ? 'Reopen' : 'Mark done'}}</button>
            }
            <button [disabled]="busy() || !!draft()" (click)="draft.set({id:n.id, kind:n.kind, text:n.text})">Edit</button>
            <button [disabled]="busy() || !!draft()" (click)="pendingDelete.set(n)">Delete</button>
          </div>
        </article>
      } @empty { <p class="hint">No saved notes or to-dos yet.</p> }
    </div>
  } @else if (busy()) { <p role="status">Loading notes...</p> }
</details>
@if (pendingDelete(); as item) {
  <cis-confirm-dialog [open]="true"
    [title]="item.kind === 'TODO' ? 'Delete this to-do?' : 'Delete this sticky note?'"
    [message]="'This cannot be undone: ' + (item.text.length > 120 ? item.text.slice(0, 120) + '...' : item.text)"
    confirmText="Delete" cancelText="Cancel"
    (cancel)="pendingDelete.set(null)" (confirm)="confirmDelete()" />
}
`, styles: ["/* src/app/features/calendar/sticky-notes.component.scss */\ndetails {\n  padding: 1rem;\n  background: var(--cis-surface);\n  border: 1px solid var(--cis-border);\n  border-radius: 1rem;\n}\nsummary,\nlabel {\n  font-weight: 600;\n}\nsummary {\n  cursor: pointer;\n}\n.hint {\n  margin: 0.5rem 0;\n  color: var(--cis-muted);\n}\n.board {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));\n  gap: 0.75rem;\n  margin-top: 1rem;\n}\narticle {\n  padding: 1rem;\n  background: #fff3bf;\n  color: #443713;\n  border-top: 3px solid #e4bf57;\n}\narticle.task {\n  background: #dcf2e7;\n  color: #173f30;\n  border-color: #7eb99a;\n}\nsmall {\n  font-size: 0.7rem;\n  letter-spacing: 0.12em;\n  font-weight: 700;\n}\n.content {\n  margin: 0.5rem 0 0.8rem;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\nbutton {\n  border: 1px solid currentColor;\n  padding: 0.25rem 0.65rem;\n  border-radius: 0.4rem;\n  font-size: 0.85rem;\n}\nbutton:disabled {\n  opacity: 0.5;\n}\ntextarea {\n  display: block;\n  width: 100%;\n  margin: 0.4rem 0;\n  padding: 0.6rem;\n  background: var(--cis-surface);\n  border: 1px solid var(--cis-border);\n  border-radius: 0.5rem;\n}\n/*# sourceMappingURL=sticky-notes.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StickyNotesComponent, { className: "StickyNotesComponent", filePath: "app/features/calendar/sticky-notes.component.ts", lineNumber: 19 });
})();

// src/app/features/calendar/calendar.page.ts
var _c0 = () => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
var _forTrack02 = ($index, $item) => $item.id;
function CalendarPage_Conditional_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 15);
    \u0275\u0275text(1, "Branch event");
    \u0275\u0275elementEnd();
  }
}
function CalendarPage_Conditional_11_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label")(1, "span")(2, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Conditional_13_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.allDay, $event) || (ctx_r1.form.allDay = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " All day");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.allDay);
  }
}
function CalendarPage_Conditional_11_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label");
    \u0275\u0275text(1, "Date");
    \u0275\u0275elementStart(2, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Conditional_14_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.date, $event) || (ctx_r1.form.date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.date);
  }
}
function CalendarPage_Conditional_11_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label");
    \u0275\u0275text(1, "Ends (EAT)");
    \u0275\u0275elementStart(2, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Conditional_15_Conditional_3_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.end, $event) || (ctx_r1.form.end = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.end);
  }
}
function CalendarPage_Conditional_11_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label");
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Conditional_15_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.start, $event) || (ctx_r1.form.start = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, CalendarPage_Conditional_11_Conditional_15_Conditional_3_Template, 3, 1, "label");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.form.kind === "EVENT" ? "Starts" : "Due", " (EAT)");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.start);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.kind === "EVENT" ? 3 : -1);
  }
}
function CalendarPage_Conditional_11_Conditional_25_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r8 = ctx.$implicit;
    \u0275\u0275property("value", p_r8.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r8.name);
  }
}
function CalendarPage_Conditional_11_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label");
    \u0275\u0275text(1, "Also notify branch staff (optional)");
    \u0275\u0275elementStart(2, "select", 25);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Conditional_25_Template_select_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.recipients, $event) || (ctx_r1.form.recipients = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(3, CalendarPage_Conditional_11_Conditional_25_For_4_Template, 2, 2, "option", 26, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.recipients);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.people());
  }
}
function CalendarPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 11);
    \u0275\u0275listener("ngSubmit", function CalendarPage_Conditional_11_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 12)(4, "label");
    \u0275\u0275text(5, "Type");
    \u0275\u0275elementStart(6, "select", 13);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Template_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.kind, $event) || (ctx_r1.form.kind = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(7, "option", 14);
    \u0275\u0275text(8, "Private reminder");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, CalendarPage_Conditional_11_Conditional_9_Template, 2, 0, "option", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "label");
    \u0275\u0275text(11, "Title");
    \u0275\u0275elementStart(12, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.title, $event) || (ctx_r1.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, CalendarPage_Conditional_11_Conditional_13_Template, 4, 1, "label");
    \u0275\u0275conditionalCreate(14, CalendarPage_Conditional_11_Conditional_14_Template, 3, 1, "label")(15, CalendarPage_Conditional_11_Conditional_15_Template, 4, 3);
    \u0275\u0275elementStart(16, "label");
    \u0275\u0275text(17, "Notify");
    \u0275\u0275elementStart(18, "select", 17);
    \u0275\u0275twoWayListener("ngModelChange", function CalendarPage_Conditional_11_Template_select_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.lead, $event) || (ctx_r1.form.lead = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(19, "option", 18);
    \u0275\u0275text(20, "At the scheduled time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 18);
    \u0275\u0275text(22, "15 minutes before");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 18);
    \u0275\u0275text(24, "1 day before");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(25, CalendarPage_Conditional_11_Conditional_25_Template, 5, 1, "label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 5)(27, "button", 19);
    \u0275\u0275text(28, "Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 20);
    \u0275\u0275listener("click", function CalendarPage_Conditional_11_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.open.set(false));
    });
    \u0275\u0275text(30, "Close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Schedule in ", ctx_r1.api.branch.writeBranch());
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.kind);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.admin() ? 9 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.kind === "EVENT" ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.kind === "EVENT" && ctx_r1.form.allDay ? 14 : 15);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.lead);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngValue", 15);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngValue", 1440);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form.kind === "EVENT" ? 25 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function CalendarPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 27);
    \u0275\u0275listener("ngModelChange", function CalendarPage_Conditional_17_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.view($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.month());
  }
}
function CalendarPage_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r10);
  }
}
function CalendarPage_Conditional_18_For_4_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "b");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.count(d_r12));
  }
}
function CalendarPage_Conditional_18_For_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function CalendarPage_Conditional_18_For_4_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const d_r12 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.view(ctx_r1.month(), ctx_r1.day() === d_r12 ? "" : d_r12));
    });
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, CalendarPage_Conditional_18_For_4_Conditional_0_Conditional_2_Template, 2, 1, "b");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", d_r12 + ", " + ctx_r1.count(d_r12) + " items")("aria-pressed", ctx_r1.day() === d_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", +d_r12.slice(-2), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.count(d_r12) ? 2 : -1);
  }
}
function CalendarPage_Conditional_18_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span");
  }
}
function CalendarPage_Conditional_18_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CalendarPage_Conditional_18_For_4_Conditional_0_Template, 3, 4, "button")(1, CalendarPage_Conditional_18_For_4_Conditional_1_Template, 1, 0, "span");
  }
  if (rf & 2) {
    const d_r12 = ctx.$implicit;
    \u0275\u0275conditional(d_r12 ? 0 : 1);
  }
}
function CalendarPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, CalendarPage_Conditional_18_For_2_Template, 2, 1, "small", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275repeaterCreate(3, CalendarPage_Conditional_18_For_4_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.days());
  }
}
function CalendarPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function CalendarPage_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function CalendarPage_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.view(ctx_r1.month()));
    });
    \u0275\u0275text(1, "Show all");
    \u0275\u0275elementEnd();
  }
}
function CalendarPage_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Loading calendar\u2026");
    \u0275\u0275elementEnd();
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 Done ");
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 28);
    \u0275\u0275text(1, " \xB7 Overdue");
    \u0275\u0275elementEnd();
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const i_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" \u2013 ", ctx_r1.clock.format(ctx_r1.timestamp(i_r14.end)), " ");
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_11_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function CalendarPage_Conditional_26_For_1_Conditional_11_Conditional_0_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const i_r14 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.act(i_r14, "SNOOZE"));
    });
    \u0275\u0275text(1, "Snooze 15 min");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function CalendarPage_Conditional_26_For_1_Conditional_11_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const i_r14 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.act(i_r14, "DONE"));
    });
    \u0275\u0275text(1, "Mark done");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, CalendarPage_Conditional_26_For_1_Conditional_11_Conditional_0_Conditional_2_Template, 2, 1, "button", 29);
  }
  if (rf & 2) {
    const i_r14 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.overdue(i_r14) || ctx_r1.dueIds().has(i_r14.id) ? 2 : -1);
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, CalendarPage_Conditional_26_For_1_Conditional_11_Conditional_0_Template, 3, 2);
    \u0275\u0275elementStart(1, "button", 30);
    \u0275\u0275listener("click", function CalendarPage_Conditional_26_For_1_Conditional_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r15);
      const i_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.act(i_r14, "CANCEL"));
    });
    \u0275\u0275text(2, "Cancel item");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(i_r14.kind === "REMINDER" && !i_r14.done ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function CalendarPage_Conditional_26_For_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function CalendarPage_Conditional_26_For_1_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const i_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.act(i_r14, "DISMISS"));
    });
    \u0275\u0275text(1, "Dismiss my alert");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.busy());
  }
}
function CalendarPage_Conditional_26_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "small");
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, CalendarPage_Conditional_26_For_1_Conditional_3_Template, 1, 0)(4, CalendarPage_Conditional_26_For_1_Conditional_4_Template, 2, 0, "strong", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h4");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275conditionalCreate(9, CalendarPage_Conditional_26_For_1_Conditional_9_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 5);
    \u0275\u0275conditionalCreate(11, CalendarPage_Conditional_26_For_1_Conditional_11_Template, 3, 2);
    \u0275\u0275conditionalCreate(12, CalendarPage_Conditional_26_For_1_Conditional_12_Template, 2, 1, "button", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", i_r14.kind === "EVENT" ? "Branch event" : "Private reminder", " \xB7 ", i_r14.branch, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r14.done ? 3 : ctx_r1.overdue(i_r14) ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(i_r14.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", i_r14.allDay ? ctx_r1.date(i_r14.start) + " (all day)" : ctx_r1.clock.format(ctx_r1.timestamp(i_r14.start)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(i_r14.end && !i_r14.allDay ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(i_r14.mine && !ctx_r1.api.branch.viewOnly() ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.dueIds().has(i_r14.id) ? 12 : -1);
  }
}
function CalendarPage_Conditional_26_ForEmpty_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "No items for this selection.");
    \u0275\u0275elementEnd();
  }
}
function CalendarPage_Conditional_26_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CalendarPage_Conditional_26_ForEmpty_2_Conditional_0_Template, 2, 0, "p");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.error() ? 0 : -1);
  }
}
function CalendarPage_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CalendarPage_Conditional_26_For_1_Template, 13, 8, "article", null, _forTrack02, false, CalendarPage_Conditional_26_ForEmpty_2_Template, 1, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.list());
  }
}
var CalendarPage = class _CalendarPage {
  api = inject(CalendarService);
  destroy = inject(DestroyRef);
  params = toSignal(inject(ActivatedRoute).queryParamMap);
  admin = computed(() => this.api.branch.me()?.roles?.includes("ADMIN") === true, ...ngDevMode ? [{ debugName: "admin" }] : []);
  month = signal("", ...ngDevMode ? [{ debugName: "month" }] : []);
  day = signal("", ...ngDevMode ? [{ debugName: "day" }] : []);
  focus = signal("", ...ngDevMode ? [{ debugName: "focus" }] : []);
  entries = signal([], ...ngDevMode ? [{ debugName: "entries" }] : []);
  people = signal([], ...ngDevMode ? [{ debugName: "people" }] : []);
  refresh = signal(0, ...ngDevMode ? [{ debugName: "refresh" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : []);
  open = signal(false, ...ngDevMode ? [{ debugName: "open" }] : []);
  today = () => calendarDate(/* @__PURE__ */ new Date());
  date = calendarDate;
  timestamp = Date.parse;
  defaults = () => ({
    kind: "REMINDER",
    title: "",
    start: "",
    end: "",
    date: this.day() || this.today(),
    allDay: false,
    lead: 0,
    recipients: []
  });
  form = this.defaults();
  days = computed(() => {
    if (!this.month())
      return [];
    const [y, m] = this.month().split("-").map(Number);
    const before = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
    return [...Array(before).fill(""), ...Array.from({ length: new Date(Date.UTC(y, m, 0)).getUTCDate() }, (_, i) => `${this.month()}-${String(i + 1).padStart(2, "0")}`)];
  }, ...ngDevMode ? [{ debugName: "days" }] : []);
  list = computed(() => this.entries().filter((i) => this.focus() ? i.id === this.focus() : !this.day() || this.onDay(i, this.day())), ...ngDevMode ? [{ debugName: "list" }] : []);
  dueIds = computed(() => new Set(this.api.alerts().map((i) => i.id)), ...ngDevMode ? [{ debugName: "dueIds" }] : []);
  clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Dar_es_Salaam",
    dateStyle: "medium",
    timeStyle: "short"
  });
  constructor() {
    effect(() => {
      const q = this.params();
      this.month.set(/^\d{4}-(0[1-9]|1[0-2])$/.test(q?.get("month") ?? "") ? q.get("month") : "");
      this.focus.set(q?.get("item") || "");
      this.day.set("");
    });
    effect((cleanup) => {
      if (!this.api.branch.loaded())
        return;
      const branch = this.api.branch.effective();
      const month = this.month() || null;
      this.refresh();
      this.loading.set(true);
      this.error.set("");
      this.entries.set([]);
      const sub = this.api.gql.request(`query($branch:String,$month:String){calendarItems(branch:$branch,month:$month){${calendarFields}}}`, { branch, month }).subscribe({
        next: (r) => {
          this.entries.set(r.calendarItems);
          this.loading.set(false);
        },
        error: (e) => {
          this.error.set(e.message);
          this.loading.set(false);
        }
      });
      cleanup(() => sub.unsubscribe());
    });
    effect((cleanup) => {
      this.people.set([]);
      if (!this.admin() || !this.open())
        return;
      const sub = this.api.gql.request(`query($branch:String){calendarInvitees(branch:$branch){id name}}`, { branch: this.api.branch.writeBranch() }).subscribe({ next: (r) => this.people.set(r.calendarInvitees), error: (e) => this.error.set(e.message) });
      cleanup(() => sub.unsubscribe());
    });
  }
  onDay(item, day) {
    return calendarDate(item.start) <= day && day <= calendarDate(item.end ? new Date(Date.parse(item.end) - 1) : item.start);
  }
  count(day) {
    return this.entries().filter((i) => this.onDay(i, day)).length;
  }
  overdue(i) {
    return i.kind === "REMINDER" && !i.done && Date.parse(i.start) < Date.now();
  }
  view(month, day = "") {
    this.month.set(month);
    this.day.set(day);
    this.focus.set("");
  }
  add() {
    this.form = this.defaults();
    this.form.start = this.form.date + "T09:00";
    this.form.end = this.form.date + "T10:00";
    this.open.set(true);
    this.error.set("");
  }
  save() {
    if (this.busy())
      return;
    const f = this.form, event = f.kind === "EVENT", allDay = event && f.allDay;
    const instant = (local) => /* @__PURE__ */ new Date(local + "+03:00");
    const start = instant(allDay ? f.date + "T00:00" : f.start);
    const end = event ? allDay ? /* @__PURE__ */ new Date(+start + 864e5) : instant(f.end) : null;
    if (!f.title.trim() || !Number.isFinite(+start) || end && !(+end > +start)) {
      this.error.set("Enter a title and valid times. The end must be after the start.");
      return;
    }
    this.busy.set(true);
    this.api.gql.request(`mutation($input:CalendarInput!){addCalendarItem(input:$input){id}}`, { input: {
      kind: f.kind,
      title: f.title,
      branch: this.api.branch.writeBranch(),
      start: start.toISOString(),
      end: end?.toISOString(),
      leadMinutes: f.lead,
      allDay,
      recipients: event ? f.recipients : []
    } }).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => {
        this.open.set(false);
        this.view(calendarDate(start).slice(0, 7), calendarDate(start));
        this.updated();
      },
      error: (e) => {
        this.error.set(e.message);
        this.busy.set(false);
      }
    });
  }
  act(item, action) {
    if (this.busy() || action === "CANCEL" && !window.confirm(`Cancel "${item.title}"?`))
      return;
    this.busy.set(true);
    this.api.gql.request(`mutation($id:ID!,$action:CalendarAction!){calendarAction(id:$id,action:$action)}`, { id: item.id, action }).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => {
        this.focus.set("");
        this.updated();
      },
      error: (e) => {
        this.error.set(e.message);
        this.busy.set(false);
      }
    });
  }
  updated() {
    this.busy.set(false);
    this.refresh.update((v) => v + 1);
    this.api.refreshAlerts();
  }
  static \u0275fac = function CalendarPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CalendarPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CalendarPage, selectors: [["ng-component"]], decls: 27, vars: 13, consts: [[1, "planner"], [1, "bar"], [1, "text-xl"], [1, "primary", 3, "click", "disabled"], [1, "panel"], [1, "buttons"], [3, "click"], ["aria-label", "Calendar month", "type", "month", 3, "ngModel"], [1, "month", "panel"], ["role", "alert", 1, "text-red-600"], ["aria-live", "polite", 1, "panel"], [1, "panel", 3, "ngSubmit"], [1, "fields"], ["name", "kind", 3, "ngModelChange", "ngModel"], ["value", "REMINDER"], ["value", "EVENT"], ["name", "title", "maxlength", "160", "required", "", 3, "ngModelChange", "ngModel"], ["name", "lead", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [1, "primary", 3, "disabled"], ["type", "button", 3, "click", "disabled"], ["type", "checkbox", "name", "allDay", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", "name", "start", "required", "", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", "name", "end", "required", "", 3, "ngModelChange", "ngModel"], ["multiple", "", "name", "staff", 3, "ngModelChange", "ngModel"], [3, "value"], ["aria-label", "Calendar month", "type", "month", 3, "ngModelChange", "ngModel"], [1, "text-red-600"], [3, "disabled"], [3, "click", "disabled"]], template: function CalendarPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "div")(3, "h2", 2);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7, "Personal reminders and branch events \xB7 East Africa Time");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 3);
      \u0275\u0275listener("click", function CalendarPage_Template_button_click_8_listener() {
        return ctx.add();
      });
      \u0275\u0275text(9, "+ Add item");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(10, "cis-sticky-notes");
      \u0275\u0275conditionalCreate(11, CalendarPage_Conditional_11_Template, 31, 13, "form", 4);
      \u0275\u0275elementStart(12, "div", 5)(13, "button", 6);
      \u0275\u0275listener("click", function CalendarPage_Template_button_click_13_listener() {
        return ctx.view("");
      });
      \u0275\u0275text(14, "Today & Upcoming");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "button", 6);
      \u0275\u0275listener("click", function CalendarPage_Template_button_click_15_listener() {
        return ctx.view(ctx.month() || ctx.today().slice(0, 7));
      });
      \u0275\u0275text(16, "Month");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(17, CalendarPage_Conditional_17_Template, 1, 1, "input", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(18, CalendarPage_Conditional_18_Template, 5, 1, "div", 8);
      \u0275\u0275conditionalCreate(19, CalendarPage_Conditional_19_Template, 2, 1, "p", 9);
      \u0275\u0275elementStart(20, "section", 10)(21, "div", 1)(22, "h3");
      \u0275\u0275text(23);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(24, CalendarPage_Conditional_24_Template, 2, 0, "button");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(25, CalendarPage_Conditional_25_Template, 2, 0, "p")(26, CalendarPage_Conditional_26_Template, 3, 1);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 11, "nav.calendar"));
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.api.branch.loaded() || ctx.api.branch.viewOnly());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.open() ? 11 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-pressed", !ctx.month());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-pressed", !!ctx.month());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.month() ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.month() ? 18 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 19 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.focus() ? "Selected item" : ctx.day() || (ctx.month() ? "This month" : "Overdue and next month"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.focus() || ctx.day() ? 24 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 25 : 26);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm, StickyNotesComponent, TranslatePipe], styles: ["\n\n.planner[_ngcontent-%COMP%], \n.panel[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  min-width: 0;\n}\n.panel[_ngcontent-%COMP%] {\n  background: var(--cis-surface);\n  border: 1px solid var(--cis-border);\n  padding: 1rem;\n  border-radius: 1rem;\n}\n.bar[_ngcontent-%COMP%], \n.buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.6rem;\n}\n.bar[_ngcontent-%COMP%] {\n  justify-content: space-between;\n}\np[_ngcontent-%COMP%], \nsmall[_ngcontent-%COMP%] {\n  color: var(--cis-muted);\n}\nh3[_ngcontent-%COMP%], \nh4[_ngcontent-%COMP%], \nlabel[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\nh4[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\nbutton[_ngcontent-%COMP%], \ninput[_ngcontent-%COMP%]:not([type=checkbox]), \nselect[_ngcontent-%COMP%] {\n  border: 1px solid var(--cis-border);\n  border-radius: 0.5rem;\n  background: var(--cis-surface);\n  padding: 0.45rem 0.75rem;\n  color: var(--cis-text);\n}\nbutton.primary[_ngcontent-%COMP%], \nbutton[aria-pressed=true][_ngcontent-%COMP%] {\n  background: var(--cis-primary);\n  color: white;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 0.75rem;\n}\nlabel[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.25rem;\n  align-content: start;\n}\n.month[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  text-align: center;\n  gap: 0.3rem;\n}\n.month[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.1rem;\n}\n.month[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  border-radius: 1rem;\n  padding: 0 0.3rem;\n  font-size: 0.65rem;\n  color: var(--cis-primary-strong);\n  background: var(--cis-primary-soft);\n}\narticle[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--cis-border);\n  padding-top: 0.75rem;\n}\narticle[_ngcontent-%COMP%]   .buttons[_ngcontent-%COMP%] {\n  margin-top: 0.4rem;\n  font-size: 0.875rem;\n}\n/*# sourceMappingURL=calendar.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CalendarPage, [{
    type: Component,
    args: [{ standalone: true, imports: [FormsModule, TranslatePipe, StickyNotesComponent], template: `<section class="planner">
  <header class="bar">
    <div><h2 class="text-xl">{{ 'nav.calendar' | translate }}</h2><p>Personal reminders and branch events &middot; East Africa Time</p></div>
    <button class="primary" [disabled]="!api.branch.loaded() || api.branch.viewOnly()" (click)="add()">+ Add item</button>
  </header>
  <cis-sticky-notes />
  @if (open()) {
    <form class="panel" (ngSubmit)="save()">
      <h3>Schedule in {{ api.branch.writeBranch() }}</h3>
      <div class="fields">
        <label>Type<select name="kind" [(ngModel)]="form.kind"><option value="REMINDER">Private reminder</option>
          @if (admin()) { <option value="EVENT">Branch event</option> }</select></label>
        <label>Title<input name="title" maxlength="160" required [(ngModel)]="form.title"></label>
        @if (form.kind === 'EVENT') {
          <label><span><input type="checkbox" name="allDay" [(ngModel)]="form.allDay"> All day</span></label>
        }
        @if (form.kind === 'EVENT' && form.allDay) {
          <label>Date<input type="date" name="date" required [(ngModel)]="form.date"></label>
        } @else {
          <label>{{ form.kind === 'EVENT' ? 'Starts' : 'Due' }} (EAT)<input type="datetime-local" name="start" required [(ngModel)]="form.start"></label>
          @if (form.kind === 'EVENT') { <label>Ends (EAT)<input type="datetime-local" name="end" required [(ngModel)]="form.end"></label> }
        }
        <label>Notify<select name="lead" [(ngModel)]="form.lead"><option [ngValue]="0">At the scheduled time</option>
          <option [ngValue]="15">15 minutes before</option><option [ngValue]="1440">1 day before</option></select></label>
        @if (form.kind === 'EVENT') {
          <label>Also notify branch staff (optional)<select multiple name="staff" [(ngModel)]="form.recipients">
            @for (p of people(); track p.id) { <option [value]="p.id">{{ p.name }}</option> }
          </select></label>
        }
      </div>
      <div class="buttons"><button class="primary" [disabled]="busy()">Save</button><button type="button" [disabled]="busy()" (click)="open.set(false)">Close</button></div>
    </form>
  }
  <div class="buttons">
    <button [attr.aria-pressed]="!month()" (click)="view('')">Today &amp; Upcoming</button>
    <button [attr.aria-pressed]="!!month()" (click)="view(month() || today().slice(0,7))">Month</button>
    @if (month()) { <input aria-label="Calendar month" type="month" [ngModel]="month()" (ngModelChange)="view($event)"> }
  </div>
  @if (month()) {
    <div class="month panel">
      @for (w of ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']; track w) { <small>{{w}}</small> }
      @for (d of days(); track $index) {
        @if (d) { <button [attr.aria-label]="d + ', ' + count(d) + ' items'" [attr.aria-pressed]="day() === d" (click)="view(month(), day() === d ? '' : d)">
          {{ +d.slice(-2) }} @if (count(d)) { <b>{{count(d)}}</b> }
        </button> } @else { <span></span> }
      }
    </div>
  }
  @if (error()) { <p class="text-red-600" role="alert">{{ error() }}</p> }
  <section class="panel" aria-live="polite">
    <div class="bar"><h3>{{ focus() ? 'Selected item' : day() || (month() ? 'This month' : 'Overdue and next month') }}</h3>
      @if (focus() || day()) { <button (click)="view(month())">Show all</button> }
    </div>
    @if (loading()) { <p>Loading calendar\u2026</p> } @else {
      @for (i of list(); track i.id) {
        <article><small>{{ i.kind === 'EVENT' ? 'Branch event' : 'Private reminder' }} &middot; {{ i.branch }}
          @if (i.done) { &middot; Done } @else if (overdue(i)) { <strong class="text-red-600"> &middot; Overdue</strong> }
        </small><h4>{{i.title}}</h4>
        <p>{{ i.allDay ? date(i.start) + ' (all day)' : clock.format(timestamp(i.start)) }}
          @if (i.end && !i.allDay) { &ndash; {{ clock.format(timestamp(i.end)) }} }</p>
        <div class="buttons">
          @if (i.mine && !api.branch.viewOnly()) {
            @if (i.kind === 'REMINDER' && !i.done) {
              <button [disabled]="busy()" (click)="act(i,'DONE')">Mark done</button>
              @if (overdue(i) || dueIds().has(i.id)) { <button [disabled]="busy()" (click)="act(i,'SNOOZE')">Snooze 15 min</button> }
            }
            <button [disabled]="busy()" (click)="act(i,'CANCEL')">Cancel item</button>
          }
          @if (dueIds().has(i.id)) { <button [disabled]="busy()" (click)="act(i,'DISMISS')">Dismiss my alert</button> }
        </div></article>
      } @empty { @if (!error()) { <p>No items for this selection.</p> } }
    }
  </section>
</section>
`, styles: ["/* src/app/features/calendar/calendar.page.scss */\n.planner,\n.panel {\n  display: grid;\n  gap: 1rem;\n  min-width: 0;\n}\n.panel {\n  background: var(--cis-surface);\n  border: 1px solid var(--cis-border);\n  padding: 1rem;\n  border-radius: 1rem;\n}\n.bar,\n.buttons {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.6rem;\n}\n.bar {\n  justify-content: space-between;\n}\np,\nsmall {\n  color: var(--cis-muted);\n}\nh3,\nh4,\nlabel {\n  font-weight: 600;\n}\nh4 {\n  overflow-wrap: anywhere;\n}\nbutton,\ninput:not([type=checkbox]),\nselect {\n  border: 1px solid var(--cis-border);\n  border-radius: 0.5rem;\n  background: var(--cis-surface);\n  padding: 0.45rem 0.75rem;\n  color: var(--cis-text);\n}\nbutton.primary,\nbutton[aria-pressed=true] {\n  background: var(--cis-primary);\n  color: white;\n}\nbutton:disabled {\n  opacity: 0.5;\n}\n.fields {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 0.75rem;\n}\nlabel {\n  display: grid;\n  gap: 0.25rem;\n  align-content: start;\n}\n.month {\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  text-align: center;\n  gap: 0.3rem;\n}\n.month button {\n  padding: 0.5rem 0.1rem;\n}\n.month b {\n  border-radius: 1rem;\n  padding: 0 0.3rem;\n  font-size: 0.65rem;\n  color: var(--cis-primary-strong);\n  background: var(--cis-primary-soft);\n}\narticle {\n  border-top: 1px solid var(--cis-border);\n  padding-top: 0.75rem;\n}\narticle .buttons {\n  margin-top: 0.4rem;\n  font-size: 0.875rem;\n}\n/*# sourceMappingURL=calendar.page.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CalendarPage, { className: "CalendarPage", filePath: "app/features/calendar/calendar.page.ts", lineNumber: 15 });
})();
export {
  CalendarPage
};
//# sourceMappingURL=chunk-2SRB6JTL.js.map
