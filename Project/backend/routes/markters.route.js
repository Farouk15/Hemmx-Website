const express = require('express');
const router = express.Router();
const MarktersController = require('../controllers/markters.controller');

router.get('/', (req,res)=>{
    MarktersController.index(req, res);
})

module.exports = router;