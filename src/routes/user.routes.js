
const express = require('express');
const { registeruer, loginuser } = require('../controllers/user.cantrollers');

const router = express.Router();

router.post('/register', registeruer);
router.post('/login', loginuser)


module.exports = router;