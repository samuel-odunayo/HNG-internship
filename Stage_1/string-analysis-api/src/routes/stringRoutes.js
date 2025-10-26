const express = require('express');
const StringController = require('../Controllers/stringController');

const router = express.Router();

router.post('/strings', StringController.createString);
router.get('/strings/filter-by-natural-language', StringController.filterByNaturalLanguage);
router.get('/strings/:string_value', StringController.getString);
router.get('/strings', StringController.getAllStrings);
router.delete('/strings/:string_value', StringController.deleteString);

module.exports = router;
