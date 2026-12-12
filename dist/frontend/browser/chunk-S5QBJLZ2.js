import {
  GraphqlService,
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-YVWVIYO4.js";

// src/app/shared/services/receipt-print.service.ts
var ReceiptPrintService = class _ReceiptPrintService {
  esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  money(v) {
    return "TSH " + Math.round(v).toLocaleString("en-US");
  }
  totals(order) {
    const lines = order.lines ?? [];
    const gross = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
    const discount = Number(order.discount ?? 0);
    const net = Math.max(0, gross - discount);
    const returned = Number(order.returnedValue ?? 0);
    const netAfterReturns = Math.max(0, net - returned);
    const received = order.amountReceived == null ? netAfterReturns : Number(order.amountReceived);
    const debt = Math.max(0, netAfterReturns - received);
    const change = Math.max(0, received - netAfterReturns);
    const date = new Date(order.soldAt);
    const dateStr = isNaN(date.getTime()) ? order.soldAt : date.toLocaleString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    return { lines, gross, discount, net, returned, netAfterReturns, received, debt, change, dateStr };
  }
  /**
   * Normalizes a phone number to WhatsApp's international digits-only format.
   * Tanzanian local numbers (0712…, 712…) get the 255 prefix. Returns null if invalid.
   */
  whatsappNumber(raw) {
    let d = String(raw ?? "").replace(/\D/g, "");
    if (d.startsWith("00"))
      d = d.slice(2);
    if (d.length === 10 && d.startsWith("0"))
      d = "255" + d.slice(1);
    else if (d.length === 9 && /^[67]/.test(d))
      d = "255" + d;
    return d.length >= 10 && d.length <= 15 ? d : null;
  }
  /** Plain-text bilingual receipt formatted for WhatsApp (*bold*, _italic_). */
  whatsappText(order) {
    const t = this.totals(order);
    const hr = "------------------------------";
    const out = ["*GYLA COSMETICS*", "_Your Beauty, Our Duty_", "*SALES RECEIPT / RISITI*", "", `Date / Tarehe: ${t.dateStr}`];
    if (order.referenceNumber)
      out.push(`Ref / Kumbukumbu: ${order.referenceNumber}`);
    if (order.customer)
      out.push(`Customer / Mteja: ${order.customer}`);
    if (order.soldBy)
      out.push(`Cashier / Muuzaji: ${order.soldBy}`);
    if (order.paymentMethod)
      out.push(`Payment / Malipo: ${order.paymentMethod}`);
    out.push(hr);
    for (const l of t.lines) {
      out.push(l.productName, `  ${l.quantity} \xD7 ${this.money(l.unitPrice)} = ${this.money(l.quantity * l.unitPrice)}`);
      if ((l.returnedQuantity ?? 0) > 0)
        out.push(`  \u21A9 Returned / Rudishwa \xD7${l.returnedQuantity}`);
    }
    out.push(hr, `Subtotal / Jumla ndogo: ${this.money(t.gross)}`);
    if (t.discount > 0)
      out.push(`Discount / Punguzo: -${this.money(t.discount)}`);
    out.push(`*TOTAL / JUMLA: ${this.money(t.net)}*`);
    if (t.returned > 0)
      out.push(`Returns / Marejesho: -${this.money(t.returned)}`, `Net / Iliyobaki: ${this.money(t.netAfterReturns)}`);
    out.push(`Paid / Amelipa: ${this.money(t.received)}`);
    if (t.change > 0)
      out.push(`Change / Chenji: ${this.money(t.change)}`);
    if (t.debt > 0)
      out.push(`*DEBT / DENI: ${this.money(t.debt)}*`);
    out.push(hr, "Asante kwa kununua! Karibu tena.", "Thank you for shopping with us!");
    return out.join("\n");
  }
  /** Bilingual debt reminder listing every unpaid sale and the total owed. */
  debtReminderText(customerName, unpaid) {
    const total = unpaid.reduce((s, l) => s + l.balance, 0);
    const out = [
      "*GYLA COSMETICS*",
      `Habari ${customerName} / Hello ${customerName},`,
      "",
      `Hii ni kumbukumbu ya deni lako: *${this.money(total)}*`,
      `This is a reminder of your outstanding balance: *${this.money(total)}*`,
      "",
      "Unpaid sales / Mauzo yasiyolipwa:"
    ];
    for (const l of unpaid) {
      const d = new Date(l.soldAt);
      const date = isNaN(d.getTime()) ? l.soldAt : d.toLocaleDateString("en-GB");
      out.push(`\u2022 ${l.reference} (${date}): ${this.money(l.balance)}`);
    }
    out.push("", `*TOTAL / JUMLA: ${this.money(total)}*`, "", "Tafadhali lipa mapema iwezekanavyo. Asante!", "Please pay at your earliest convenience. Thank you!");
    return out.join("\n");
  }
  /** Opens WhatsApp (app or WhatsApp Web) with `text` pre-filled for the given number. */
  openWhatsapp(phone, text) {
    const number = this.whatsappNumber(phone);
    if (!number)
      return false;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    return true;
  }
  sendWhatsapp(order, phone) {
    return this.openWhatsapp(phone, this.whatsappText(order));
  }
  /**
   * Opens a small 80mm-style receipt window and triggers the browser print dialog.
   * Works for a fresh counter sale or any stored sales order.
   */
  print(order) {
    const { lines, gross, discount, net, returned, netAfterReturns, received, debt, change, dateStr } = this.totals(order);
    const lineRows = lines.map((l) => {
      const total = l.quantity * l.unitPrice;
      const ret = (l.returnedQuantity ?? 0) > 0 ? `<div class="ret">\u21A9 RUDISHWA \xD7${l.returnedQuantity}</div>` : "";
      return `<tr>
        <td class="name"><div>${this.esc(l.productName)}</div><div class="muted">${l.quantity} \xD7 ${this.money(l.unitPrice)}</div>${ret}</td>
        <td class="amt">${this.money(total)}</td>
      </tr>`;
    }).join("");
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Receipt ${this.esc(order.referenceNumber ?? "")}</title>
<style>
  @page { size: 80mm auto; margin: 4mm; }
  * { box-sizing: border-box; margin: 0; }
  body { font-family: 'Courier New', monospace; font-size: 12px; color: #000; width: 72mm; margin: 0 auto; }
  .center { text-align: center; }
  .brand { font-size: 16px; font-weight: bold; letter-spacing: .5px; }
  .tag { font-size: 10px; font-style: italic; }
  .title { font-size: 12px; font-weight: bold; margin-top: 6px; border-top: 1px dashed #000; border-bottom: 1px dashed #000; padding: 4px 0; }
  table { width: 100%; border-collapse: collapse; }
  .meta td { font-size: 11px; padding: 1px 0; }
  .meta td:last-child { text-align: right; }
  .items td { padding: 3px 0; border-bottom: 1px dotted #ccc; vertical-align: top; }
  .name .muted { font-size: 10px; color: #444; }
  .name .ret { font-size: 10px; color: #000; font-weight: bold; }
  .amt { text-align: right; white-space: nowrap; }
  .totals td { padding: 1px 0; font-size: 11px; }
  .totals td:last-child { text-align: right; white-space: nowrap; }
  .grand td { font-size: 14px; font-weight: bold; border-top: 1px dashed #000; border-bottom: 1px dashed #000; padding: 4px 0; }
  .foot { margin-top: 8px; font-size: 10px; text-align: center; }
  .hr { border-top: 1px dashed #000; margin: 6px 0; }
</style></head><body>
  <div class="center brand">GYLA COSMETICS</div>
  <div class="center tag">Your Beauty, Our Duty</div>
  <div class="center title">SALES RECEIPT / RISITI</div>
  <table class="meta">
    <tr><td>Date / Tarehe</td><td>${this.esc(dateStr)}</td></tr>
    ${order.referenceNumber ? `<tr><td>Ref / Kumbukumbu</td><td>${this.esc(order.referenceNumber)}</td></tr>` : ""}
    ${order.customer ? `<tr><td>Customer / Mteja</td><td>${this.esc(order.customer)}</td></tr>` : ""}
    ${order.soldBy ? `<tr><td>Cashier / Muuzaji</td><td>${this.esc(order.soldBy)}</td></tr>` : ""}
    ${order.paymentMethod ? `<tr><td>Payment / Malipo</td><td>${this.esc(order.paymentMethod)}</td></tr>` : ""}
  </table>
  <div class="hr"></div>
  <table class="items">${lineRows}</table>
  <div class="hr"></div>
  <table class="totals">
    <tr><td>Subtotal / Jumla ndogo</td><td>${this.money(gross)}</td></tr>
    ${discount > 0 ? `<tr><td>Discount / Punguzo</td><td>-${this.money(discount)}</td></tr>` : ""}
    <tr class="grand"><td>TOTAL / JUMLA</td><td>${this.money(net)}</td></tr>
    ${returned > 0 ? `<tr><td>Returns / Marejesho</td><td>-${this.money(returned)}</td></tr><tr><td>Net / Iliyobaki</td><td>${this.money(netAfterReturns)}</td></tr>` : ""}
    <tr><td>Paid / Amelipa</td><td>${this.money(received)}</td></tr>
    ${change > 0 ? `<tr><td>Change / Chenji</td><td>${this.money(change)}</td></tr>` : ""}
    ${debt > 0 ? `<tr><td><b>DEBT / DENI</b></td><td><b>${this.money(debt)}</b></td></tr>` : ""}
  </table>
  <div class="foot">Asante kwa kununua!<br/>Karibu tena \u2014 Thank you</div>
  <script>window.onload = function(){ window.print(); }<\/script>
</body></html>`;
    const win = window.open("", "_blank", "width=380,height=600");
    if (!win)
      return;
    win.document.write(html);
    win.document.close();
  }
  static \u0275fac = function ReceiptPrintService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReceiptPrintService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReceiptPrintService, factory: _ReceiptPrintService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReceiptPrintService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/shared/services/whatsapp-api.service.ts
var FIELDS = "id kind status phone error createdAt updatedAt";
var WhatsappApiService = class _WhatsappApiService {
  gql = inject(GraphqlService);
  loaded = false;
  enabled = signal(false, ...ngDevMode ? [{ debugName: "enabled" }] : []);
  load() {
    if (this.loaded)
      return;
    this.loaded = true;
    this.gql.request("query WhatsappEnabled { whatsappEnabled }").subscribe({
      next: (r) => this.enabled.set(!!r.whatsappEnabled),
      error: () => this.loaded = false
    });
  }
  receiptStatus(salesOrderId) {
    return this.gql.request(`query SaleWhatsappReceipt($salesOrderId: ID!) { saleWhatsappReceipt(salesOrderId: $salesOrderId) { ${FIELDS} } }`, { salesOrderId: String(salesOrderId) });
  }
  sendReceipt(salesOrderId, phone) {
    return this.gql.request(`mutation SendWhatsappReceipt($salesOrderId: ID!, $phone: String) { sendWhatsappReceipt(salesOrderId: $salesOrderId, phone: $phone) { ${FIELDS} } }`, { salesOrderId: String(salesOrderId), phone: phone?.trim() || null });
  }
  sendDebtReminder(customerId) {
    return this.gql.request(`mutation SendDebtReminder($customerId: ID!) { sendDebtReminder(customerId: $customerId) { ${FIELDS} } }`, { customerId: String(customerId) });
  }
  sendDebtReminders() {
    return this.gql.request("mutation SendDebtReminders { sendDebtReminders { sent failed skipped } }");
  }
  /** Bilingual, human-readable status for a message. */
  statusText(m) {
    if (!m)
      return "";
    switch (m.status) {
      case "PENDING":
        return "Inatumwa\u2026 / Sending\u2026";
      case "SENT":
        return "Imetumwa \u2713 / Sent \u2713";
      case "DELIVERED":
        return "Imemfikia \u2713\u2713 / Delivered \u2713\u2713";
      case "READ":
        return "Ameisoma \u2713\u2713 / Read \u2713\u2713";
      case "SKIPPED":
        return `Haikutumwa / Not sent: ${m.error || "no number"}`;
      case "FAILED":
        return `Imeshindwa / Failed: ${m.error || "unknown error"}`;
    }
  }
  static \u0275fac = function WhatsappApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WhatsappApiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WhatsappApiService, factory: _WhatsappApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WhatsappApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ReceiptPrintService,
  WhatsappApiService
};
//# sourceMappingURL=chunk-S5QBJLZ2.js.map
