export class Payment {
  public id?: string;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(
    public invoiceId: string,
    public reference: string,
    public amount: number,
    public currency: string,
    public method: string,
  ) {}
}
