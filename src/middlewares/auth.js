const AdminAuth = (req, res, next) => {
  const token = "token";
  const isAuthenticated = token === "token";
  if (!isAuthenticated) {
    res.status(401).send("Unauthorized please do check");
  } else {
    next();
  }
};

module.exports = AdminAuth;
