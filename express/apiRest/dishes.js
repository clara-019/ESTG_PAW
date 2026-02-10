const express = require("express");
const router = express.Router();
const dishesRouteMw = require("../apiRestMw/dishesRouteMw");

/**
 * @swagger
 * /api/dishes/:
 *   get:
 *     summary: Pesquisa pratos com base em filtros
 *     tags: [Pratos]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Texto a pesquisar no nome ou descrição do prato
 *       - in: query
 *         name: orderBy
 *         schema:
 *           type: string
 *           enum: [Price_ascendent, Price_descendent]
 *         description: Ordenação por preço
 *       - in: query
 *         name: doseType
 *         schema:
 *           type: string
 *         description: Tipo de dose a filtrar
 *       - in: query
 *         name: categories
 *         schema:
 *           oneOf:
 *             - type: string
 *             - type: array
 *               items:
 *                 type: string
 *         description: Nome(s) das categorias a filtrar
 *       - in: query
 *         name: restaurants
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *         description: Lista de IDs de restaurantes a filtrar
 *     responses:
 *       200:
 *         description: Lista de pratos que correspondem aos filtros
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
 *                   description:
 *                     type: string
 *                   prices:
 *                     type: object
 *                     additionalProperties:
 *                       type: number
 *                   category:
 *                     type: string
 *                   restaurantId:
 *                     type: string
 *       404:
 *         description: Erro ao obter os pratos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Erro ao obter pratos
 */
router.get("", dishesRouteMw.search);

/**
 * @swagger
 * /api/dishes/getRestaurantDishes/{id}:
 *   get:
 *     summary: Obtém os pratos de um restaurante específico
 *     tags: [Pratos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do restaurante
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de pratos do restaurante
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
 *                   description:
 *                     type: string
 *                   prices:
 *                     type: object
 *                     additionalProperties:
 *                       type: number
 *                   category:
 *                     type: string
 *                   restaurantId:
 *                     type: string
 *       404:
 *         description: Pratos não encontrados para o restaurante
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Dishes Not Found
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error
 *                 error:
 *                   type: string
 */
router.get("/getRestaurantDishes/:id", dishesRouteMw.getRestaurantDishes);

/**
 * @swagger
 * /api/dishes/top-dishes:
 *   get:
 *     summary: Obtém os 3 pratos mais pedidos
 *     tags: [Pratos]
 *     responses:
 *       200:
 *         description: Lista dos 3 pratos mais populares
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
 *                   description:
 *                     type: string
 *                   prices:
 *                     type: object
 *                     additionalProperties:
 *                       type: number
 *                   category:
 *                     type: string
 *                   restaurantId:
 *                     type: string
 *       500:
 *         description: Erro interno ao buscar os top pratos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Erro ao buscar top pratos
 */

router.get("/top-dishes", dishesRouteMw.getTopDishes);

module.exports = router;
