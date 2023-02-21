const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const CourseController = require('../controllers/courses.controller');

const C_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/courses');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})

const upload_courses = multer({storage: C_storage});

router.get('/', (req, res)=>{
    CourseController.index(req, res);
})

router.get('/show',(req,res)=>{
    CourseController.show(req, res);
})

router.post('/store', upload_courses.single('image') ,(req,res)=>{
    req.body.image = req.file.filename;
    CourseController.store(req, res);
})

//==================== Edit course to Database ================================
router.post('/update', upload_courses.single('image'), (req,res)=>{
    CourseController.update(req, res);   
})

router.get('/destroy',(req,res)=>{
    CourseController.destroy(req, res);
})

router.get('/count',(req,res)=>{
    CourseController.count(req, res);
})

module.exports = router;