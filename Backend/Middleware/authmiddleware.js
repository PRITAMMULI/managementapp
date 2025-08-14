const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  let token;
  const authHeader = req.headers.Authorization || req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer")) {
    token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(400).send("Token not found");
    }
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    console.log("decoded", req.user);
    res.send(req.user);
    next();
  } catch (error) {
    return res.status(400).send("Invalid token");
  }
};

module.exports = verifyToken;
