const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = async (req, res) => {
  const { items } = req.body; // [{ product, quantity }]
  try {
    if (!items || items.length === 0) return res.status(400).json({ message: 'No hay items en el pedido' });

    // Build order items with price snapshot
    const orderItems = [];
    let total = 0;
    for (const it of items) {
      const prod = await Product.findById(it.product);
      if (!prod) return res.status(400).json({ message: 'Producto no encontrado: ' + it.product });
      const qty = Number(it.quantity) || 1;
      orderItems.push({ product: prod._id, title: prod.title, price: prod.price, quantity: qty });
      total += prod.price * qty;
    }

    const order = new Order({ user: req.user.id, items: orderItems, total, status: 'pending' });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const payOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });
    order.status = 'paid';
    await order.save();
    res.json({ message: 'Pago simulado OK', order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const listOrders = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const orders = await Order.find().populate('user').sort({ createdAt: -1 });
      return res.json(orders);
    }
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });
    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createOrder, payOrder, listOrders, updateOrderStatus };
