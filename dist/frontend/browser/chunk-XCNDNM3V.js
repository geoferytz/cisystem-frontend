import{Qc as I,R as m,W as f,ja as $}from"./chunk-VH4WZRTT.js";var R=class o{esc(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}money(t){return"TSH "+Math.round(t).toLocaleString("en-US")}totals(t){let e=t.lines??[],i=e.reduce((b,u)=>b+u.quantity*u.unitPrice,0),n=Number(t.discount??0),s=Math.max(0,i-n),a=Number(t.returnedValue??0),r=Math.max(0,s-a),l=t.amountReceived==null?r:Number(t.amountReceived),p=Math.max(0,r-l),c=Math.max(0,l-r),h=new Date(t.soldAt),g=isNaN(h.getTime())?t.soldAt:h.toLocaleString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});return{lines:e,gross:i,discount:n,net:s,returned:a,netAfterReturns:r,received:l,debt:p,change:c,dateStr:g}}whatsappNumber(t){let e=String(t??"").replace(/\D/g,"");return e.startsWith("00")&&(e=e.slice(2)),e.length===10&&e.startsWith("0")?e="255"+e.slice(1):e.length===9&&/^[67]/.test(e)&&(e="255"+e),e.length>=10&&e.length<=15?e:null}whatsappText(t){let e=this.totals(t),i="------------------------------",n=["*GYLA COSMETICS*","_Your Beauty, Our Duty_","*SALES RECEIPT / RISITI*","",`Date / Tarehe: ${e.dateStr}`];t.referenceNumber&&n.push(`Ref / Kumbukumbu: ${t.referenceNumber}`),t.customer&&n.push(`Customer / Mteja: ${t.customer}`),t.soldBy&&n.push(`Cashier / Muuzaji: ${t.soldBy}`),t.paymentMethod&&n.push(`Payment / Malipo: ${t.paymentMethod}`),n.push(i);for(let s of e.lines)n.push(s.productName,`  ${s.quantity} \xD7 ${this.money(s.unitPrice)} = ${this.money(s.quantity*s.unitPrice)}`),(s.returnedQuantity??0)>0&&n.push(`  \u21A9 Returned / Rudishwa \xD7${s.returnedQuantity}`);return n.push(i,`Subtotal / Jumla ndogo: ${this.money(e.gross)}`),e.discount>0&&n.push(`Discount / Punguzo: -${this.money(e.discount)}`),n.push(`*TOTAL / JUMLA: ${this.money(e.net)}*`),e.returned>0&&n.push(`Returns / Marejesho: -${this.money(e.returned)}`,`Net / Iliyobaki: ${this.money(e.netAfterReturns)}`),n.push(`Paid / Amelipa: ${this.money(e.received)}`),e.change>0&&n.push(`Change / Chenji: ${this.money(e.change)}`),e.debt>0&&n.push(`*DEBT / DENI: ${this.money(e.debt)}*`),n.push(i,"Asante kwa kununua! Karibu tena.","Thank you for shopping with us!"),n.join(`
`)}debtReminderText(t,e){let i=e.reduce((s,a)=>s+a.balance,0),n=["*GYLA COSMETICS*",`Habari ${t} / Hello ${t},`,"",`Hii ni kumbukumbu ya deni lako: *${this.money(i)}*`,`This is a reminder of your outstanding balance: *${this.money(i)}*`,"","Unpaid sales / Mauzo yasiyolipwa:"];for(let s of e){let a=new Date(s.soldAt),r=isNaN(a.getTime())?s.soldAt:a.toLocaleDateString("en-GB");n.push(`\u2022 ${s.reference} (${r}): ${this.money(s.balance)}`)}return n.push("",`*TOTAL / JUMLA: ${this.money(i)}*`,"","Tafadhali lipa mapema iwezekanavyo. Asante!","Please pay at your earliest convenience. Thank you!"),n.join(`
`)}openWhatsapp(t,e){let i=this.whatsappNumber(t);return i?(window.open(`https://wa.me/${i}?text=${encodeURIComponent(e)}`,"_blank","noopener"),!0):!1}sendWhatsapp(t,e){return this.openWhatsapp(e,this.whatsappText(t))}print(t){let{lines:e,gross:i,discount:n,net:s,returned:a,netAfterReturns:r,received:l,debt:p,change:c,dateStr:h}=this.totals(t),g=e.map(d=>{let x=d.quantity*d.unitPrice,w=(d.returnedQuantity??0)>0?`<div class="ret">\u21A9 RUDISHWA \xD7${d.returnedQuantity}</div>`:"";return`<tr>
        <td class="name"><div>${this.esc(d.productName)}</div><div class="muted">${d.quantity} \xD7 ${this.money(d.unitPrice)}</div>${w}</td>
        <td class="amt">${this.money(x)}</td>
      </tr>`}).join(""),b=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Receipt ${this.esc(t.referenceNumber??"")}</title>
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
    <tr><td>Date / Tarehe</td><td>${this.esc(h)}</td></tr>
    ${t.referenceNumber?`<tr><td>Ref / Kumbukumbu</td><td>${this.esc(t.referenceNumber)}</td></tr>`:""}
    ${t.customer?`<tr><td>Customer / Mteja</td><td>${this.esc(t.customer)}</td></tr>`:""}
    ${t.soldBy?`<tr><td>Cashier / Muuzaji</td><td>${this.esc(t.soldBy)}</td></tr>`:""}
    ${t.paymentMethod?`<tr><td>Payment / Malipo</td><td>${this.esc(t.paymentMethod)}</td></tr>`:""}
  </table>
  <div class="hr"></div>
  <table class="items">${g}</table>
  <div class="hr"></div>
  <table class="totals">
    <tr><td>Subtotal / Jumla ndogo</td><td>${this.money(i)}</td></tr>
    ${n>0?`<tr><td>Discount / Punguzo</td><td>-${this.money(n)}</td></tr>`:""}
    <tr class="grand"><td>TOTAL / JUMLA</td><td>${this.money(s)}</td></tr>
    ${a>0?`<tr><td>Returns / Marejesho</td><td>-${this.money(a)}</td></tr><tr><td>Net / Iliyobaki</td><td>${this.money(r)}</td></tr>`:""}
    <tr><td>Paid / Amelipa</td><td>${this.money(l)}</td></tr>
    ${c>0?`<tr><td>Change / Chenji</td><td>${this.money(c)}</td></tr>`:""}
    ${p>0?`<tr><td><b>DEBT / DENI</b></td><td><b>${this.money(p)}</b></td></tr>`:""}
  </table>
  <div class="foot">Asante kwa kununua!<br/>Karibu tena \u2014 Thank you</div>
  <script>window.onload = function(){ window.print(); }<\/script>
</body></html>`,u=window.open("","_blank","width=380,height=600");u&&(u.document.write(b),u.document.close())}static \u0275fac=function(e){return new(e||o)};static \u0275prov=m({token:o,factory:o.\u0275fac,providedIn:"root"})};var y="id kind status phone error createdAt updatedAt",D=class o{gql=f(I);loaded=!1;enabled=$(!1);load(){this.loaded||(this.loaded=!0,this.gql.request("query WhatsappEnabled { whatsappEnabled }").subscribe({next:t=>this.enabled.set(!!t.whatsappEnabled),error:()=>this.loaded=!1}))}receiptStatus(t){return this.gql.request(`query SaleWhatsappReceipt($salesOrderId: ID!) { saleWhatsappReceipt(salesOrderId: $salesOrderId) { ${y} } }`,{salesOrderId:String(t)})}sendReceipt(t,e){return this.gql.request(`mutation SendWhatsappReceipt($salesOrderId: ID!, $phone: String) { sendWhatsappReceipt(salesOrderId: $salesOrderId, phone: $phone) { ${y} } }`,{salesOrderId:String(t),phone:e?.trim()||null})}sendDebtReminder(t){return this.gql.request(`mutation SendDebtReminder($customerId: ID!) { sendDebtReminder(customerId: $customerId) { ${y} } }`,{customerId:String(t)})}sendDebtReminders(){return this.gql.request("mutation SendDebtReminders { sendDebtReminders { sent failed skipped } }")}statusText(t){if(!t)return"";switch(t.status){case"PENDING":return"Inatumwa\u2026 / Sending\u2026";case"SENT":return"Imetumwa \u2713 / Sent \u2713";case"DELIVERED":return"Imemfikia \u2713\u2713 / Delivered \u2713\u2713";case"READ":return"Ameisoma \u2713\u2713 / Read \u2713\u2713";case"SKIPPED":return`Haikutumwa / Not sent: ${t.error||"no number"}`;case"FAILED":return`Imeshindwa / Failed: ${t.error||"unknown error"}`}}static \u0275fac=function(e){return new(e||o)};static \u0275prov=m({token:o,factory:o.\u0275fac,providedIn:"root"})};export{R as a,D as b};
