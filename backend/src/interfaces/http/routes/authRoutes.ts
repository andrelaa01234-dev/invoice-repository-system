import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { validateRequest } from "@shared/middleware/validateRequest";
import { registerSchema, loginSchema } from "../validators/AuthSchema";
import { ROUTES } from "@shared/constants/RoutePaths";

const router = Router();

// Helper to get relative paths under /api/auth
const relative = (path: string) => path.replace(ROUTES.AUTH.BASE, "");

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, name]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: User successfully registered
 */
router.post(
  relative(ROUTES.AUTH.REGISTER),
  validateRequest(registerSchema),
  AuthController.register,
);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login an existing user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post(relative(ROUTES.AUTH.LOGIN), validateRequest(loginSchema), AuthController.login);

/**
 * @openapi
 * /auth/register-or-login:
 *   post:
 *     summary: Register or login a user automatically
 *     description: If the user exists, it logs in; otherwise, registers and returns a token.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: "user@example.com"
 *               password:
 *                 type: string
 *                 example: "mypassword"
 *               name:
 *                 type: string
 *                 example: "Optional Name"
 *     responses:
 *       200:
 *         description: User logged in or registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     email:
 *                       type: string
 *                     name:
 *                       type: string
 */
router.post(
  relative(ROUTES.AUTH.REGISTER_OR_LOGIN),
  validateRequest(loginSchema),
  AuthController.registerOrLogin,
);

export default router;
