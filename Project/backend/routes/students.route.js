const express = require('express');
const router = express.Router();
const StudentsController = require('../controllers/students.controller');

router.get('/best', (req,res)=>{
    StudentsController.index(req, res);
})

module.exports = router;