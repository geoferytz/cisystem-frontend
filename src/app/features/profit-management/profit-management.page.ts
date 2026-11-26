import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { GraphqlService } from '../../core/graphql/graphql.service';
import { BranchContext } from '../../shared/services/branch-context.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { PagerComponent } from '../../shared/ui/pager/pager.component';

type DailySalesRow = {
  date: string;
  totalSalesAmount: number;
  totalCostAmount: number;
  totalProfitAmount: number;
};

type SalesDailyReportsQueryResult = {
  salesDailyReports: DailySalesRow[];
};

type Expense = {
  id: string;
  date: string;
  amount: number;
  paymentMethod?: string | null;
  category: { id: string; name: string; active: boolean };
};

type ExpensesQueryResult = {
  expenses: Expense[];
};

type PaymentOrder = {
  soldAt: string;
  paymentMethod?: string | null;
  amountReceived?: number | null;
  discount?: number | null;
  lines: { quantity: number; unitPrice: number }[];
};

type PaymentOrdersQueryResult = {
  salesOrders: PaymentOrder[];
};

type PaymentMethodRow = {
  method: string;
  label: string;
  sales: number;
  received: number;
  expenses: number;
  expected: number;
};

type ProfitMode = 'DAY' | 'MONTH' | 'YEAR';

type ProfitRow = {
  label: string;
  from: string;
  to: string;
  sales: number;
  grossProfit: number;
  expenses: number;
  netProfit: number;
};

@Component({
  selector: 'cis-profit-management-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MoneyPipe, TranslatePipe, PagerComponent],
  templateUrl: './profit-management.page.html',
  styleUrl: './profit-management.page.scss'
})
export class ProfitManagementPage {
  loading = signal(false);
  error = signal<string | null>(null);

  private readonly gql = inject(GraphqlService);
  private readonly branchCtx = inject(BranchContext);
  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    mode: ['DAY' as ProfitMode, [Validators.required]],
    date: [new Date().toISOString().slice(0, 10), [Validators.required]],
    month: [String(new Date().getMonth() + 1).padStart(2, '0'), [Validators.required]],
    year: [String(new Date().getFullYear()), [Validators.required]]
  });

  rows = signal<ProfitRow[]>([]);
  paymentRows = signal<PaymentMethodRow[]>([]);
  paymentTotals = computed(() => this.paymentRows().reduce(
    (t, r) => ({
      sales: t.sales + r.sales,
      received: t.received + r.received,
      expenses: t.expenses + r.expenses,
      expected: t.expected + r.expected
    }),
    { sales: 0, received: 0, expenses: 0, expected: 0 }
  ));
  pageSize = signal(10);
  pageIndex = signal(0);
  displayedRows = computed(() => {
    const size = this.pageSize();
    const start = this.pageIndex() * size;
    return this.rows().slice(start, start + size);
  });

  totalSales = computed(() => this.rows().reduce((s, r) => s + Number(r.sales ?? 0), 0));
  totalGrossProfit = computed(() => this.rows().reduce((s, r) => s + Number(r.grossProfit ?? 0), 0));
  totalExpenses = computed(() => this.rows().reduce((s, r) => s + Number(r.expenses ?? 0), 0));
  totalNetProfit = computed(() => this.rows().reduce((s, r) => s + Number(r.netProfit ?? 0), 0));

  netProfitIsPositive = computed(() => this.totalNetProfit() >= 0);

  constructor() {
    this.load();
  }

  private daysInMonth(year: number, month1to12: number): number {
    return new Date(year, month1to12, 0).getDate();
  }

  private pad2(n: number): string {
    return String(n).padStart(2, '0');
  }

  private buildMonthRows(year: number, month1to12: number): ProfitRow[] {
    const days = this.daysInMonth(year, month1to12);
    const m = this.pad2(month1to12);
    return Array.from({ length: days }).map((_, idx) => {
      const day = idx + 1;
      const d = this.pad2(day);
      const date = `${year}-${m}-${d}`;
      return { label: date, from: date, to: date, sales: 0, grossProfit: 0, expenses: 0, netProfit: 0 };
    });
  }

  private buildYearRows(year: number): ProfitRow[] {
    return Array.from({ length: 12 }).map((_, idx) => {
      const month = idx + 1;
      const m = this.pad2(month);
      const from = `${year}-${m}-01`;
      const to = `${year}-${m}-${this.pad2(this.daysInMonth(year, month))}`;
      return { label: `${year}-${m}`, from, to, sales: 0, grossProfit: 0, expenses: 0, netProfit: 0 };
    });
  }

  private selectedRange(): { from: string; to: string; mode: ProfitMode; rows: ProfitRow[] } | null {
    const raw = this.form.getRawValue();
    const mode = (raw.mode ?? 'DAY') as ProfitMode;

    if (mode === 'DAY') {
      const date = String(raw.date ?? '').trim();
      if (!date) return null;
      return {
        from: date,
        to: date,
        mode,
        rows: [{ label: date, from: date, to: date, sales: 0, grossProfit: 0, expenses: 0, netProfit: 0 }]
      };
    }

    const year = Number(raw.year ?? '');
    if (!year) return null;

    if (mode === 'MONTH') {
      const month = Number(raw.month ?? '');
      if (!month || month < 1 || month > 12) return null;
      const rows = this.buildMonthRows(year, month);
      return { from: rows[0].from, to: rows[rows.length - 1].to, mode, rows };
    }

    const rows = this.buildYearRows(year);
    return { from: rows[0].from, to: rows[rows.length - 1].to, mode, rows };
  }

  private static readonly METHOD_LABELS: Record<string, string> = {
    CASH: 'Cash',
    'M-PESA': 'M-Pesa',
    AIRTEL_MONEY: 'Airtel Money',
    TIGO_PESA: 'Tigo-Pesa',
    CARD: 'Card',
    BANK: 'Bank',
    OTHER: 'Other'
  };

  private static readonly METHOD_ORDER = ['CASH', 'M-PESA', 'AIRTEL_MONEY', 'TIGO_PESA', 'CARD', 'BANK', 'OTHER'];

  /** Legacy/alternate spellings saved before the method lists were unified. */
  private static readonly METHOD_ALIASES: Record<string, string> = {
    MPESA: 'M-PESA',
    AIRTEL: 'AIRTEL_MONEY',
    AIRTELMONEY: 'AIRTEL_MONEY',
    TIGO: 'TIGO_PESA',
    TIGOPESA: 'TIGO_PESA'
  };

  private methodLabel(method: string): string {
    return ProfitManagementPage.METHOD_LABELS[method] ?? method;
  }

  private normalizeMethod(m: string | null | undefined): string {
    const raw = (m || 'OTHER').toUpperCase();
    return ProfitManagementPage.METHOD_ALIASES[raw.replace(/[-_\s]/g, '')] ?? raw;
  }

  /** Sales received and expenses paid per payment channel within the range; expected = received - expenses. */
  private buildPaymentRows(orders: PaymentOrder[], expenses: Expense[], from: string, to: string): PaymentMethodRow[] {
    const map = new Map<string, PaymentMethodRow>();
    const row = (m: string) => {
      let r = map.get(m);
      if (!r) {
        r = { method: m, label: this.methodLabel(m), sales: 0, received: 0, expenses: 0, expected: 0 };
        map.set(m, r);
      }
      return r;
    };

    for (const o of orders) {
      const d = (o.soldAt ?? '').slice(0, 10);
      if (d < from || d > to) continue;
      const gross = (o.lines ?? []).reduce((s, l) => s + Number(l.quantity ?? 0) * Number(l.unitPrice ?? 0), 0);
      const net = Math.max(0, gross - Number(o.discount ?? 0));
      const received = o.amountReceived == null ? net : Math.min(Number(o.amountReceived), net);
      const r = row(this.normalizeMethod(o.paymentMethod));
      r.sales += net;
      r.received += received;
    }

    for (const e of expenses) {
      const d = (e.date ?? '').slice(0, 10);
      if (d < from || d > to) continue;
      row(this.normalizeMethod(e.paymentMethod)).expenses += Number(e.amount ?? 0);
    }

    const order = ProfitManagementPage.METHOD_ORDER;
    return [...map.values()]
      .map(r => ({ ...r, expected: r.received - r.expenses }))
      .sort((a, b) => {
        const ia = order.indexOf(a.method), ib = order.indexOf(b.method);
        if (ia === -1 && ib === -1) return a.method.localeCompare(b.method);
        return (ia === -1 ? order.length : ia) - (ib === -1 ? order.length : ib);
      });
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.pageIndex.set(0);

    const range = this.selectedRange();
    if (!range) {
      this.rows.set([]);
      this.loading.set(false);
      return;
    }

    const qReport = `query SalesDailyReports($from: String!, $to: String!, $branch: String) {
      salesDailyReports(from: $from, to: $to, branch: $branch) {
        date
        totalSalesAmount
        totalCostAmount
        totalProfitAmount
      }
    }`;

    const qExpenses = `query Expenses($filter: ExpenseFilter) {
      expenses(filter: $filter) {
        id
        date
        amount
        paymentMethod
        category { id name active }
      }
    }`;

    const qOrders = `query SalesOrders($branch: String) {
      salesOrders(branch: $branch) {
        soldAt
        paymentMethod
        amountReceived
        discount
        lines { quantity unitPrice }
      }
    }`;

    forkJoin({
      report: this.gql.request<SalesDailyReportsQueryResult>(qReport, { from: range.from, to: range.to, branch: this.branchCtx.effective() }),
      expenses: this.gql.request<ExpensesQueryResult>(qExpenses, { filter: { from: range.from, to: range.to, branch: this.branchCtx.effective() } }),
      orders: this.gql.request<PaymentOrdersQueryResult>(qOrders, { branch: this.branchCtx.effective() })
    }).subscribe({
      next: ({ report, expenses, orders }) => {
        const salesByDate = new Map<string, DailySalesRow>();
        for (const r of report?.salesDailyReports ?? []) {
          salesByDate.set(String(r.date), r);
        }
        const expList = expenses?.expenses ?? [];

        const mapped = range.rows.map((row) => {
          const inRange = (d: string) => d >= row.from && d <= row.to;
          const sales = (report?.salesDailyReports ?? []).filter((r) => inRange(String(r.date)));
          const salesTotal = sales.reduce((s, r) => s + Number(r.totalSalesAmount ?? 0), 0);
          const gross = sales.reduce((s, r) => s + Number(r.totalProfitAmount ?? 0), 0);
          const expTotal = expList
            .filter((e) => inRange(String(e.date ?? '')))
            .reduce((s, e) => s + Number(e.amount ?? 0), 0);
          return { ...row, sales: salesTotal, grossProfit: gross, expenses: expTotal, netProfit: gross - expTotal };
        });

        this.rows.set(mapped);
        this.paymentRows.set(this.buildPaymentRows(orders?.salesOrders ?? [], expList, range.from, range.to));
        this.loading.set(false);
      },
      error: (e: unknown) => {
        this.error.set(e instanceof Error ? e.message : 'Failed to load profit');
        this.loading.set(false);
      }
    });
  }
}
