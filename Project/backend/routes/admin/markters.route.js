const express = require('express');
const router = express.Router();
const MarktersController = require('../../controllers/admin/markters.controller');

router.get('/', (req,res)=>{
    MarktersController.index(req, res);
})

module.exports = router;