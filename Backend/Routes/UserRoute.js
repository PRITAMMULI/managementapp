const express = require("express");
const router = express.Router();
const verifyToken = require("../Middleware/authmiddleware");
const authoriseRole = require("../Middleware/Rolemiddleware");
// only admin
router.get("/admin", verifyToken, authoriseRole("admin"), (req, res) => {
  res.json({ message: "Admin route" });
});

// admin, manager and user
router.get(
  "/member",
  verifyToken,
  authoriseRole("admin", "member"),
  (req, res) => {
    res.json({ message: "member route" });
  }
);

module.exports = router;
