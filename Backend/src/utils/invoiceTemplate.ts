// import type { IInvoice } from '../models/Invoice';

// export default function invoiceHTML(inv: IInvoice) {
//   const rows = inv.items.map(i => `
//     <tr>
//       <td>${i.product}</td>
//       <td class="num">${i.qty}</td>
//       <td class="num">${i.rate}</td>
//       <td class="num">USD ${i.total.toFixed(2)}</td>
//     </tr>
//   `).join('');

//   return `<!doctype html>
// <html>
// <head>
//   <meta charset="utf-8" />
//   <title>Invoice</title>
//   <style>
//     @page { size: A4; margin: 24px; }
//     * { box-sizing: border-box; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; }
//     body { background: #111319; color: #111; }
//     .sheet { background:#fff; border-radius:12px; padding:24px; }
//     .header { display:flex; justify-content:space-between; align-items:flex-start; }
//     .brand { display:flex; align-items:center; gap:12px; font-weight:700; }
//     .title { text-align:right; }
//     .panel { margin-top:16px; background: linear-gradient(90deg,#131e2b,#1a1f2b); color:#fff; padding:16px; border-radius:12px; display:flex; justify-content:space-between; align-items:center; }
//     .name { color:#81ff69; font-size:22px; font-weight:700; }
//     .email { background:#fff; color:#000; padding:6px 12px; border-radius:16px; font-size:12px; margin-top:6px; }
//     table { width:100%; border-collapse:separate; border-spacing:0 8px; margin-top:18px; }
//     th, td { padding:12px 14px; background:#f8fafc; }
//     th { text-align:left; color:#111; background:#eaeef5; }
//     .num { text-align:right; }
//     .summary { margin-top:28px; margin-left:auto; width:280px; border:1px solid #e2e8f0; border-radius:12px; padding:16px; }
//     .summary .row { display:flex; justify-content:space-between; margin-bottom:8px; }
//     .summary .total { font-weight:800; }
//     .footer { margin-top:42px; background:#1f2937; color:#c7d2fe; padding:14px 18px; border-radius:999px; text-align:center; font-size:12px; }
//   </style>
// </head>
// <body>
//   <div class="sheet">
//     <div class="header">
//       <div class="brand">
//         <div style="width:28px;height:28px;border-radius:8px;background:#111;display:flex;align-items:center;justify-content:center;color:#fff;">L</div>
//         <div>Levitation<br/><span style="font-weight:400;font-size:12px;color:#64748b;">infotech</span></div>
//       </div>
//       <div class="title">
//        <div style="font-size:20px; font-weight:700; color:#000000;">
//   INVOICE GENERATOR
// </div>
// <div style="font-size:15px; color:#6b7280;">
//   Sample Output should be this
// </div>

//       </div>
//     </div>

//     <div class="panel">
//       <div>
//         <div style="color:#9ca3af;font-size:12px">Name</div>
//         <div class="name">${inv.customerName}</div>
//       </div>
//       <div style="text-align:right">
//         <div style="color:#9ca3af;font-size:12px">Date : ${inv.date}</div>
//         <div class="email">${inv.customerEmail}</div>
//       </div>
//     </div>

//     <table>
//       <thead>
//         <tr>
//           <th>Product</th>
//           <th class="num">Qty</th>
//           <th class="num">Rate</th>
//           <th class="num">Total Amount</th>
//         </tr>
//       </thead>
//       <tbody>
//         ${rows}
//       </tbody>
//     </table>

//     <div class="summary">
//       <div class="row"><div>Total Charges</div><div>$${inv.subTotal.toFixed(2)}</div></div>
//       <div class="row"><div>GST (18%)</div><div>$${inv.gstAmount.toFixed(2)}</div></div>
//       <div class="row total"><div>Total Amount</div><div>$ ${inv.totalAmount.toFixed(2)}</div></div>
//     </div>

//     <div style="margin-top:16px;color:#6b7280;font-size:12px;">Date: ${inv.date}</div>

//     <div class="footer">
//       We are pleased to provide any further information you may require and look forward to assisting with your next order. Rest assured, it will receive our prompt and dedicated attention.
//     </div>
//   </div>
// </body>
// </html>`;
// }


// import type { IInvoice } from '../models/Invoice';

// export default function invoiceHTML(inv: IInvoice) {
//   const rows = inv.items.map(i => `
//     <tr>
//       <td>${i.product}</td>
//       <td class="num">${i.qty}</td>
//       <td class="num">${i.rate}</td>
//       <td class="num">USD ${i.total.toFixed(2)}</td>
//     </tr>
//   `).join('');

//   return `<!doctype html>
// <html>
// <head>
//   <meta charset="utf-8" />
//   <title>Invoice</title>
//   <style>
//     @page { size: A4; margin: 24px; }
//     * { box-sizing: border-box; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; }
//     body { background: #111319; color: #111; }
//     .sheet { background:#fff; border-radius:12px; padding:24px; }
//     .header { display:flex; justify-content:space-between; align-items:flex-start; }
//     .brand { display:flex; align-items:center; gap:12px; font-weight:700; }
//     .title { text-align:right; }

//     /* PANEL (Name/Date/Email) — matches Figma */
//     .panel {
//       margin-top:16px;
//       background: linear-gradient(90deg,#131e2b,#1a1f2b);
//       color:#fff;
//       padding:16px;
//       border-radius:12px;
//       display:flex;
//       justify-content:space-between;
//       align-items:flex-start; /* label over value like Figma */
//     }
//     .panel .label { color:#9ca3af; font-size:12px; margin-bottom:4px; }
//     .name { color:#a3e635; font-size:16px; font-weight:600; } /* softer lime */
//     .email {
//       background:#fff; color:#111827;
//       padding:6px 12px; border-radius:9999px; font-size:12px;
//     }
//     .panel .date { color:#9ca3af; font-size:12px; margin-bottom:8px; }

//     /* TABLE */
//     table { width:100%; border-collapse:separate; border-spacing:0 8px; margin-top:18px; }
//     th, td { padding:12px 14px; background:#f8fafc; }
//     th { text-align:left; color:#fff; font-weight:600; font-size:14px; }

//     /* Gradient capsule header row like Figma */
//     thead th { 
//       background: linear-gradient(90deg,#263244 0%, #28324a 40%, #273a22 100%);
//     }
//     thead th:first-child { border-top-left-radius:9999px; border-bottom-left-radius:9999px; }
//     thead th:last-child  { border-top-right-radius:9999px; border-bottom-right-radius:9999px; }

//     /* Body row pill corners */
//     tbody td:first-child { border-top-left-radius:9999px; border-bottom-left-radius:9999px; }
//     tbody td:last-child  { border-top-right-radius:9999px; border-bottom-right-radius:9999px; }

//     .num { text-align:right; }

//     /* SUMMARY card */
//     .summary { margin-top:28px; margin-left:auto; width:280px; border:1px solid #e2e8f0; border-radius:12px; padding:16px; }
//     .summary .row { display:flex; justify-content:space-between; margin-bottom:8px; }
//     .summary .total { font-weight:800; }
//     .summary .total div:last-child { color:#2563eb; } /* blue total amount like Figma */

//     .footer { margin-top:42px; background:#1f2937; color:#c7d2fe; padding:14px 18px; border-radius:999px; text-align:center; font-size:12px; }
//   </style>
// </head>
// <body>
//   <div class="sheet">
//     <div class="header">
//       <div class="brand">
//         <!-- SVG logo (replaces the "L" box) -->
//         <div style="width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
//           <svg width="28" height="28" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
//             <path d="M35.3116 18.459L26.7101 36.1148H22.6357H8.87666L5.00735 28.4187L0 18.459L8.60155 0.803223H12.676H26.7101L30.4595 8.49934L35.3116 18.459Z" fill="black"/>
//             <path d="M22.6353 28.4165L27.6152 18.4568L22.6353 8.49713L30.7842 18.4568L22.6353 28.4165Z" fill="white"/>
//             <path d="M11.3175 10.3094L12.6756 8.49854L7.69577 18.4582L12.6756 28.4179L4.97949 18.4582L11.3175 10.3094Z" fill="white"/>
//           </svg>
//         </div>
//         <div>Levitation<br/><span style="font-weight:400;font-size:12px;color:#64748b;">infotech</span></div>
//       </div>

//       <div class="title">
//         <div style="font-size:20px;font-weight:800;color:#000000;">INVOICE GENERATOR</div>
//         <div style="font-size:12px;color:#6b7280;">Sample Output should be this</div>
//       </div>
//     </div>

//     <div class="panel">
//       <div>
//         <div class="label">Name</div>
//         <div class="name">${inv.customerName}</div>
//       </div>
//       <div style="text-align:right">
//         <div class="date">Date : ${inv.date}</div>
//         <div class="email">${inv.customerEmail}</div>
//       </div>
//     </div>

//     <table>
//       <thead>
//         <tr>
//           <th>Product</th>
//           <th class="num">Qty</th>
//           <th class="num">Rate</th>
//           <th class="num">Total Amount</th>
//         </tr>
//       </thead>
//       <tbody>
//         ${rows}
//       </tbody>
//     </table>

//     <div class="summary">
//       <div class="row"><div>Total Charges</div><div>$${inv.subTotal.toFixed(2)}</div></div>
//       <div class="row"><div>GST (18%)</div><div>$${inv.gstAmount.toFixed(2)}</div></div>
//       <div class="row total"><div>Total Amount</div><div>$ ${inv.totalAmount.toFixed(2)}</div></div>
//     </div>

//     <div style="margin-top:16px;color:#6b7280;font-size:12px;">Date: <span style="font-weight:600;color:#111">${inv.date}</span></div>

//     <div class="footer">
//       We are pleased to provide any further information you may require and look forward to assisting with your next order. Rest assured, it will receive our prompt and dedicated attention.
//     </div>
//   </div>
// </body>
// </html>`;
// }

// import type { IInvoice } from '../models/Invoice';

// export default function invoiceHTML(inv: IInvoice) {
//   const rows = inv.items.map(i => `
//     <tr>
//       <td>${i.product}</td>
//       <td class="num">${i.qty}</td>
//       <td class="num">${i.rate}</td>
//       <td class="num">USD ${i.total.toFixed(2)}</td>
//     </tr>
//   `).join('');

//   return `<!doctype html>
// <html>
// <head>
//   <meta charset="utf-8" />
//   <title>Invoice</title>
//   <style>
//     @page { size: A4; margin: 24px; }
//     * { box-sizing: border-box; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; }
//     body { background: #111319; color: #111; }
//     .sheet { background:#fff; border-radius:12px; padding:24px; }
//     .header { display:flex; justify-content:space-between; align-items:flex-start; }
//     .brand { display:flex; align-items:center; gap:12px; font-weight:700; }
//     .brand svg { width:36px; height:36px; display:block; }
//     .title { text-align:right; }

//     /* PANEL (Name/Date/Email) */
//     .panel {
//       margin-top:16px;
//       background: linear-gradient(90deg,#131e2b,#1a1f2b);
//       color:#fff;
//       padding:16px;
//       border-radius:12px;
//       display:flex;
//       justify-content:space-between;
//       align-items:flex-start;
//     }
//     .panel .label { color:#9ca3af; font-size:12px; margin-bottom:4px; }
//     .name { color:#a3e635; font-size:16px; font-weight:600; }
//     .panel .date { color:#9ca3af; font-size:12px; margin-bottom:8px; }
//     .email {
//       background:#fff; color:#111827;
//       padding:6px 12px; border-radius:9999px; font-size:12px;
//     }

//     /* TABLE */
//     table { width:100%; border-collapse:collapse; margin-top:18px; }
//     th, td { padding:12px 14px; }

//     /* Header gradient capsule */
//     thead { position: relative; }
//     thead::before {
//       content:"";
//       position:absolute; inset:0;
//       border-radius:9999px;
//       background: linear-gradient(90deg,#2a3b66 0%, #263244 40%, #273a22 100%);
//       background-size:200% 100%;
//       animation: headGradient 10s ease-in-out infinite;
//       z-index:0;
//     }
//     thead tr, thead th { position:relative; z-index:1; }
//     thead th {
//       background:transparent !important;
//       color:#fff; font-weight:600; font-size:14px;
//     }
//     thead th:first-child { padding-left:20px; }
//     thead th:last-child  { padding-right:20px; }

//     /* Body rows flat white with separators */
//     tbody td { background:#fff; border-bottom:1px solid #e5e7eb; }
//     tbody td:first-child { border-radius:0; }
//     tbody td:last-child  { border-radius:0; }

//     .num { text-align:right; }

//     /* SUMMARY card */
//     .summary {
//       margin-top:28px; margin-left:auto; width:280px;
//       border:1px solid #d1d5db; /* darker visible border */
//       border-radius:12px; padding:16px;
//     }
//     .summary .row { display:flex; justify-content:space-between; margin-bottom:8px; }
//     .summary .total { font-weight:800; }
//     .summary .total div:last-child { color:#2563eb; }

//     .footer {
//       margin-top:42px;
//       background:#1f2937;
//       color:#c7d2fe;
//       padding:14px 18px;
//       border-radius:999px;
//       text-align:center;
//       font-size:12px;
//     }

//     @media print { thead::before { animation:none; } }

//     @keyframes headGradient {
//       0%   { background-position: 0% 50%; }
//       50%  { background-position: 100% 50%; }
//       100% { background-position: 0% 50%; }
//     }
//   </style>
// </head>
// <body>
//   <div class="sheet">
//     <div class="header">
//       <div class="brand">
//         <!-- SVG logo -->
//         <svg viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M35.3116 18.459L26.7101 36.1148H22.6357H8.87666L5.00735 28.4187L0 18.459L8.60155 0.803223H12.676H26.7101L30.4595 8.49934L35.3116 18.459Z" fill="black"/>
//           <path d="M22.6353 28.4165L27.6152 18.4568L22.6353 8.49713L30.7842 18.4568L22.6353 28.4165Z" fill="white"/>
//           <path d="M11.3175 10.3094L12.6756 8.49854L7.69577 18.4582L12.6756 28.4179L4.97949 18.4582L11.3175 10.3094Z" fill="white"/>
//         </svg>
//         <div>Levitation<br/><span style="font-weight:400;font-size:12px;color:#64748b;">infotech</span></div>
//       </div>

//       <div class="title">
//         <div style="font-size:20px;font-weight:800;color:#000000;">INVOICE GENERATOR</div>
//         <div style="font-size:12px;color:#6b7280;">Sample Output should be this</div>
//       </div>
//     </div>

//     <div class="panel">
//       <div>
//         <div class="label">Name</div>
//         <div class="name">${inv.customerName}</div>
//       </div>
//       <div style="text-align:right">
//         <div class="date">Date : ${inv.date}</div>
//         <div class="email">${inv.customerEmail}</div>
//       </div>
//     </div>

//     <table>
//       <thead>
//         <tr>
//           <th>Product</th>
//           <th class="num">Qty</th>
//           <th class="num">Rate</th>
//           <th class="num">Total Amount</th>
//         </tr>
//       </thead>
//       <tbody>
//         ${rows}
//       </tbody>
//     </table>

//     <div class="summary">
//       <div class="row"><div>Total Charges</div><div>$${inv.subTotal.toFixed(2)}</div></div>
//       <div class="row"><div>GST (18%)</div><div>$${inv.gstAmount.toFixed(2)}</div></div>
//       <div class="row total"><div>Total Amount</div><div>$ ${inv.totalAmount.toFixed(2)}</div></div>
//     </div>

//     <div style="margin-top:16px;color:#6b7280;font-size:12px;">
//       Date: <span style="font-weight:600;color:#111">${inv.date}</span>
//     </div>

//     <div class="footer">
//       We are pleased to provide any further information you may require and look forward to assisting with your next order. Rest assured, it will receive our prompt and dedicated attention.
//     </div>
//   </div>
// </body>
// </html>`;
// }



import type { IInvoice } from '../models/Invoice';

export default function invoiceHTML(inv: IInvoice) {
  const rows = inv.items.map(i => `
    <tr>
      <td>${i.product}</td>
      <td class="num">${i.qty}</td>
      <td class="num">${i.rate}</td>
      <td class="num">USD ${i.total.toFixed(2)}</td>
    </tr>
  `).join('');

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice</title>
  <style>
    @page { size: A4; margin: 24px; }
    * { box-sizing: border-box; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; }
    body { background: #111319; color: #111; }
    .sheet { background:#fff; border-radius:12px; padding:24px; }
    .header { display:flex; justify-content:space-between; align-items:flex-start; }
    .brand { display:flex; align-items:center; gap:12px; font-weight:700; }
    .title { text-align:right; }

    /* PANEL (Name/Date/Email) */
    .panel {
      margin-top:16px;
      background: linear-gradient(90deg,#131e2b,#1a1f2b);
      color:#fff;
      padding:16px;
      border-radius:12px;
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
    }
    .panel .label { color:#9ca3af; font-size:12px; margin-bottom:4px; }
    .name { color:#a3e635; font-size:16px; font-weight:600; }
    .panel .date { color:#9ca3af; font-size:12px; margin-bottom:8px; }
    .email {
      background:#fff; color:#111827;
      padding:6px 12px; border-radius:9999px; font-size:12px;
    }

    /* TABLE */
    table { width:100%; border-collapse:separate; border-spacing:0 8px; margin-top:18px; }
    th, td { padding:12px 14px; }

    /* HEADER: gradient only blue shades */
    thead { position: relative; }
    thead::before {
      content:"";
      position:absolute; inset:0;
      border-radius:9999px;
      background: linear-gradient(90deg,#2a3b66 0%,#29361c 50%, #263244 100%);
      background-size:200% 100%;
      animation: headGradient 10s ease-in-out infinite;
      z-index:0;
    }
    thead tr, thead th { position:relative; z-index:1; }
    thead th {
      background: transparent !important;
      color:#fff; font-weight:600; font-size:14px;
      text-align:right;
    }
    thead th:first-child {
      text-align:left; 
      padding-left:20px;
    }
    thead th:last-child {
      padding-right:20px;
    }

    /* BODY rows */
    tbody td { background:#fff; }
    tbody tr:nth-child(even) td { background:#f9fafb; }
    tbody td:first-child { 
      border-top-left-radius:9999px; 
      border-bottom-left-radius:9999px; 
      text-align:left; 
      padding-left:20px; 
    }
    tbody td:last-child  { border-top-right-radius:9999px; border-bottom-right-radius:9999px; }

    .num { text-align:right; }

    /* SUMMARY card */
    .summary { margin-top:28px; margin-left:auto; width:280px; border:1px solid #a3a3a3; border-radius:12px; padding:16px; }
    .summary .row { display:flex; justify-content:space-between; margin-bottom:8px; }
    .summary .total { font-weight:700; }
    .summary .total div:last-child { color:#2563eb; }

    .footer { margin-top:42px; background:#1f2937; color:#c7d2fe; padding:14px 18px; border-radius:999px; text-align:center; font-size:12px; }

    @media print { thead::before { animation:none; } }

    @keyframes headGradient {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="brand">
        <div style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;">
          <svg width="40" height="40" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M35.3116 18.459L26.7101 36.1148H22.6357H8.87666L5.00735 28.4187L0 18.459L8.60155 0.803223H12.676H26.7101L30.4595 8.49934L35.3116 18.459Z" fill="black"/>
            <path d="M22.6353 28.4165L27.6152 18.4568L22.6353 8.49713L30.7842 18.4568L22.6353 28.4165Z" fill="white"/>
            <path d="M11.3175 10.3094L12.6756 8.49854L7.69577 18.4582L12.6756 28.4179L4.97949 18.4582L11.3175 10.3094Z" fill="white"/>
          </svg>
        </div>
        <div>Levitation<br/><span style="font-weight:300;font-size:12px;color:#000000;">infotech</span></div>
      </div>
      <div class="title">
        <div style="font-size:20px;font-weight:650;color:#000000;">INVOICE GENERATOR</div>
        <div style="font-size:12px;color:#6b7280;">Sample Output should be this</div>
      </div>
    </div>

    <div class="panel">
      <div>
        <div class="label">Name</div>
        <div class="name">${inv.customerName}</div>
      </div>
      <div style="text-align:right">
        <div class="date">Date : ${inv.date}</div>
        <div class="email">${inv.customerEmail}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th class="num">Qty</th>
          <th class="num">Rate</th>
          <th class="num">Total Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>

    <div class="summary">
      <div class="row"><div>Total Charges</div><div>$${inv.subTotal.toFixed(2)}</div></div>
      <div class="row"><div>GST (18%)</div><div>$${inv.gstAmount.toFixed(2)}</div></div>
      <div class="row total"><div>Total Amount</div><div>$ ${inv.totalAmount.toFixed(2)}</div></div>
    </div>

    <div style="margin-top:16px;color:#6b7280;font-size:12px;">Date: <span style="font-weight:600;color:#111">${inv.date}</span></div>

    <div class="footer">
      We are pleased to provide any further information you may require and look forward to assisting with your next order. Rest assured, it will receive our prompt and dedicated attention.
    </div>
  </div>
</body>
</html>`;
}
