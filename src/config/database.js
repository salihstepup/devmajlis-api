//mongodb+srv://msalihdev_db_user:JbBznyniGChoEcGe@cluster0.fu39y0w.mongodb.net/
const mongoose = require("mongoose");
//mongoose return promise so we can use async await
const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://msalihdev_db_user:JbBznyniGChoEcGe@cluster0.fu39y0w.mongodb.net/DevMajlis",
  );
};
connectDb()
  .then(() => {
    console.log("Database connected succesfully");
  })
  .catch((err) => {
    console.log("Database connection,failed", err.message);
  });
