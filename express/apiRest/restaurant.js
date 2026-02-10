const express = require("express");
const router = express.Router();
const restaurantRouteMw = require("../apiRestMw/restaurantRouteMw");

/**
 * @swagger
 * /api/restaurant/getNames:
 *   get:
 *     summary: Retorna todos os restaurantes válidos
 *     tags:
 *       - Restaurantes
 *     responses:
 *       200:
 *         description: Lista de restaurantes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: 60b8d295f1d3c72f1c8b4567
 *                   name:
 *                     type: string
 *                     example: Restaurante Exemplo
 *                   address:
 *                     type: string
 *                     example: Rua das Flores, 123
 *                   contact:
 *                     type: string
 *                     example: "912345678"
 *       404:
 *         description: Nenhum restaurante encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No restaurants found
 *       500:
 *         description: Erro interno no servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Server error
 */

router.get("/getNames", restaurantRouteMw.getNames);

/**
 * @swagger
 * /api/restaurant/top-restaurants:
 *   get:
 *     summary: Retorna os 3 restaurantes com mais pedidos
 *     tags:
 *       - Restaurantes
 *     responses:
 *       200:
 *         description: Lista dos restaurantes mais populares com a contagem de pedidos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: 60b8d295f1d3c72f1c8b4567
 *                   name:
 *                     type: string
 *                     example: Restaurante Exemplo
 *                   address:
 *                     type: string
 *                     example: Rua das Flores, 123
 *                   contact:
 *                     type: string
 *                     example: "912345678"
 *                   count:
 *                     type: integer
 *                     description: Número total de pedidos recebidos pelo restaurante
 *                     example: 125
 *       500:
 *         description: Erro interno no servidor ao obter os restaurantes mais populares
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Erro ao buscar top restaurantes
 */

router.get("/top-restaurants", restaurantRouteMw.getTopRestaurants);

/**
 * @swagger
 * /api/restaurant/{id}:
 *   get:
 *     summary: Obtém os dados de um restaurante pelo seu ID
 *     tags:
 *       - Restaurantes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do restaurante a consultar
 *         schema:
 *           type: string
 *           example: 60b8d295f1d3c72f1c8b4567
 *     responses:
 *       200:
 *         description: Dados do restaurante
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 60b8d295f1d3c72f1c8b4567
 *                 name:
 *                   type: string
 *                   example: Restaurante Exemplo
 *                 address:
 *                   type: string
 *                   example: Rua das Flores, 123
 *                 contact:
 *                   type: string
 *                   example: "912345678"
 *                 # adicionar aqui outras propriedades relevantes do restaurante
 *       404:
 *         description: Restaurante não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Restaurant not found
 *       500:
 *         description: Erro interno no servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error retrieving restaurant
 */

router.get("/:id", restaurantRouteMw.get);

module.exports = router;