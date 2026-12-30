
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TranslatePipe } from '../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../pipes/money.pipe';
import { ReceiptData, ReceiptPrintService } from '../../services/receipt-print.service';
import { WhatsAppMessage, WhatsappApiService } from '../../services/whatsapp-api.service';
import { ModalComponent } from '../modal/modal.component';

/**
 * Receipt preview dialog: shows the sale receipt exactly as it will be printed,
 * then the user clicks "Print" to send it to the printer.
 */
@Component({
  selector: 'cis-receipt-dialog',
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
            <div class="text-[10px] text-slate-600">{{ l.quantity }} × @if (l.originalPrice && l.originalPrice > l.unitPrice) {<span style="text-decoration: line-through;">{{ l.originalPrice | money }}</span> }{{ l.unitPrice | money }}</div>
            @if ((l.returnedQuantity ?? 0) > 0) {
              <div class="text-[10px] font-bold">↩ RUDISHWA ×{{ l.returnedQuantity }}</div>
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
        <div class="mt-3 text-center text-[10px]">Asante kwa kununua!<br/>Karibu tena — Thank you</div>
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
            {{ sending() ? 'Inatuma…' : (useApi() && status() ? 'Tuma tena' : 'WhatsApp') }}
          </button>
        </div>
        @if (status(); as s) {
          <span class="text-[11px] font-semibold" [class]="s.status === 'FAILED' || s.status === 'SKIPPED' ? 'text-[#B81104] dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'">
            {{ api.statusText(s) }}@if (s.phone) { · +{{ s.phone }} }
          </span>
        }
        @if (phone.trim() && !validPhone()) {
          <span class="text-[11px] font-semibold text-[#B81104] dark:text-red-400">Enter a valid number / Weka namba sahihi</span>
        } @else if (useApi()) {
          <span class="text-[11px] text-slate-500 dark:text-slate-400">Inatumwa moja kwa moja kutoka namba ya biashara. / Sent directly from the business WhatsApp number.</span>
        } @else {
          <span class="text-[11px] text-slate-500 dark:text-slate-400">Opens WhatsApp with the receipt ready — tap Send. / Inafungua WhatsApp na risiti tayari — bonyeza Tuma.</span>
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
})
export class ReceiptDialogComponent {
  private readonly printer = inject(ReceiptPrintService);
  readonly api = inject(WhatsappApiService);

  @Input() open = false;
  @Input() set order(value: ReceiptData | null) {
    this._order = value;
    this.phone = value?.customerPhone?.trim() ?? '';
    this.status.set(null);
    this.api.load();
    if (value?.id != null) this.loadStatus(value.id, true);
  }
  get order(): ReceiptData | null {
    return this._order;
  }
  @Output() close = new EventEmitter<void>();

  private _order: ReceiptData | null = null;
  phone = '';
  readonly status = signal<WhatsAppMessage | null>(null);
  readonly sending = signal(false);

  /** Server-side sending needs the API enabled and a saved sale; otherwise fall back to wa.me. */
  useApi(): boolean {
    return this.api.enabled() && this.order?.id != null;
  }
  validPhone(): boolean {
    return this.printer.whatsappNumber(this.phone) != null;
  }
  sendWhatsapp(): void {
    const order = this.order;
    if (!order || !this.validPhone() || this.sending()) return;
    if (!this.useApi()) {
      this.printer.sendWhatsapp(order, this.phone);
      return;
    }
    this.sending.set(true);
    this.api.sendReceipt(order.id!, this.phone).subscribe({
      next: (r) => { this.sending.set(false); if (this.order === order) this.status.set(r.sendWhatsappReceipt); },
      error: (e: unknown) => {
        this.sending.set(false);
        if (this.order !== order) return;
        this.status.set({ id: '', kind: 'RECEIPT', status: 'FAILED', error: e instanceof Error ? e.message : 'Could not send', createdAt: '' });
      }
    });
  }

  /** The sale-time auto send runs in the background, so check again shortly after opening. */
  private loadStatus(id: string | number, retry: boolean): void {
    const order = this._order;
    this.api.receiptStatus(id).subscribe({
      next: (r) => {
        if (this._order !== order) return;
        this.status.set(r.saleWhatsappReceipt);
        if (!r.saleWhatsappReceipt && retry && this.api.enabled()) setTimeout(() => this.loadStatus(id, false), 4000);
      },
      error: () => {}
    });
  }

  lineTotal(l: { quantity: number; unitPrice: number }): number {
    return Number(l.quantity ?? 0) * Number(l.unitPrice ?? 0);
  }
  gross(o: ReceiptData): number {
    return (o.lines ?? []).reduce((s, l) => s + this.lineTotal(l), 0);
  }
  discount(o: ReceiptData): number {
    return Number(o.discount ?? 0);
  }
  net(o: ReceiptData): number {
    return Math.max(0, this.gross(o) - this.discount(o));
  }
  returned(o: ReceiptData): number {
    return Number(o.returnedValue ?? 0);
  }
  netAfter(o: ReceiptData): number {
    return Math.max(0, this.net(o) - this.returned(o));
  }
  received(o: ReceiptData): number {
    return o.amountReceived == null ? this.netAfter(o) : Number(o.amountReceived);
  }
  change(o: ReceiptData): number {
    return Math.max(0, this.received(o) - this.netAfter(o));
  }
  debt(o: ReceiptData): number {
    return Math.max(0, this.netAfter(o) - this.received(o));
  }
  doPrint(): void {
    if (this.order) this.printer.print(this.order);
  }
}
