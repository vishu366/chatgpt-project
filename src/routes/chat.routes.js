const express = require('express');
const { authuser } = require('../middlewares/auth.middle');
const chatuser = require('../controllers/chat.controllers');
const router = express.Router();




router.post('/', authuser, chatuser);

module.exports = router



