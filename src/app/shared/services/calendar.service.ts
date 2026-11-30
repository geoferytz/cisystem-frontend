import { Injectable, effect, inject, signal } from '@angular/core';
import { EMPTY, Subject, catchError, merge, switchMap, timer } from 'rxjs';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { BranchContext } from './branch-context.service';

export interface CalendarItem {
  id: string;
  title: string;
  kind: 'REMINDER' | 'EVENT';
  branch: string;
  start: string;
  end: string | null;
  allDay: boolean;
  done: boolean;
  mine: boolean;
}

export const calendarFields = 'id title kind branch start end allDay done mine';
const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Dar_es_Salaam', year: 'numeric', month: '2-digit', day: '2-digit'
});
export function calendarDate(value: string | Date): string {
  const parts = dateFormatter.formatToParts(new Date(value));
  return ['year', 'month', 'day'].map(key => parts.find(p => p.type === key)?.value).join('-');
}

@Injectable()
export class CalendarService {
  readonly gql = inject(GraphqlService);
  readonly branch = inject(BranchContext);
  readonly alerts = signal<CalendarItem[]>([]);
  private readonly refresh = new Subject<void>();

  constructor() {
    effect(onCleanup => {
      if (!this.branch.loaded()) return;
      const branch = this.branch.effective();
      this.alerts.set([]);
      const sub = merge(timer(0, 60000), this.refresh).pipe(switchMap(() =>
        this.gql.request<{calendarAlerts: CalendarItem[]}>(
          `query($branch:String){calendarAlerts(branch:$branch){${calendarFields}}}`, {branch}
        ).pipe(catchError(() => EMPTY))
      )).subscribe(res => this.alerts.set(res.calendarAlerts));
      onCleanup(() => sub.unsubscribe());
    });
  }

  refreshAlerts() { this.refresh.next(); }
}
