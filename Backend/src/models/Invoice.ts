import mongoose, { Schema, Document } from 'mongoose';

interface IItem {
  product: string;
  qty: number;
  rate: number;
  total: number;
}

export interface IInvoice extends Document {
  user: mongoose.Types.ObjectId;
  customerName: string;
  customerEmail: string;
  date: string;
  items: IItem[];
  subTotal: number;
  gstAmount: number;
  totalAmount: number;
}

const itemSchema = new Schema<IItem>({
  product: String,
  qty: Number,
  rate: Number,
  total: Number
}, { _id: false });

const invoiceSchema = new Schema<IInvoice>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  date: { type: String, required: true },
  items: [itemSchema],
  subTotal: Number,
  gstAmount: Number,
  totalAmount: Number
}, { timestamps: true });

export default mongoose.model<IInvoice>('Invoice', invoiceSchema);
