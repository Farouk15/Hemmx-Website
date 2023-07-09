const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const applicationsController = require('../../controllers/admin/applications.controller');

// const A_storage = multer.diskStorage({
//     destination: (req,file,destStorage)=>{
//         destStorage(null,'../public/uploads/applications');
//     },
//     filename: (req,file,fileName)=>{
//         let name = uuid.v1();
//         fileName(null,name+path.extname(file.originalname));
//     }
// });

// const upload_application = multer({storage: A_storage});

router.get('/',(req,res)=>{
    applicationsController.index(req, res);
});

router.get('/create',(req,res)=>{

    applicationsController.create(req, res);
});

router.get('/show',(req,res)=>{
    applicationsController.show(req, res);
});

router.get('/count',(req,res)=>{
    applicationsController.count(req, res);
});

router.get('/accept',(req,res)=>{
    applicationsController.accept(req, res);
});

router.get('/reject',(req,res)=>{
    applicationsController.reject(req, res);
});

module.exports = router;