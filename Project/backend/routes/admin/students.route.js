const express = require('express');
const router = express.Router();
const StudentsController = require('../../controllers/admin/students.controller');

router.get('/', (req,res)=>{
    StudentsController.index(req, res);
})

module.exports = router;