const express = require('express');

const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  getOrderDetails,
  updateOrderStatus,
 filterOrders
} = require('../controllers/orderController');

const auth = require('../middleware/authMiddleware');
const role = require("../middleware/roleMiddleware");
const upload = require('../middleware/uploadMiddleware');
const { placeOrderValidaion, stateUpdateValidation } = require('../validation/orderValidaion');

router.post(
  '/',
  auth,
  placeOrderValidaion,
  placeOrder
);

router.get(
  '/my-orders',
  auth,
  getMyOrders
);

router.get(
  '/',
  auth,
  role('admin'),
  getAllOrders
);

router.get(
  '/filter',
  auth,
  role('admin'),
  filterOrders
);

router.get(
  '/:id/items',
  auth,
  role('admin'),
  getOrderDetails
);

router.put(
  '/:id/status',
  auth,
  role('admin'),
  stateUpdateValidation,
  updateOrderStatus
);

module.exports = router;