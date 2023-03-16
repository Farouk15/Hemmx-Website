const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const InstructorController = require('../../controllers/admin/instructors.controller');

const I_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../public/uploads/instructors/');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})

const upload_instructor = multer({storage: I_storage});

router.get('/',(req,res)=>{
    InstructorController.index(req, res);
})

router.get('/create',(req,res)=>{
    InstructorController.create(req, res);
})

router.get('/show',(req,res)=>{
    InstructorController.show(req, res)
})

router.post('/store',  upload_instructor.single('image') ,(req,res)=>{
    req.body.image = req.file.filename;
    InstructorController.store(req, res);
})

router.post('/update', upload_instructor.single('image') ,(req,res)=>{
    InstructorController.update(req, res);
})

router.get('/destroy',(req,res)=>{
    InstructorController.destroy(req, res);
})

router.get('/count',(req,res)=>{
    InstructorController.count(req, res);
})

module.exports = router;