const express = require("express");
const app = express();

app.get("/a{b}c", (req, res) => {
  //b is optional becoz express 5 we are  express 5 version
  console.log(req.params); //used for route parameters dynamically by usig colon(:) in the route
  console.log(req.query); //used for query parameters by using question mark(?) in the route
  res.send({ firstName: "salih", lastName: "saa" });
});

app.use(
  "/user",
  (req, res, next) => {
    //[middleware function] middleware function is a function that has access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle. The next middleware function is commonly denoted by a variable named next.
    res.send("user using middleware"); //[] we can use array of middleware functions to handle a route, and each middleware function can perform specific tasks before passing control to the next middleware function in the stack.
    next();
  }, //route chaining is used to handle multiple routes for the same path

  (req, res, next) => {
    console.log("user using middleware 2");

    next(); //next() is used to pass the control to the next middleware function in the stack so thrd route wll print and also aftr that wll reach here and wll get error
    res.send("user using middleware 2");
  },
  (req, res, next) => {
    console.log("thrd route");
    res.send("thrd route");
    next(); //here wll get eror route wll expect another middleware function becoz of using nextbut there is no other middleware function so wll get error
  },
);

app.listen(3001, () => {
  console.log("server is running port on 3001");
});
