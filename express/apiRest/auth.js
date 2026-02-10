const express = require("express");
const router = express.Router();
var authRouteMw = require("../apiRestMw/authRouteMw");
const inputValidationController = require("../controllers/inputValidationController");

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Autentica um utilizador do tipo "client"
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: utilizador@example.com
 *               password:
 *                 type: string
 *                 example: palavraPasse123
 *     responses:
 *       200:
 *         description: Login bem-sucedido. Retorna dados do utilizador e um token JWT.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 email:
 *                   type: string
 *                 contact:
 *                   type: string
 *                 address:
 *                   type: string
 *                 token:
 *                   type: string
 *       400:
 *         description: Palavra-passe inválida
 *       403:
 *         description: Tipo de utilizador inválido
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 redirect:
 *                   type: string
 *                 message:
 *                   type: string
 *       404:
 *         description: Utilizador não encontrado ou erro no servidor
 */

router.post("/login", authRouteMw.login);

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Regista um novo utilizador do tipo "client"
 *     tags: [Autenticação]
 *     requestBody:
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
 *               - password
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
 *               password:
 *                 type: string
 *                 example: palavraPasse123
 *     responses:
 *       200:
 *         description: Utilizador registado com sucesso. Retorna os dados do utilizador e um token JWT.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 email:
 *                   type: string
 *                 contact:
 *                   type: string
 *                 address:
 *                   type: string
 *                 token:
 *                   type: string
 *       400:
 *         description: Dados de entrada inválidos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       404:
 *         description: Erro ao guardar o utilizador
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

router.post(
  "/register",
  inputValidationController.validateApiSaveUser,
  authRouteMw.register
);

module.exports = router;
