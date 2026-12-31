const express = require("express");
const app = express();
const adminAuth = require("./middlewares/auth");
const bcrypt = require("bcrypt");
const User = require("./models/user");
const connectDB = require("./config/database");
//app.use("/user", adminAuth); //dummy middleware for authentication

const { validateSignUpData } = require("./utils/validation");

app.use(express.json()); //middleware to parse incoming JSON requests
// app.post("/signup", async (req, res) => {
//   try {
//     //validation of data

//     validateSignupData(req); //every req com under checking
//     console.log("sal", req);
//     const { firstName, lastName, emailId, password } = req.body;
//     //Encrypt the password

//     const passwordHash = await bcrypt.Hash(password, 10);

//     console.log("hash", passwordHash);

//     //create a new instance of the user model

//     //const userObj = req.body; //getting the user object from the request body (postman or frontend)

//     const UserInstance = new User({
//       firstName,
//       lastName,
//       emailId,
//       password: passwordHash,
//     }); // creating a new instance of the user model with the user object
//     await UserInstance.save(); //it returns a promise so use await using save method to save the user object to the database

//     res.status(200).send("user created succesfully");
//   } catch (err) {
//     if (err.code === 11000) {
//       //error due to duplicate, id duplicate comes wll get this code error
//       return res.status(409).send("Email already exists");
//     }
//     res.status(400).send("ERROR", +err.message);
//   }

//   // catch (err) {
//   //   res.status(500).send("Error creating user:" + err.message);
//   // }
// });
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
app.post("/signup", async (req, res) => {
  try {
    // 1. Validate incoming data
    validateSignUpData(req); //req used here beco in this fn we are using req.body, if we use req,body here then in fn use data

    // 2. Extract user details
    const { firstName, lastName, emailId, password } = req.body;

    // 3. Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    // 4. Create a new user instance
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });

    // 5. Save user to database
    await user.save();

    // 6. Send success response
    return res.status(201).send("User created successfully");
  } catch (err) {
    console.error("Signup Error:", err.message);

    // Handle duplicate email
    if (err.code === 11000) {
      return res.status(409).send("Email already exists");
    }

    // Handle validation errors
    return res.status(400).send("Signup failed: " + err.message);
  }
});

//login a user

app.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const userlogin = await User.findOne({ emailId: emailId }); //findOne() returns the entire matching document.

    if (!userlogin) {
      throw new Error("EMail id is not present");
    }
    // Compare entered password with stored hashed password
    const IspasswordValid = await bcrypt.compare(password, userlogin.password); //findOne() returns the entire matching document.

    // true; // Password matches
    // false; // Password doesn't match

    if (IspasswordValid) {
      res.status(200).send("user login succesfully");
    } else {
      throw new Error("password incorrect");
    }
  } catch (err) {
    res.status(404).send("ERROR : " + err.message);
  }
});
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
  try {
    // Get userId separately from the update fields
    const { userId, ...updatedData } = req.body;

    // 1. Check userId
    if (!userId) {
      return res.status(400).send("Please provide userId");
    }

    // 2. Allowed fields
    const ALLOWED_UPDATES = ["photourl", "about", "gender", "age", "skills"];

    // 3. Check whether all update fields are allowed
    const isUpdateAllowed = Object.keys(updatedData).every((key) =>
      ALLOWED_UPDATES.includes(key),
    );

    if (!isUpdateAllowed || Object.keys(updatedData).length === 0) {
      return res.status(400).send("Update not allowed");
    }

    // 4. Validate skills (maximum 10)
    if (updatedData.skills && updatedData.skills.length > 10) {
      return res.status(400).send("Maximum 10 skills allowed");
    }

    // 5. Update user in MongoDB
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updatedData },
      {
        new: true,
        runValidators: true,
      },
    );

    // 6. Check whether user exists
    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    // 7. Send response
    res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (err) {
    res.status(500).send("Error updating user: " + err.message);
  }
});

// app.patch("/user", async (req, res) => {
//   //app.patch("/user:userId", async (req, res) => {// in case we giving params at that acse handlmng lyk this
//   //const userId = req.params?.userId;
//   const UpdateUserId = req.body.userId; //reading the userId from the request body (postman or frontend)
//   const updatedData = req.body; //reading the updated data from the request body (postman or frontend)
//   console.log("updatedData", updatedData);
//   try {
//     const ALLOWED_UPDATES = ["photourl", "about", "gender", "age", "skills"];
//     const isUpdateAllowed = Object.keys(updatedData).every((k) =>
//       ALLOWED_UPDATES.includes(k),
//     ); //every array fn  using bool value
//     if (!isUpdateAllowed) {
//       throw new Error("Update not allowed");
//     }

//     // if (updatedData?.skills.length > 10) {
//     //   //api validation
//     //   throw new Error("More than 10 skills not allowed");
//     // }
//     if (updatedData.skills && updatedData.skills.length > 10) {
//       return res.status(400).send("Maximum 10 skills allowed");
//     }

//     await User.findByIdAndUpdate(UpdateUserId, updatedData, {
//       new: true,
//       runValidators: true, //use to update old documents also
//     }); //return the updated document new true will return the updated document instead of the old one but not compulsory to use it
//     res.status(200).send("user updated succesfully");
//   } catch (err) {
//     res.status(500).send("Error updating user:" + err.message);
//   }
// });
//console.log(await User.listIndexes());
connectDB()
  .then(async () => {
    console.log("Database connected successfully");
    await User.createIndexes(); //builds the index before the server starts.
    app.listen(3001, () => {
      console.log("Server is running on port 3001");
    });
  })
  .catch((err) => {
    console.log("Database connection failed", err.message);
  });
