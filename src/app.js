const express = require("express");
const app = express();

app.get("/a{b}c", (req, res) => {
  //b is optional
  console.log(req.params); //used for route parameters dynamically by usig colon(:) in the route
  console.log(req.query); //used for query parameters by using question mark(?) in the route
  res.send({ firstName: "salih", lastName: "saa" });
});
app.listen(3001, () => {
  console.log("server is running port on 3001");
});
