import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import PDFDocument from "pdfkit";
import { Response } from "express";

export class DownloadInvoicePdfUseCase {
  constructor(private invoiceRepo: InvoiceRepository) {}

  async execute(id: string, res: Response) {
    const invoice = await this.invoiceRepo.findById(id);

    if (!invoice) {
      res.status(404).json({ message: "Invoice not found" });
      return;
    }

    // fallback sample data
    const items = invoice.lines?.length
      ? invoice.lines
      : [
          { description: "Website Design", quantity: 1, unitPrice: 25000 },
          { description: "Hosting (1 year)", quantity: 1, unitPrice: 10000 },
          { description: "Domain Registration", quantity: 1, unitPrice: 3500 },
        ];

    // Initialize PDF
    const doc = new PDFDocument({ margin: 50 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=${invoice.invoiceNumber}.pdf`);

    doc.pipe(res);

    // --- Header ---
    doc.fontSize(22).fillColor("#333").text("INVOICE", { align: "right" }).moveDown();

    doc
      .fontSize(12)
      .fillColor("#666")
      .text(`Invoice #: ${invoice.invoiceNumber}`)
      .text(`Date: ${new Date().toLocaleDateString()}`)
      .text(`Status: ${invoice.status}`)
      .moveDown();

    // --- Customer Info ---
    doc
      .fontSize(14)
      .fillColor("#000")
      .text("Billed To:", { underline: true })
      .moveDown(0.5)
      .fontSize(12)
      .fillColor("#333")
      .text(invoice.customerEmail)
      .moveDown(1.5);

    // --- Table Header ---
    const tableTop = doc.y;
    doc
      .fontSize(12)
      .fillColor("#000")
      .text("Description", 50, tableTop)
      .text("Qty", 300, tableTop)
      .text("Price", 350, tableTop)
      .text("Amount", 450, tableTop);

    doc
      .moveTo(50, tableTop + 15)
      .lineTo(550, tableTop + 15)
      .stroke();

    // --- Table Rows ---
    let position = tableTop + 30;
    let total = 0;

    items.forEach((item: { quantity: any; unitPrice: any; price: any; description: any }) => {
      const qty = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice || item.price) || 0;
      const amount = qty * unitPrice;
      total += amount;

      doc
        .fontSize(11)
        .text(item.description || "—", 50, position)
        .text(qty.toString(), 300, position)
        .text(`₹${unitPrice.toLocaleString("en-IN")}`, 350, position)
        .text(`₹${amount.toLocaleString("en-IN")}`, 450, position);

      position += 20;
    });

    doc
      .moveTo(50, position + 10)
      .lineTo(550, position + 10)
      .stroke();

    // --- Totals ---
    position += 25;
    const totalPaid = Number(invoice.totalAmount) - Number(invoice.balance) || 0;
    const balance = Number(invoice.balance) || 0;

    doc
      .fontSize(12)
      .text(`Subtotal:`, 350, position)
      .text(`₹${total.toLocaleString("en-IN")}`, 450, position, { align: "left" });
    doc.text(`Paid: ₹${totalPaid.toLocaleString("en-IN")}`, 350, position + 20);
    doc.text(`Balance: ₹${balance.toLocaleString("en-IN")}`, 350, position + 40);

    // --- Footer ---
    doc
      .fontSize(10)
      .fillColor("#888")
      .text("Thank you for your business!", 50, 750, { align: "center", width: 500 });

    doc.end();
  }
}
