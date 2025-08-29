const asyncHandler = require("express-async-handler");


//@access Public
const registerUser = asyncHandler(async (req, res) => {
  res.json({ message: "Register User" });
});


//@access Public
const loginUser = asyncHandler(async (req, res) => {
  res.json({ message: 'Login User' })
})


//@access Private
const currentUser = asyncHandler(async (req, res) => {
  res.json({ message: 'Current User info' })
})


module.exports = { registerUser,loginUser,currentUser };
