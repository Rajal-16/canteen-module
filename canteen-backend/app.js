const express = require("express");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads',express.static('uploads'));

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/foods",
  require("./routes/foodRoutes")
);

app.use(
  '/api/orders',
  require("./routes/orderRoutes")
);

app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);

module.exports = app;