const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { authenticate } = require('../middlewares/auth');

router.get('/', authenticate, categoryController.getAllCategories);

module.exports = router;
