export class InvoiceLine {
  constructor(
    public description: string,
    public quantity: number,
    public unitAmount: number,
  ) {}

  get lineTotal(): number {
    return this.quantity * this.unitAmount;
  }
}
