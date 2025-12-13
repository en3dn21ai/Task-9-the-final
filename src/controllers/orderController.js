const Order = require('../models/Order');
const asyncHandler = require('../utils/asyncHandler');
const sendEmail = require('../utils/sendEmail');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = asyncHandler(async (req, res) => {
  const {
    items,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (items && items.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  const order = new Order({
    user: req.user._id,
    items,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  });

  const createdOrder = await order.save();

  // Send Confirmation Email
  const message = `
    <h1>Order Confirmation</h1>
    <p>Thank you for your order, ${req.user.name}!</p>
    <p>Order ID: ${createdOrder._id}</p>
    <p>Total Price: $${totalPrice}</p>
    <p>We will notify you when your items are shipped.</p>
  `;

  try {
    await sendEmail({
      email: req.user.email,
      subject: 'Order Confirmation',
      html: message, // Use HTML for better formatting
      message: `Thank you for your order! ID: ${createdOrder._id}` // Fallback text
    });
  } catch (error) {
    console.error('Order confirmation email failed:', error);
    // Don't fail the request if email fails, just log it
  }

  res.status(201).json({ success: true, order: createdOrder });
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Ensure user can only see their own order (unless admin)
  if (
    order.user._id.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.status(200).json({ success: true, order });
});

// @desc    Get logged in user orders
// @route   GET /api/orders
// @access  Private
exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.status(200).json({ success: true, count: orders.length, orders });
});

// @desc    Get all orders (Admin)
// @route   GET /api/orders/admin/all
// @access  Private/Admin
exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name');
  res.status(200).json({ success: true, count: orders.length, orders });
});

// @desc    Update order status to Delivered
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Update status based on request (Delivered or Paid)
  // Simple implementation for "isDelivered" toggle
  if (req.body.status === 'Delivered') {
    order.isDelivered = true;
    order.deliveredAt = Date.now();
  } 
  
  // Can also handle payment status manually if needed
  if (req.body.status === 'Paid') {
    order.isPaid = true;
    order.paidAt = Date.now();
  }

  const updatedOrder = await order.save();

  res.status(200).json({ success: true, order: updatedOrder });
});