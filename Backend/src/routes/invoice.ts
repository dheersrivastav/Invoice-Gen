import { Router } from 'express';
import auth, { AuthedRequest } from '../middleware/auth';
import Invoice from '../models/Invoice';
import invoiceHTML from '../utils/invoiceTemplate';
import puppeteer from 'puppeteer';

const router = Router();

// Protected PDF generation
router.post('/', auth, async (req: AuthedRequest, res) => {
  try {
    const { customerName, customerEmail, items } = req.body as {
      customerName: string, customerEmail: string, items: { product: string, qty: number, rate: number }[]
    };

    if (!customerName || !customerEmail || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const date = new Date().toLocaleDateString('en-GB');
    const calc = items.map(i => ({ ...i, total: i.qty * i.rate }));
    const subTotal = calc.reduce((a,b) => a + b.total, 0);
    const gstAmount = +(subTotal * 0.18).toFixed(2);
    const totalAmount = +(subTotal + gstAmount).toFixed(2);

    const invoice = await Invoice.create({
      user: req.userId,
      customerName, customerEmail, date,
      items: calc,
      subTotal, gstAmount, totalAmount
    });

    const html = invoiceHTML(invoice as any);
    const browser = await puppeteer.launch({
      args: ['--no-sandbox','--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdf = await page.pdf({ format: 'A4', printBackground: true });
    await browser.close();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="invoice-${invoice.id}.pdf"`,
      'Content-Length': pdf.length
    });
    return res.status(200).end(pdf);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Failed to generate' });
  }
});

export default router;
