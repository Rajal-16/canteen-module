const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const [user] = await db.query(
      `SELECT
        u.*,
        r.role_name
       FROM users u
       JOIN roles r
       ON u.role_id=r.id
       WHERE email=?`,
      [email]
    );

    if(user.length === 0){
      return res.status(400).json({
        success:false,
        message:"Invalid Email"
      });
    }

    const isMatch =
    await bcrypt.compare(
      password,
      user[0].password
    );

    if(!isMatch){
      return res.status(400).json({
        success:false,
        message:"Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id:user[0].id,
        role:user[0].role_name
      },
      process.env.JWT_SECRET,
      {expiresIn:"1d"}
    );

    res.status(200).json({
      success:true,
       message: "Login Successful",
      token,
      role:user[0].role_name
    });

  } catch(error){

    console.log(error);

    res.status(500).json({
      success:false,
      message:"Server Error"
    });

  }
};

exports.register = async (req, res) => {
  try {

    const {
      full_name,
      email,
      password,
      role
    } = req.body;


    const [existingUser] = await db.query(
      "SELECT id FROM users WHERE email=?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    const [roleData] = await db.query(
      "SELECT id FROM roles WHERE role_name=?",
      [role]
    );

    if (roleData.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid role"
      });
    }

    const hashedPassword =await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO users
      (full_name,email,password,role_id)
      VALUES (?,?,?,?)`,
      [
        full_name,
        email,
        hashedPassword,
        roleData[0].id
      ]
    );

    res.status(201).json({
      success: true,
      message: "Registration Successful"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};