const express = require('express');
const router = express.Router();
const { hint } = require('../controllers/hintController');

router.post('/', hint);

module.exports = router;
