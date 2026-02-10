const express = require("express");
const router = express.Router();
var userRouteMw = require("../apiRestMw/userRouteMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");
const inputValidationController = require("../controllers/inputValidationController");

/**
 * @swagger
 * /api/user/view:
 *   get:
 *     summary: Obtém os dados do utilizador autenticado
 *     tags:
 *       - Utilizadores
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dados do utilizador autenticado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example: {}
 *               # Aqui podes detalhar o objeto do utilizador se quiseres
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
 *         description: Token não fornecido, inválido ou tipo de utilizador não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired token
 */

router.get("/view", routeAutorizationController.apiVerifyToken, userRouteMw.view);

/**
 * @swagger
 * /api/user/update:
 *   post:
 *     summary: Atualiza os dados do utilizador autenticado
 *     tags:
 *       - Utilizadores
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       description: Dados do utilizador a atualizar
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - contact
 *               - address
 *             properties:
 *               name:
 *                 type: string
 *                 example: João Silva
 *               email:
 *                 type: string
 *                 example: joao@example.com
 *               contact:
 *                 type: string
 *                 example: "912345678"
 *               address:
 *                 type: string
 *                 example: Rua Exemplo 123, Porto
 *     responses:
 *       200:
 *         description: Utilizador atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 email:
 *                   type: string
 *                 contact:
 *                   type: string
 *                 address:
 *                   type: string
 *       400:
 *         description: Dados inválidos ou erro na atualização
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "The name is required and must be a text"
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
 *         description: Token não fornecido, inválido ou tipo de utilizador não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired token
 */

router.post("/update", routeAutorizationController.apiVerifyToken, inputValidationController.validateApiUpdateUser, userRouteMw.update);

module.exports = router;