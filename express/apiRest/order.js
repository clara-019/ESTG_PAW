const express = require("express");
const router = express.Router();
const orderRouteMw = require("../apiRestMw/orderRouteMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");

/**
 * @swagger
 * /api/orders/getAll:
 *   get:
 *     summary: Obtém todas as encomendas do utilizador autenticado
 *     tags: [Encomendas]
 *     security:
 *       - bearerAuth: []   # Define o esquema de segurança (token no header)
 *     responses:
 *       200:
 *         description: Lista de encomendas do cliente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 # Aqui poderias descrever o modelo das encomendas, exemplo mínimo:
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: "60b8d295f1d3c72f1c8b4567"
 *                   clientId:
 *                     type: string
 *                     example: "60b8d295f1d3c72f1c8b1234"
 *                   dishes:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         dishId:
 *                           type: string
 *                           example: "60b8d295f1d3c72f1c8b9999"
 *                         quantity:
 *                           type: integer
 *                           example: 2
 *                   totalPrice:
 *                     type: number
 *                     example: 23.5
 *                   paid:
 *                     type: boolean
 *                     example: true
 *       401:
 *         description: Utilizador não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User not found
 *       403:
 *         description: Token inválido, expirado ou acesso negado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired token
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 */
router.get(
  "/getAll",
  routeAutorizationController.apiVerifyToken,
  orderRouteMw.getAll
);

module.exports = router;
