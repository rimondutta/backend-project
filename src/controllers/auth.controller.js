const userModel = require ("../models/user.model");
const jwt = require("jsonwebtoken");


/**
 * - user register controller
 * - post /api/auth/register
 */

async function userRegisterController(req, res) {
  try {
    const { email, password, name } = req.body

    const user = await userModel.create({
      email,
      password,
      name
    })

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    )

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    })

    return res.status(201).json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name
      },
      token
    })

  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}


module.exports = {
  userRegisterController
};