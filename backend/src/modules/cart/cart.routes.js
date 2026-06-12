const router = require('express').Router();
const controller = require('./cart.controller');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const schemas = require('./cart.validation');

// All cart routes require authentication.
router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Shopping cart (authenticated)
 */

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get my cart
 *     tags: [Cart]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Cart }
 *   delete:
 *     summary: Clear my cart
 *     tags: [Cart]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Cleared }
 */
router.route('/').get(controller.getCart).delete(controller.clear);

/**
 * @swagger
 * /cart/items:
 *   post:
 *     summary: Add an item to the cart
 *     tags: [Cart]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productId]
 *             properties:
 *               productId: { type: integer }
 *               quantity: { type: integer, default: 1 }
 *     responses:
 *       201: { description: Added }
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
router.post('/items', validate(schemas.addItem), controller.addItem);

/**
 * @swagger
 * /cart/items/{productId}:
 *   put:
 *     summary: Update an item's quantity
 *     tags: [Cart]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [quantity]
 *             properties:
 *               quantity: { type: integer }
 *     responses:
 *       200: { description: Updated }
 *   delete:
 *     summary: Remove an item from the cart
 *     tags: [Cart]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Removed }
 */
router
  .route('/items/:productId')
  .put(validate(schemas.updateItem), controller.updateItem)
  .delete(controller.removeItem);

module.exports = router;
