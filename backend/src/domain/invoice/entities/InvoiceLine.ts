import { v4 as uuidv4 } from "uuid";

export class InvoiceLine {
  readonly id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  tax: number;
  total: number;

  constructor(props: {
    id?: string;
    description: string;
    quantity: number;
    unitPrice: number;
    tax?: number;
  }) {
    this.id = props.id || uuidv4();
    this.description = props.description;
    this.quantity = props.quantity;
    this.unitPrice = props.unitPrice;
    this.tax = props.tax ?? 0;
    this.total = this.calculateTotal();
  }

  private calculateTotal(): number {
    const subtotal = this.unitPrice * this.quantity;
    return Number((subtotal + (subtotal * this.tax) / 100).toFixed(2));
  }
}
