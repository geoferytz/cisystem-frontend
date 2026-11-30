import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CalendarItem, CalendarService, calendarDate, calendarFields } from '../../shared/services/calendar.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { StickyNotesComponent } from './sticky-notes.component';

@Component({
  standalone: true,
  imports: [FormsModule, TranslatePipe, StickyNotesComponent],
  templateUrl: './calendar.page.html',
  styleUrl: './calendar.page.scss'
})
export class CalendarPage {
  readonly api = inject(CalendarService);
  private readonly destroy = inject(DestroyRef);
  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly admin = computed(() => this.api.branch.me()?.roles?.includes('ADMIN') === true);
  readonly month = signal('');
  readonly day = signal('');
  readonly focus = signal('');
  readonly entries = signal<CalendarItem[]>([]);
  readonly people = signal<{id: string; name: string}[]>([]);
  readonly refresh = signal(0);
  readonly loading = signal(true);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly open = signal(false);
  readonly today = () => calendarDate(new Date());
  readonly date = calendarDate;
  readonly timestamp = Date.parse;
  readonly defaults = () => ({
    kind: 'REMINDER' as CalendarItem['kind'], title: '', start: '', end: '',
    date: this.day() || this.today(), allDay: false, lead: 0, recipients: [] as string[]
  });
  form = this.defaults();
  readonly days = computed(() => {
    if (!this.month()) return [];
    const [y, m] = this.month().split('-').map(Number);
    const before = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
    return [...Array<string>(before).fill(''), ...Array.from({length: new Date(Date.UTC(y, m, 0)).getUTCDate()},
      (_, i) => `${this.month()}-${String(i + 1).padStart(2,'0')}`)];
  });
  readonly list = computed(() => this.entries().filter(i =>
    this.focus() ? i.id === this.focus() : !this.day() || this.onDay(i, this.day())));
  readonly dueIds = computed(() => new Set(this.api.alerts().map(i => i.id)));
  readonly clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Dar_es_Salaam', dateStyle: 'medium', timeStyle: 'short'
  });

  constructor() {
    effect(() => {
      const q = this.params();
      this.month.set(/^\d{4}-(0[1-9]|1[0-2])$/.test(q?.get('month') ?? '') ? q!.get('month')! : '');
      this.focus.set(q?.get('item') || '');
      this.day.set('');
    });
    effect(cleanup => {
      if (!this.api.branch.loaded()) return;
      const branch = this.api.branch.effective();
      const month = this.month() || null;
      this.refresh();
      this.loading.set(true);
      this.error.set('');
      this.entries.set([]);
      const sub = this.api.gql.request<{calendarItems: CalendarItem[]}>(
        `query($branch:String,$month:String){calendarItems(branch:$branch,month:$month){${calendarFields}}}`, {branch, month}
      ).subscribe({
        next: r => { this.entries.set(r.calendarItems); this.loading.set(false); },
        error: e => { this.error.set(e.message); this.loading.set(false); }
      });
      cleanup(() => sub.unsubscribe());
    });
    effect(cleanup => {
      this.people.set([]);
      if (!this.admin() || !this.open()) return;
      const sub = this.api.gql.request<{calendarInvitees:{id:string;name:string}[]}>(
        `query($branch:String){calendarInvitees(branch:$branch){id name}}`, {branch:this.api.branch.writeBranch()}
      ).subscribe({next:r => this.people.set(r.calendarInvitees), error:e => this.error.set(e.message)});
      cleanup(() => sub.unsubscribe());
    });
  }

  onDay(item: CalendarItem, day: string) {
    return calendarDate(item.start) <= day && day <= calendarDate(item.end ? new Date(Date.parse(item.end) - 1) : item.start);
  }
  count(day: string) { return this.entries().filter(i => this.onDay(i, day)).length; }
  overdue(i: CalendarItem) { return i.kind === 'REMINDER' && !i.done && Date.parse(i.start) < Date.now(); }
  view(month: string, day = '') { this.month.set(month); this.day.set(day); this.focus.set(''); }
  add() {
    this.form = this.defaults();
    this.form.start = this.form.date + 'T09:00';
    this.form.end = this.form.date + 'T10:00';
    this.open.set(true);
    this.error.set('');
  }
  save() {
    if (this.busy()) return;
    const f = this.form, event = f.kind === 'EVENT', allDay = event && f.allDay;
    const instant = (local: string) => new Date(local + '+03:00');
    const start = instant(allDay ? f.date + 'T00:00' : f.start);
    const end = event ? (allDay ? new Date(+start + 86400000) : instant(f.end)) : null;
    if (!f.title.trim() || !Number.isFinite(+start) || (end && !(+end > +start))) {
      this.error.set('Enter a title and valid times. The end must be after the start.'); return;
    }
    this.busy.set(true);
    this.api.gql.request(`mutation($input:CalendarInput!){addCalendarItem(input:$input){id}}`, {input:{
      kind:f.kind, title:f.title, branch:this.api.branch.writeBranch(), start:start.toISOString(), end:end?.toISOString(),
      leadMinutes:f.lead, allDay, recipients:event ? f.recipients : []
    }}).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next:() => { this.open.set(false); this.view(calendarDate(start).slice(0,7), calendarDate(start)); this.updated(); },
      error:e => { this.error.set(e.message); this.busy.set(false); }
    });
  }
  act(item: CalendarItem, action: string) {
    if (this.busy() || (action === 'CANCEL' && !window.confirm(`Cancel "${item.title}"?`))) return;
    this.busy.set(true);
    this.api.gql.request(`mutation($id:ID!,$action:CalendarAction!){calendarAction(id:$id,action:$action)}`,
      {id:item.id, action}).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next:() => { this.focus.set(''); this.updated(); },
      error:e => { this.error.set(e.message); this.busy.set(false); }
    });
  }
  private updated() { this.busy.set(false); this.refresh.update(v => v + 1); this.api.refreshAlerts(); }
}
