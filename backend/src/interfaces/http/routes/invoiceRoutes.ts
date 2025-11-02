import { ROUTES } from "@shared/constants/RoutePaths";
import { authMiddleware } from "@shared/middleware/auth";
import { validateRequest } from "@shared/middleware/validateRequest";
import { Router } from "express";
import { InvoiceController } from "../controllers/InvoiceController";
import { invoiceSchema } from "../validators/InvoiceSchema";

const router = Router();

// Helper to get relative paths under /api/invoices
const relative = (path: string) => path.replace(ROUTES.INVOICE.BASE, "");

router.use(authMiddleware);

/**
 * @openapi
 * tags:
 *   name: Invoices
 *   description: Endpoints for managing customer invoices and payments.
 */

/**
 * @openapi
 * /invoices:
 *   get:
 *     summary: Get all invoices
 *     description: Retrieve a list of all invoices available for the authenticated user. Supports pagination and filtering if implemented.
 *     tags: [Invoices]
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of invoices.
 */
router.get(relative(ROUTES.INVOICE.BASE), InvoiceController.listAll);

/**
 * @openapi
 * /invoices:
 *   post:
 *     summary: Create a new invoice
 *     description: Create and store a new invoice record in the system. The request must include all required invoice details.
 *     tags: [Invoices]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Invoice'
 *     responses:
 *       201:
 *         description: Invoice created successfully.
 *       400:
 *         description: Invalid input data.
 */
router.post(
  relative(ROUTES.INVOICE.CREATE),
  validateRequest(invoiceSchema),
  InvoiceController.create,
);

/**
 * @openapi
 * /invoices/{id}:
 *   get:
 *     summary: Get an invoice by ID
 *     description: Retrieve detailed information about a specific invoice by its unique identifier.
 *     tags: [Invoices]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the invoice to fetch.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Invoice details retrieved successfully.
 *       404:
 *         description: Invoice not found.
 */
router.get(relative(ROUTES.INVOICE.UPDATE_BY_ID()), InvoiceController.getById);

/**
 * @openapi
 * /invoices/all/details/{id}:
 *   get:
 *     summary: Get complete invoice details
 *     description: Retrieve full details of an invoice, including related payments and customer data.
 *     tags: [Invoices]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the invoice to retrieve.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Full invoice details retrieved successfully.
 *       404:
 *         description: Invoice not found.
 */
router.get(relative(ROUTES.INVOICE.ALL_DETAILS_BY_ID()), InvoiceController.getAllDetailsById);

/**
 * @openapi
 * /invoices/{id}:
 *   patch:
 *     summary: Update an existing invoice
 *     description: Modify the properties of an existing invoice such as status, total amount, or due date.
 *     tags: [Invoices]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the invoice to update.
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Invoice'
 *     responses:
 *       200:
 *         description: Invoice updated successfully.
 *       404:
 *         description: Invoice not found.
 */
router.patch(relative(ROUTES.INVOICE.UPDATE_BY_ID()), InvoiceController.update);

/**
 * @openapi
 * /invoices/{id}:
 *   delete:
 *     summary: Delete an invoice by ID
 *     description: Permanently remove an invoice from the system. Invoices with existing payments cannot be deleted.
 *     tags: [Invoices]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the invoice to delete.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Invoice deleted successfully.
 *       404:
 *         description: Invoice not found.
 *       400:
 *         description: Cannot delete invoice with existing payments.
 */
router.delete(relative(ROUTES.INVOICE.DELETE_BY_ID()), InvoiceController.deleteById);

/**
 * @openapi
 * /invoices/download/{id}:
 *   get:
 *     summary: Download invoice PDF
 *     description: Download a PDF version of the invoice for sharing or record-keeping purposes.
 *     tags: [Invoices]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the invoice to download.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: PDF file generated successfully.
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Invoice not found.
 */
router.get(relative(ROUTES.INVOICE.DOWNLOAD_BY_ID()), InvoiceController.downloadPdfById);

export default router;
