const express = require("express");
const router = express.Router();
const categoriesRouteMw = require("../apiRestMw/categoriesRouteMw");

/**
 * @swagger
 * /api/categories/:
 *   get:
 *     summary: Obtém a lista de categorias disponíveis
 *     tags: [Categorias]
 *     responses:
 *       200:
 *         description: Lista de nomes de categorias
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *                 example: "Meat"
 *       500:
 *         description: Erro ao obter as categorias
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error retrieving categories
 */
router.get("", categoriesRouteMw.get);
module.exports = router;
