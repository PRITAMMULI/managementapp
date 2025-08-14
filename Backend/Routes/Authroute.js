const express = require("express");
const router = express.Router();
const User = require("../Schemas/UserSchema");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// router.post("/register", async (req, res) => {
//   try {
//     const { email, password, name, role } = req.body;

//     console.log(email, password, name, role);
//     const passwordhash = bcrypt.hashSync(password, 10);
//     const olduser = await User.findOne({ email });

//     if (olduser) {
//       console.log(olduser);
//       return res.send({ status: 400, message: "User already exists" });
//     }

//     const newuser = new User({ email, password, name, role });
//     newuser.save();
//     res.send({ status: 200, message: "Account Created Successfully" });
//   } catch (error) {
//     console.log(error);
//   }
// });

router.post("/register", async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Check if user already exists
    const olduser = await User.findOne({ email });
    if (olduser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const passwordhash = bcrypt.hashSync(password, 10);

    // Create new user with hashed password
    const newuser = new User({
      email,
      password: passwordhash, // use hashed password here
      name,
      role,
    });

    await newuser.save();

    res.status(200).json({ message: "Account Created Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log(email, password);

    // 1️⃣ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    console.log(user.password);

    // 2️⃣ Check password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log(isMatch);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    let JWT_SECRET = "secret";
    // 3️⃣ Generate JWT token (expires in 1 hour)
    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET, // Make sure this is set in .env
      { expiresIn: "1h" }
    );

    // 4️⃣ Send token as HTTP-only cookie (expires in 1 hour)
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set to true in production (HTTPS)
      sameSite: "lax",
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    // 5️⃣ Send response
    res.status(200).json({
      message: "Login successful",
      token, // Optional: if you also want it in response body
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
