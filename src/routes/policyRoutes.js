const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createPolicy, getPolicies } = require('../controllers/policyController');

router.post('/', auth, createPolicy);
router.get('/', auth, getPolicies);

module.exports = router;