const express = require("express");
const app = express();
const adminAuth = require("./middlewares/auth");

const User = require("./models/user");
const connectDB = require("./config/database");
app.use("/user", adminAuth); //dummy middleware for authentication

app.use(express.json()); //middleware to parse incoming JSON requests
app.post("/signup", async (req, res) => {
  try {
    const userObj = req.body; //getting the user object from the request body (postman or frontend)

    const UserInstance = new User(userObj); // creating a new instance of the user model with the user object
    await UserInstance.save(); //it returns a promise so use await using save method to save the user object to the database

    res.status(200).send("user created succesfully");
  } catch (err) {
    res.status(500).send("Error creating user:" + err.message);
  }
});
//   try {
//     const userObj = {
//       firstName: "Salih chai",
//       lastName: "Mohammed",
//       password: "12344",
//       emailId: "salih@example.com",
//     };

//     const UserInstance = new User(userObj); // creating a new instance of the user model with the user object
//     await UserInstance.save(); //it returns a promise so use await using save method to save the user object to the database

//     res.status(200).send("user created succesfully");
//   } catch (err) {
//     res.status(500).send("Error creating user:" + err.message);
//   }
// });

connectDB()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(3001, () => {
      console.log("Server is running on port 3001");
    });
  })
  .catch((err) => {
    console.log("Database connection failed", err.message);
  });
