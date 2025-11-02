import { v4 as uuidv4 } from "uuid";
import { InvoiceLine } from "./InvoiceLine";

export class Invoice {
  readonly id: string;
  invoiceNumber: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  lines: InvoiceLine[];
  totalAmount: number;
  balance: number;
  status: any;

  constructor(props: {
    id?: string;
    invoiceNumber: string;
    customerName: string;
    issueDate: string;
    dueDate: string;
    currency?: string;
    lines: InvoiceLine[];
  }) {
    this.id = props.id || uuidv4();
    this.invoiceNumber = props.invoiceNumber;
    this.customerName = props.customerName;
    this.issueDate = props.issueDate;
    this.dueDate = props.dueDate;
    this.currency = props.currency || "INR";
    this.lines = props.lines;
    this.totalAmount = this.calculateTotal();
    this.balance = this.totalAmount;
  }

  private calculateTotal(): number {
    return Number(this.lines.reduce((sum, l) => sum + l.total, 0).toFixed(2));
  }

  pay(amount: number) {
    if (amount <= 0) throw new Error("Payment must be positive");
    if (amount > this.balance) throw new Error("Overpayment not allowed");
    this.balance = Number((this.balance - amount).toFixed(2));
  }
}
