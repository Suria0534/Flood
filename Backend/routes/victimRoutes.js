const express = require('express');
const { getVictimRequest } = require('../controllers/victimController.js');
const router = express.Router();

router.get('/:email', getVictimRequest);

module.exports =  router;
