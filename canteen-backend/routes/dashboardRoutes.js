const express = require("express");
const router = express.Router();

const { getDashboardStats, getRecentOrders } = require("../controllers/dashboardController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get(
  "/stats",
  auth,
  role('admin'),
  getDashboardStats
);

router.get(
  '/recent-orders',
  auth,
  role('admin'),
  getRecentOrders
);


module.exports = router;