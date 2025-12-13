const Cart = require('../models/Cart');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
exports.getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name image price stock brand');

  if (!cart) {
    // If no cart exists, return an empty structure rather than 404
    return res.status(200).json({ success: true, cart: { items: [], totalPrice: 0 } });
  }

  res.status(200).json({ success: true, cart });
});

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
exports.addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  
  // 1. Fetch product to get real price and check existence
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // 2. Check if user already has a cart
  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    // 3. Check if product exists in cart
    const itemIndex = cart.items.findIndex(p => p.product.toString() === productId);

    if (itemIndex > -1) {
      // Product exists, update quantity
      let productItem = cart.items[itemIndex];
      productItem.quantity += quantity;
      cart.items[itemIndex] = productItem;
    } else {
      // Product does not exist, push new item
      cart.items.push({
        product: productId,
        quantity: quantity,
        price: product.price
      });
    }
    
    // 4. Recalculate Total Price
    cart.totalPrice = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    await cart.save();
    
  } else {
    // 5. No cart, create new one
    const newCart = await Cart.create({
      user: req.user._id,
      items: [{ product: productId, quantity, price: product.price }],
      totalPrice: quantity * product.price
    });
    cart = newCart;
  }

  res.status(200).json({ success: true, cart });
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private
exports.updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body; // itemId in params is actually productId
  const productId = req.params.itemId;

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const itemIndex = cart.items.findIndex(p => p.product.toString() === productId);

  if (itemIndex > -1) {
    // Update quantity
    if (quantity > 0) {
      cart.items[itemIndex].quantity = quantity;
    } else {
      // If quantity is 0 or less, remove item
      cart.items.splice(itemIndex, 1);
    }
  } else {
    res.status(404);
    throw new Error('Item not found in cart');
  }

  // Recalculate Total
  cart.totalPrice = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
  await cart.save();

  res.status(200).json({ success: true, cart });
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
exports.removeFromCart = asyncHandler(async (req, res) => {
  const productId = req.params.itemId;
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const itemIndex = cart.items.findIndex(p => p.product.toString() === productId);

  if (itemIndex > -1) {
    cart.items.splice(itemIndex, 1);
    
    // Recalculate Total
    cart.totalPrice = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    await cart.save();
    
    res.status(200).json({ success: true, cart });
  } else {
    res.status(404);
    throw new Error('Item not found in cart');
  }
});

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });
  
  if (cart) {
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();
  }

  res.status(200).json({ success: true, message: 'Cart cleared' });
});