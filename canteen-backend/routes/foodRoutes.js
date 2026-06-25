const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const food = require("../controllers/foodController");
const { addUpdateFoodValidation } = require("../validation/foodValidation");
const upload = require('../middleware/uploadMiddleware');

router.get(
  "/",
  auth,
  food.getFoods
);

router.delete(
  '/delete-all',
  auth,
  food.deleteAllFoods
);

router.get(
  '/filter',
  auth,
  food.filterFoods
);

router.get(
  "/:id",
  auth,
  role("admin"),
  food.getFoodById 
);

router.post(
  "/",
  auth,
  addUpdateFoodValidation,
  role("admin"),
   upload.single('image'),
  food.addFood
);

router.put(
  "/:id",
  auth,
  role("admin"),
   upload.single('image'),
  addUpdateFoodValidation,
  food.updateFood
);


router.delete(
  "/:id",
  auth,
  role("admin"),
  food.deleteFood
);



module.exports = router;