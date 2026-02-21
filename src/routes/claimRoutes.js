const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createClaim, getClaims } = require('../controllers/claimController');

router.post('/', auth, createClaim);
router.get('/', auth, getClaims);

module.exports = router;