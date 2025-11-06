const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const orderController = require('../controllers/orderController');

router.post('/', auth, orderController.createOrder);
router.post('/:id/pay', auth, orderController.payOrder);
router.get('/', auth, orderController.listOrders);
router.put('/:id/status', auth, adminOnly, orderController.updateOrderStatus);

module.exports = router;
