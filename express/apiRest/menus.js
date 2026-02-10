const express = require("express");
const router = express.Router();
var menusRouteMw = require("../apiRestMw/menusRouteMw");


/**
 * @swagger
 * /api/menus/{id}:
 *   get:
 *     summary: Obtém os menus de um restaurante
 *     tags: [Menus]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do restaurante
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de menus do restaurante
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   name:
 *                     type: string
 *       404:
 *         description: Menus não encontrados para o restaurante
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Menus not found
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error retrieving menus
 */

router.get("/:id", menusRouteMw.get);

module.exports = router;
