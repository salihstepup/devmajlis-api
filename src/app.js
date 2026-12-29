const express = require("express");
const app = express();
const adminAuth = require("./middlewares/auth");

const User = require("./models/user");
const connectDB = require("./config/database");
//app.use("/user", adminAuth); //dummy middleware for authentication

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

//Get user by email

app.get("/user", async (req, res) => {
  try {
    const emailuser = req.body.emailId; //getting the emailId from the request body (postman or frontend)
    if (!emailuser) {
      res.send("Please provide emailId in the request body");
    }
    console.log("sal", emailuser);
    const user = await User.findOne({ emailId: emailuser }); //findOne method returns a promise so we can use await to get the user from the database
    if (user < 1) {
      res.send("user not there");
    } else {
      res.status(200).send(user);
    }

    // const userss = await User.find({ emailId: emailuser }); //find method returns a promise  and array of users so we can use await to get the users from the database
    // if (userss.length === 0) {
    //   res.status(404).send("User not found");
    // } else {
    //   res.status(200).send(userss);
    // }
  } catch (err) {
    res.status(500).send("Error messgae" + err.message);
  }
});

//feed API get/feed get all the users from the database and send it to the frontend

app.get("/feed", async (req, res) => {
  try {
    const users = await User.find({}); //find method returns a promise so we can use await to get the users from the database
    res.status(200).json(users);
  } catch (err) {
    res.status(500).send("Error fetching users:" + err.message);
  }
});

//delete user by emailId

app.delete("/user", async (req, res) => {
  const emailuserId = req.body.userId; //reading the userId from the request body (postman or frontend)
  if (!emailuserId) {
    //put same variable name as userid otherwise it will give error because we are using the same variable name in the findByIdAndDelete method
    res.status(400).send("please provide userId");
  }

  try {
    //await User.findOneAndDelete({ _id: emailuserId }); //findOneAndDelete method returns a promise so we can use await to delete the user from the database
    await User.findByIdAndDelete(emailuserId); //findByIdAndDelete method returns a promise so we can use await to delete the user from the database
    res.status(200).send("userDeleted succesfully");
  } catch (err) {
    res.status(500).send("Error deleting user:" + err.message);
  }
});

//update data of the user

app.patch("/user", async (req, res) => {
  const UpdateUserId = req.body.userId; //reading the userId from the request body (postman or frontend)
  const updatedData = req.body; //reading the updated data from the request body (postman or frontend)
  console.log("updatedData", updatedData);
  try {
    //
    await User.findByIdAndUpdate(UpdateUserId, updatedData, { new: true }); //return the updated document new true will return the updated document instead of the old one but not compulsory to use it
    res.status(200).send("user updated succesfully");
  } catch (err) {
    res.status(500).send("Error updating user:" + err.message);
  }
});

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
