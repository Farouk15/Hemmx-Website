const express = require('express');
const router = express.Router();
const IndexController = require('../../controllers/admin/index.controller'); 

router.get('/',(req,res)=>{
    IndexController.index(req, res);
})

module.exports = router;