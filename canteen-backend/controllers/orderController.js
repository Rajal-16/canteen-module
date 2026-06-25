const db = require('../config/db');

exports.placeOrder = async (req, res) => {

  try {

    const userId = req.user.id;

    const { items } = req.body;

    if (!items || items.length === 0) {

      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });

    }

    let totalAmount = 0;

    for (const item of items) {

      totalAmount +=
        Number(item.price) *
        Number(item.quantity);

    }

    const [orderResult] =
      await db.query(

        `INSERT INTO orders
        (user_id,total_amount)
        VALUES (?,?)`,

        [userId, totalAmount]

      );

    const orderId =
      orderResult.insertId;

    for (const item of items) {

      await db.query(

        `INSERT INTO order_items
        (order_id,food_id,quantity,price)
        VALUES (?,?,?,?)`,

        [
          orderId,
          item.id,
          item.quantity,
          item.price
        ]

      );

    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully'
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message:
        'Server Error'

    });

  }

};

exports.getMyOrders = async (req, res) => {

  try {

    const userId = req.user.id;

    const [orders] = await db.query(

      `SELECT *
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC`,

      [userId]

    );

    for (let order of orders) {

      const [items] = await db.query(

        `SELECT
            oi.quantity,
            oi.price,
            f.food_name
         FROM order_items oi
         JOIN food_items f
           ON oi.food_id = f.id
         WHERE oi.order_id = ?`,

        [order.id]

      );

      order.items = items;

    }

    console.log(JSON.stringify(orders, null, 2));

    res.status(200).json({
      success: true,
      message: "Orders Fetched Successfully",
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

exports.getAllOrders = async (req, res) => {

  try {

    const [orders] = await db.query(

      `SELECT
          o.id,
          o.user_id,
          o.total_amount,
          o.status,
          o.created_at,
          u.full_name

       FROM orders o

       JOIN users u
       ON o.user_id = u.id

       ORDER BY o.created_at DESC`

    );

    

    for (let order of orders) {

      const [items] = await db.query(

        `SELECT
            oi.quantity,
            oi.price,
            f.food_name

         FROM order_items oi

         JOIN food_items f
         ON oi.food_id = f.id

         WHERE oi.order_id = ?`,

        [order.id]

      );

      order.items = items;

    }

    res.status(200).json({
      success: true,
      message: "All Orders Fetched Successfully",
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

exports.getOrderDetails = async (req, res) => {

  try {

    const { id } = req.params;

    const [items] = await db.query(

      `SELECT
          oi.quantity,
          oi.price,
          f.food_name

       FROM order_items oi

       JOIN food_items f
       ON oi.food_id = f.id

       WHERE oi.order_id = ?`,

      [id]

    );

    res.status(200).json({
      success: true,
      message: "Order Details Fetched Successfully",
      data: items
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });

  }

};

exports.updateOrderStatus = async (req, res) => {

  try {

    const { id } = req.params;

    const { status } = req.body;

    if(!id){

      res.status(400).json({
      success: false,
      message: 'Id required'
    });

    }

    await db.query(

      `UPDATE orders
       SET status = ?
       WHERE id = ?`,

      [status, id]

    );

    res.status(200).json({
      success: true,
      message: "Order Status Updated Successfully"
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });

  }

};

exports.filterOrders = async (req, res) => {

  try {

    let {
      page = 1,
      limit = 5,

      globalSearch = '',

      id = '',
      name = '',
      amount = '',
      status = '',
      date = '',

      sortBy = 'created_at',
      sortOrder = 'DESC'

    } = req.query;

    page = Number(page);
    limit = Number(limit);

    const offset =
      (page - 1) * limit;

    const allowedColumns = {
       id: 'o.id',
  full_name: 'u.full_name',
  total_amount: 'o.total_amount',
  created_at: 'o.created_at'
    };

    const orderByColumn = allowedColumns[sortBy] || 'o.created_at';

    const sql = `
      SELECT
        o.id,
        o.total_amount,
        o.status,
        o.created_at,
        u.full_name

      FROM orders o

      JOIN users u
      ON o.user_id = u.id

      WHERE

      (
        CAST(o.id AS CHAR) LIKE ?
        OR u.full_name LIKE ?
        OR CAST(o.total_amount AS CHAR) LIKE ?
        OR o.status LIKE ?
        OR DATE_FORMAT(o.created_at,'%d/%m/%Y') LIKE ?
      )

      AND CAST(o.id AS CHAR) LIKE ?
      AND u.full_name LIKE ?
      AND CAST(o.total_amount AS CHAR) LIKE ?
      AND o.status LIKE ?
      AND DATE_FORMAT(o.created_at,'%d/%m/%Y') LIKE ?

      ORDER BY ${orderByColumn} ${sortOrder}

      LIMIT ?
      OFFSET ?
    `;

    const values = [

      `%${globalSearch}%`,
      `%${globalSearch}%`,
      `%${globalSearch}%`,
      `%${globalSearch}%`,
      `%${globalSearch}%`,

      `%${id}%`,
      `%${name}%`,
      `%${amount}%`,
      `%${status}%`,
      `%${date}%`,

      limit,
      offset
    ];

    const [rows] =
      await db.query(sql, values);

    const [countRows] =
      await db.query(
        `
        SELECT COUNT(*) total

        FROM orders o

        JOIN users u
        ON o.user_id=u.id

        WHERE

        (
          CAST(o.id AS CHAR) LIKE ?
          OR u.full_name LIKE ?
          OR CAST(o.total_amount AS CHAR) LIKE ?
          OR o.status LIKE ?
          OR DATE_FORMAT(o.created_at,'%d/%m/%Y') LIKE ?
        )

        AND CAST(o.id AS CHAR) LIKE ?
        AND u.full_name LIKE ?
        AND CAST(o.total_amount AS CHAR) LIKE ?
        AND o.status LIKE ?
        AND DATE_FORMAT(o.created_at,'%d/%m/%Y') LIKE ?
        `,
        [
          `%${globalSearch}%`,
          `%${globalSearch}%`,
          `%${globalSearch}%`,
          `%${globalSearch}%`,
          `%${globalSearch}%`,

          `%${id}%`,
          `%${name}%`,
          `%${amount}%`,
          `%${status}%`,
          `%${date}%`
        ]
      );

    res.json({

      success: true,

      message:"filtered order successfully",

      data: rows,

      currentPage: page,

      totalPages: Math.ceil(countRows[0].total /limit)

    });

  }
  catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};