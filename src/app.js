const express = require("express");
const app = express();

app.use("/sal", (req, res) => {
  res.send("hello salih");
});

app.use("/ok", (req, res) => {
  res.send("hello Ok");
});
app.listen(3000, () => {
  console.log("server is running port on 3000");
});
