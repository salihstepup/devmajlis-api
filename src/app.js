const express = require("express");
const app = express();
const adminAuth = require("./middlewares/auth");
app.use("/user", adminAuth);

app.get("/user/profile", (req, res) => {
  res.send("user profile");
});
app.get("/user/deleteUser", (req, res) => {
  res.send("User deleted");
});
app.get("/user/errorhandling", (req, res) => {
  try {
    throw new Error("this is a custom error");
    res.send("this is error");
  } catch (err) {
    res.status(500).send(err.message);
  }
});
app.use("/", (err, req, res, next) => {
  if (err) {
    res.status(500).send("Internal server error");
  }
});
app.listen(3001, () => {
  console.log("server is running port on 3001");
});
