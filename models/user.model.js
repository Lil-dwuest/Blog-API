//const { required } = require("joi");

const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
 user: {
  type: mongoose.Schema.Types.ObjectId, 
  ref: "User",
  required: true
 },

 name: {
  type: String,
  required: true,
 },

 email: {
  type: String,
  required: true,
  unique: true,
 },

 password: {
  type: String,
  required: true,
 },
 
}, {timestamps: true});

const UserModel = mongoose.model("user", userSchema);

module.exports = UserModel;