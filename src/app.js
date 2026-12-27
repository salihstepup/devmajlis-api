const express = require("express");
const app = express();

// app.use("/", (req, res) => {
//   res.send("hello Ok okm");
// });
// app.use("/sal/33", (req, res) => {
//   res.send("hello salih33");
// });

app.use("/ok", (req, res) => {
  //route order matters
  res.send("hello salih1");
});
app.post("/ok", (req, res) => {
  console.log("Data added succesfully");
  res.send("Data added succesfully");
});
// app.use("/ok", (req, res) => {
//   //route order matters
//   res.send("hello salih1");
// });

app.get("/ok", (req, res) => {
  res.send("hello okm");
});

// app.post("/bol", (req, res) => {
//   res.send("Data added succesfully");
// });
app.use("/sal/33", (req, res) => {
  res.send("hello salih");
});
app.use("/", (req, res) => {
  res.send("hello okm");
});
app.use("/ok", (req, res) => {
  res.send("hello Ok");
});
app.listen(3001, () => {
  console.log("server is running port on 3001");
});
