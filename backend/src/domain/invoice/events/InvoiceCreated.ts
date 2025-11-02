import { logger } from "@shared/utils/logger";
import { Invoice } from "../entities/Invoice";

export class InvoiceCreatedEvent {
  readonly name = "InvoiceCreated";
  readonly occurredOn: Date = new Date();
  readonly payload: Invoice;

  constructor(invoice: Invoice) {
    this.payload = invoice;
  }

  dispatch() {
    // For now, just log — can be extended to event bus or Kafka
    logger.info(`[Event: ${this.name}]`, this.payload.invoiceNumber);
  }
}
