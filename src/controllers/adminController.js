const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = asyncHandler(async (req, res) => {
  // 1. Total Sales (Sum of all paid orders)
  const totalSalesData = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } }
  ]);
  const totalSales = totalSalesData.length > 0 ? totalSalesData[0].total : 0;

  // 2. Total Counts
  const productsCount = await Product.countDocuments();
  const usersCount = await User.countDocuments();
  const ordersCount = await Order.countDocuments();
  
  // 3. Recent Orders (Last 5)
  const recentOrders = await Order.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('user', 'name');

  // 4. Daily Sales (Last 7 days)
  const today = new Date();
  const last7Days = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

  const dailySales = await Order.aggregate([
    { 
      $match: { 
        createdAt: { $gte: last7Days }, 
        isPaid: true 
      } 
    },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        sales: { $sum: '$totalPrice' },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.status(200).json({
    success: true,
    stats: {
      totalSales,
      productsCount,
      usersCount,
      ordersCount
    },
    recentOrders,
    dailySales
  });
});