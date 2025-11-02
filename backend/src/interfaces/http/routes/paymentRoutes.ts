import { ROUTES } from "@shared/constants/RoutePaths";
import { authMiddleware } from "@shared/middleware/auth";
import { validateRequest } from "@shared/middleware/validateRequest";
import { Router } from "express";
import { PaymentController } from "../controllers/PaymentController";
import { paymentSchema } from "../validators/PaymentSchema";

const router = Router();
const relative = (path: string) => path.replace(ROUTES.PAYMENT.BASE, "");

router.use(authMiddleware);

/**
 * @openapi
 * tags:
 *   name: Payments
 *   description: Payment management APIs
 */

/**
 * @openapi
 * /payments:
 *   post:
 *     summary: Create a new payment
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       201:
 *         description: Payment created successfully
 *       400:
 *         description: Invalid payment data
 */
router.post(
  relative(ROUTES.PAYMENT.CREATE),
  validateRequest(paymentSchema),
  PaymentController.create,
);

/**
 * @openapi
 * /payments/invoice/{invoiceId}:
 *   get:
 *     summary: Get all payments for a specific invoice
 *     tags: [Payments]
 *     parameters:
 *       - name: invoiceId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: Invoice ID to fetch payments for
 *     responses:
 *       200:
 *         description: List of payments for the given invoice
 *       404:
 *         description: No payments found
 */
router.get(relative(ROUTES.PAYMENT.FOR_INVOICE(":invoiceId")), PaymentController.getForInvoice);

/**
 * NEW: Get all invoices with their payments
 * @openapi
 * /payments/all:
 *   get:
 *     summary: Get all invoices and their payments
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: List of invoices with payments
 *       404:
 *         description: No invoices found
 */
router.get(relative(ROUTES.PAYMENT.ALL), PaymentController.getAllWithInvoices);

/**
 * @openapi
 * /payments/{id}:
 *   patch:
 *     summary: Update a payment by ID
 *     tags: [Payments]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       200:
 *         description: Payment updated successfully
 *       404:
 *         description: Payment not found
 */
router.patch(
  relative(ROUTES.PAYMENT.UPDATE_BY_ID(":id")),
  validateRequest(paymentSchema),
  PaymentController.updateById,
);

/**
 * @openapi
 * /payments/{id}:
 *   delete:
 *     summary: Delete a payment by ID
 *     tags: [Payments]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment deleted successfully
 *       404:
 *         description: Payment not found
 */
router.delete(relative(ROUTES.PAYMENT.DELETE_BY_ID(":id")), PaymentController.deleteById);

export default router;
