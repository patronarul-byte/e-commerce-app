const router = require('express').Router();

router.use('/auth', require('./auth/auth.routes'));
router.use('/users', require('./user/user.routes'));
router.use('/categories', require('./category/category.routes'));
router.use('/products', require('./product/product.routes'));
router.use('/cart', require('./cart/cart.routes'));
router.use('/orders', require('./order/order.routes'));

router.get('/health', (_req, res) =>
  res.json({ success: true, message: 'API healthy', uptime: process.uptime() })
);

module.exports = router;
