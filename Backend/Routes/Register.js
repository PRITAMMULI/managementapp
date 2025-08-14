const path = require("path");
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const multer = require("multer");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const User = require("../Schemas/UserSchema")
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now();
    cb(null, uniqueSuffix + file.originalname);
  },
});

require("../Schemas/UserSchema");
const pdfSchema = mongoose.model("User");

const upload = multer({ storage });

router.post("/register", upload.single("file"), async (req, res) => {
  console.log("ok123");
  try {
    const { email, password, role, title } = req.body;
    const fileName = req.file.filename;

    console.log("title", title);
    console.log("filename", fileName);
    const hashpass = bcrypt.hashSync(password, 10);

    const olduser = await User.findOne({ email });

    if (olduser) {
      return res
        .status(400)
        .send({ error: "User already exists", olduser, status: 400 });
    }
    const newUser = new User({
      email: email,
      password: hashpass,
      // isMFAActive: false,
      role,
      title: title,
      pdf: fileName,
    });

    // console.log("new user", newUser);
    const user = newUser.save();

    res
      .status(200)
      .json({ message: "User registered successfully", newUser, status: 200 });
    // . send(newUser);
  } catch (error) {
    res
      .status(500)
      .send({ error: "Internal Server Error", message: error.message });
  }
});

module.exports = router;