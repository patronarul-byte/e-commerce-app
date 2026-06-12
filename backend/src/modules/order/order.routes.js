const router = require('express').Router();
const controller = require('./order.controller');
const authenticate = require('../../middlewares/authenticate');
const authorize = require('../../middlewares/authorize');
const validate = require('../../middlewares/validate');
const schemas = require('./order.validation');

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order placement and history
 */

/**
 * @swagger
 * /orders/checkout:
 *   post:
 *     summary: Place an order from the current cart
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [shippingAddress]
 *             properties:
 *               shippingAddress: { type: string }
 *               paymentMethod: { type: string, enum: [cod, card] }
 *     responses:
 *       201: { description: Order placed }
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
router.post('/checkout', validate(schemas.checkout), controller.checkout);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: List my orders (order history)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Orders }
 */
router.get('/', controller.list);

/**
 * @swagger
 * /orders/all:
 *   get:
 *     summary: List all orders (admin)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: All orders }
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.get('/all', authorize('admin'), controller.listAll);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get an order by id
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Order }
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:id', controller.getOne);

/**
 * @swagger
 * /orders/{id}/status:
 *   patch:
 *     summary: Update order status (admin)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, paid, shipped, delivered, cancelled]
 *     responses:
 *       200: { description: Updated }
 */
router.patch(
  '/:id/status',
  authorize('admin'),
  validate(schemas.updateStatus),
  controller.updateStatus
);

module.exports = router;
