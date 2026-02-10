const express = require("express");
const router = express.Router();
const stripeCheckoutMw = require("../apiRestMw/stripeCheckoutMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");
const inputValidationController = require("../controllers/inputValidationController");

/**
 * @swagger
 * /api/stripe/create-checkout-session:
 *   post:
 *     summary: Cria uma sessão de checkout com Stripe
 *     tags: [Pagamentos]
 *     security:
 *       - bearerAuth: []  # embora uses "token" no header, o Swagger recomenda este padrão
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cartItems
 *             properties:
 *               cartItems:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - dish
 *                     - doseType
 *                     - quantity
 *                   properties:
 *                     dish:
 *                       type: object
 *                       required:
 *                         - _id
 *                         - restaurantId
 *                       properties:
 *                         _id:
 *                           type: string
 *                         restaurantId:
 *                           type: string
 *                     doseType:
 *                       type: string
 *                       example: "normal"
 *                     quantity:
 *                       type: integer
 *                       example: 2
 *               taxId:
 *                 type: string
 *                 example: "123456789"
 *     responses:
 *       200:
 *         description: Sessão de checkout criada com sucesso. Retorna URL para pagamento.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   example: "https://checkout.stripe.com/pay/cs_test_..."
 *       400:
 *         description: Carrinho inválido ou erro de validação
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Utilizador não encontrado
 *       403:
 *         description: Token inválido ou tipo de utilizador não autorizado
 *       500:
 *         description: Erro interno do servidor
 */

router.post(
  "/create-checkout-session",
  routeAutorizationController.apiVerifyToken,
  express.json(),
  inputValidationController.validateCheckout,
  stripeCheckoutMw.createCheckoutSession
);

/**
 * @swagger
 * /api/stripe/webhook:
 *   post:
 *     summary: Endpoint de Webhook do Stripe para eventos de checkout
 *     tags: [Pagamentos]
 *     description: Recebe eventos do Stripe (como `checkout.session.completed`, `checkout.session.expired`, etc.) e atualiza o estado das encomendas.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Payload enviado automaticamente pelo Stripe.
 *     responses:
 *       200:
 *         description: Evento processado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 received:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Erro ao validar a assinatura do webhook Stripe
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: "Webhook Error: Invalid signature"
 */

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  stripeCheckoutMw.handleStripeWebhook
);
module.exports = router;
