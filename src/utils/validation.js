const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body; //beco while callng using req

  if (!firstName || !lastName) {
    throw new Error("Name is Not valid");
  } else if (firstName.length < 4 || firstName.length > 50) {
    //model also have same check
    throw new Error("firstName should be 4-540 char");
  } else if (!validator.isEmail(emailId)) {
    //not true or not valid mail

    throw new Error("Email is not valid");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("please enter strong password");
  }
};

module.exports = { validateSignUpData };
