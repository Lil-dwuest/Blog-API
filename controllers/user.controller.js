const UserModel = require('../models/user.model');
const Joi = require("joi");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const registerUser = async (req, res, next) => {
 
 const registerSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().required()
 });

 const {error} = registerSchema.validate(req.body);
 if (error) {
  return res.status(400).json({message: error.details[0].message})
 }
 
 try {
  const {email, password, name} = req.body

  const existingUser = await UserModel.findOne({email: email});
  
  if (existingUser) {
    return res.status(400).json({message: "User already exist"})
  }

  const salt = await bcrypt.genSalt(12);
  const hashed = await bcrypt.hash(password, salt);

  const user = new UserModel({
   email: email,
   password: hashed,
   name: name
  })

  await user.save();

  return res.status(200).json({
   message: "User registered successfully"
  })
 } catch (error) {
  next(error);
 }
};

const LoginUser = async (req, res, next) => {
 const LoginSchema = Joi.object({
   email: Joi.string().email().required(),
   password: Joi.string().required()
 });

 const {error} = LoginSchema.validate(req.body);
 if (error) {
  return res.status(400).json({message: error.details[0].message})
 }

 try {
  const {email, password} = req.body

  const user = await UserModel.findOne({email: email})

  if (!user) {
   return res.status(404).json({message: 'User does not exist'})
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = jwt.sign(
   {userId: user._id, name: user.name }, //payload
   process.env.JWT_SECRET, // secret
   { expiresIn: '7d' } //options
  );

  const resUser = {
    _id: user._id,
    email: user.email,
    name: user.name,
  }

  return res.status(200).json({
   message: "Logged In",
   user: resUser,
   token
  })
 } catch (error) {
  next(error);
 }
};

module.exports = { LoginUser, registerUser  };