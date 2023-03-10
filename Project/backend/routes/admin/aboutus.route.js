const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const AboutusController = require('../../controllers/admin/aboutus.controller');

const Us_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../public/uploads/about_us');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname)); 
    }
})

const upload_aboutUs = multer({storage: Us_storage});

router.get('/',(req,res)=>{
    AboutusController.index(req, res);
})

router.post('/update', upload_aboutUs.single('image'), (req,res)=>{
    AboutusController.update(req, res);
})

router.get('/show',(req,res)=>{
    AboutusController.show(req, res);
})

module.exports = router;