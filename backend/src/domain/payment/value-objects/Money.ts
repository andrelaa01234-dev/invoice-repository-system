export class Money {
  constructor(
    public amount: number,
    public currency = "INR",
  ) {
    if (Number.isNaN(amount) || amount < 0) throw new Error("Money: amount must be >= 0");
    this.amount = Number(amount.toFixed(2));
  }

  add(other: Money) {
    this.ensureSameCurrency(other);
    return new Money(this.amount + other.amount, this.currency);
  }

  subtract(other: Money) {
    this.ensureSameCurrency(other);
    const val = this.amount - other.amount;
    if (val < 0) throw new Error("Money: subtraction cannot be negative");
    return new Money(val, this.currency);
  }

  greaterThan(other: Money) {
    this.ensureSameCurrency(other);
    return this.amount > other.amount;
  }

  lessThanOrEqual(other: Money) {
    this.ensureSameCurrency(other);
    return this.amount <= other.amount;
  }

  equals(other: Money) {
    return this.currency === other.currency && this.amount === other.amount;
  }

  private ensureSameCurrency(other: Money) {
    if (this.currency !== other.currency)
      throw new Error(`Currency mismatch: ${this.currency} vs ${other.currency}`);
  }
}
