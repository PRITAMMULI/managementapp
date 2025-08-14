const authrosiedRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(400).send("Access Denied");
    }

    next();
  };
};

module.exports = authrosiedRole;
