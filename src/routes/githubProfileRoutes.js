const express = require('express');
const router = express.Router();
const { analyzeProfile, getProfilesList, getSingleProfile } = require('../controllers/githubProfileController');

router.get('/', getProfilesList);
router.post('/:githubUsername', analyzeProfile);
router.get('/:githubUsername', getSingleProfile);

module.exports = router;
