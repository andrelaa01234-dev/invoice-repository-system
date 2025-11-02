export class Money {
    constructor(public readonly value: number) {
      if (value < 0) throw new Error("Money value cannot be negative");
    }
  
    add(amount: number): Money {
      return new Money(this.value + amount);
    }
  
    subtract(amount: number): Money {
      return new Money(this.value - amount);
    }
  }
  