const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {

  try {

    const [[users]] = await db.query(
      "SELECT COUNT(*) AS totalUsers FROM users WHERE role_id = 2"
    );

    const [[foods]] = await db.query(
      "SELECT COUNT(*) AS totalFoods FROM food_items where is_active=true"
    );

    const [[orders]] = await db.query(
      "SELECT COUNT(*) AS totalOrders FROM orders"
    );

    const [[revenue]] = await db.query(
      "SELECT IFNULL(SUM(total_amount),0) AS totalRevenue FROM orders"
    );

    res.json({
      success: true,
      message: "Dashboard Stats Fetched Successfully",
     data:{
       totalUsers: users.totalUsers,
      totalFoods: foods.totalFoods,
      totalOrders: orders.totalOrders,
      totalRevenue: revenue.totalRevenue
     }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

exports.getRecentOrders = async (req, res) => {

  try {

    const [orders] = await db.query(

      `SELECT
          o.id,
          o.total_amount,
          o.status,
          o.created_at,
          u.full_name
       FROM orders o
       JOIN users u
         ON o.user_id = u.id
       ORDER BY o.created_at DESC
       LIMIT 5`

    );

    res.status(200).json({
      success: true,
      message: "Recent Orders Fetched Successfully",
      data: orders
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });

  }

};