export class Payment {
  constructor(
    public id: string,
    public invoiceId: string | null,
    public amount: number,
    public currency: string,
    public method: string,
    public reference: string | null,
    public paidAt: Date,
    public createdById?: string,
  ) {}
}
