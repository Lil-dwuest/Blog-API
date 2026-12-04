const express = require("express");
const { registerUser, LoginUser } = require('../controllers/user.controller');

const router = express.Router();

router.post('/auth/sign-up', registerUser);
router.post('/auth/login', LoginUser);

module.exports = router;