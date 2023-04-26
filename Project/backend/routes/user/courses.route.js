const express = require('express');
const router = express.Router();
const CourseController = require('../../controllers/user/courses.controller');

router.get('/',(req,res)=>{
    CourseController.index(req, res);
});

module.exports = router;