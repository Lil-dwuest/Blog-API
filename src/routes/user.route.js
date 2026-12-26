const express = require("express");
const { registerUser, LoginUser } = require('../controllers/user.controller');
const { validateRegister, validateLogin } = require("../validations/user.validation");

const router = express.Router();

router.post('/sign-up', validateRegister, registerUser);
router.post('/login', validateLogin, LoginUser);

module.exports = router;