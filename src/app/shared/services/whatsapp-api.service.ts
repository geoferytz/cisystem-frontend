import { Injectable, inject, signal } from '@angular/core';
import { GraphqlService } from '../../core/graphql/graphql.service';

export type WhatsAppMessage = {
  id: string;
  kind: 'RECEIPT' | 'DEBT_REMINDER';
  status: 'PENDING' | 'SENT' | 'DELIVERED' | 'READ' | 'FAILED' | 'SKIPPED';
  phone?: string | null;
  error?: string | null;
  createdAt: string;
  updatedAt?: string | null;
};

export type WhatsAppBulkResult = { sent: number; failed: number; skipped: number };

const FIELDS = 'id kind status phone error createdAt updatedAt';

/**
 * WhatsApp Business Cloud API (server-side sending). When the server has it disabled,
 * `enabled()` stays false and callers fall back to opening wa.me links.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappApiService {
  private readonly gql = inject(GraphqlService);
  private loaded = false;

  readonly enabled = signal(false);

  load(): void {
    if (this.loaded) return;
    this.loaded = true;
    this.gql.request<{ whatsappEnabled: boolean }>('query WhatsappEnabled { whatsappEnabled }').subscribe({
      next: (r) => this.enabled.set(!!r.whatsappEnabled),
      error: () => (this.loaded = false)
    });
  }

  receiptStatus(salesOrderId: string | number) {
    return this.gql.request<{ saleWhatsappReceipt: WhatsAppMessage | null }>(
      `query SaleWhatsappReceipt($salesOrderId: ID!) { saleWhatsappReceipt(salesOrderId: $salesOrderId) { ${FIELDS} } }`,
      { salesOrderId: String(salesOrderId) }
    );
  }

  sendReceipt(salesOrderId: string | number, phone: string | null) {
    return this.gql.request<{ sendWhatsappReceipt: WhatsAppMessage }>(
      `mutation SendWhatsappReceipt($salesOrderId: ID!, $phone: String) { sendWhatsappReceipt(salesOrderId: $salesOrderId, phone: $phone) { ${FIELDS} } }`,
      { salesOrderId: String(salesOrderId), phone: phone?.trim() || null }
    );
  }

  sendDebtReminder(customerId: string | number) {
    return this.gql.request<{ sendDebtReminder: WhatsAppMessage }>(
      `mutation SendDebtReminder($customerId: ID!) { sendDebtReminder(customerId: $customerId) { ${FIELDS} } }`,
      { customerId: String(customerId) }
    );
  }

  sendDebtReminders() {
    return this.gql.request<{ sendDebtReminders: WhatsAppBulkResult }>(
      'mutation SendDebtReminders { sendDebtReminders { sent failed skipped } }'
    );
  }

  /** Bilingual, human-readable status for a message. */
  statusText(m: WhatsAppMessage | null): string {
    if (!m) return '';
    switch (m.status) {
      case 'PENDING': return 'Inatumwa… / Sending…';
      case 'SENT': return 'Imetumwa ✓ / Sent ✓';
      case 'DELIVERED': return 'Imemfikia ✓✓ / Delivered ✓✓';
      case 'READ': return 'Ameisoma ✓✓ / Read ✓✓';
      case 'SKIPPED': return `Haikutumwa / Not sent: ${m.error || 'no number'}`;
      case 'FAILED': return `Imeshindwa / Failed: ${m.error || 'unknown error'}`;
    }
  }
}
