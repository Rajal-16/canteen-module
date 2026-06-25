const db = require("../config/db");

exports.getFoods = async (req, res) => {

  try{

  const [foods] =
    await db.query(
      "SELECT * FROM food_items WHERE is_active = TRUE"
    );

  res.status(200).json({
    success: true,
    message: "Foods Fetched Successfully",
    data: foods
  });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });


  }

};

exports.addFood = async (req, res) => {

  const {
    food_name,
    description,
    price
  } = req.body;

    const image_url = req.file
    ? req.file.filename
    : null;

  try{

  await db.query(
    `INSERT INTO food_items
     (food_name,description,price,image_url)
     VALUES(?,?,?,?)`,
    [food_name, description, price,image_url]
  );

  res.json({
    success: true,
    message: "Food Added Successfully"
  });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });


  }
};

exports.updateFood = async (req, res) => {

  const {
    food_name,
    description,
    price
  } = req.body;

   const image_url = req.file
    ? req.file.filename
    : old_image;

  try{

  await db.query(
    `UPDATE food_items
     SET food_name=?,
         description=?,
         price=?,
         image_url=?
     WHERE id=?`,
    [
      food_name,
      description,
      price,
       image_url,
      req.params.id
    ]
  );

  res.status(200).json({
    success: true,
    message: "Food Updated Successfully"
  });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });


  }

};

exports.deleteFood = async (req, res) => {

  try {

    const { id } = req.params;

    await db.query(
      "UPDATE food_items SET is_active = FALSE WHERE id=?",
      [id]
    );

    res.status(200).json({
      success: true,
      message: "item Deleted Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

exports.getFoodById = async (req, res) => {

  try {

    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM food_items WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {

      return res.status(404).json({
        success: false,
        message: "Food Not Found"
      });


    }

    res.status(200).json({
      success: true,
      message: "Food Details Fetched Successfully",
      data: rows[0]
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

exports.filterFoods = async (req, res) => {

  try {

    let {
      page = 1,
      limit = 5,

      globalSearch = '',

      id = '',
      foodName = '',
      description = '',
      price = '',

      sortBy = 'id',
      sortOrder = 'ASC'

    } = req.query;

    page = Number(page);
    limit = Number(limit);

    const offset = (page - 1) * limit;

    const allowedColumns = [
      'id',
      'food_name'
    ];

    if (!allowedColumns.includes(sortBy)) {
      sortBy = 'id';
    }

    const [foods] = await db.query(
      `
      SELECT *

      FROM food_items

      WHERE

      (
        CAST(id AS CHAR) LIKE ?
        OR food_name LIKE ?
        OR description LIKE ?
        OR price LIKE ?
      )

      AND CAST(id AS CHAR) LIKE ?
      AND food_name LIKE ?
      AND description LIKE ?
       AND price LIKE ?
       AND is_active=true

      ORDER BY ${sortBy} ${sortOrder}

      LIMIT ?
      OFFSET ?
      `,
      [
        `%${globalSearch}%`,
        `%${globalSearch}%`,
        `%${globalSearch}%`,
        `%${globalSearch}%`,


        `%${id}%`,
        `%${foodName}%`,
        `%${description}%`,
         `%${price}%`,

        limit,
        offset
      ]
    );

    const [countRows] = await db.query(
      `
      SELECT COUNT(*) total

      FROM food_items

      WHERE

      (
        CAST(id AS CHAR) LIKE ?
        OR food_name LIKE ?
        OR description LIKE ?
        OR price LIKE ?
      )

      AND CAST(id AS CHAR) LIKE ?
      AND food_name LIKE ?
      AND description LIKE ?
      AND price LIKE ?
      AND is_active=true;
      `,
      [
        `%${globalSearch}%`,
        `%${globalSearch}%`,
        `%${globalSearch}%`,
        `%${globalSearch}%`,

        `%${id}%`,
        `%${foodName}%`,
        `%${description}%`,
        `%${price}%`,
      ]
    );

    res.status(200).json({

      success: true,

      data: foods,

      currentPage: page,

      totalPages:Math.ceil( countRows[0].total /limit)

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

exports.deleteAllFoods = async (req, res) => {

  try {

    await db.query(
      `UPDATE food_items SET is_active = FALSE WHERE id>0`
    );

    res.status(200).json({
      success: true,
      message: 'All foods deleted successfully'
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });

  }

};