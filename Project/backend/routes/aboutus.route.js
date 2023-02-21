const express = require('express');
const multer = require('multer');
const mysql = require ('mysql');
const uuid = require("uuid");
const path = require("path");
const fs = require('fs');
const router = express.Router();
const AboutusController = require('../controllers/aboutus.controller');

const Us_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})

const upload_aboutUs = multer({storage: Us_storage});

router.post('/update', upload_aboutUs.single('image'), (req,res)=>{
    AboutusController.update(req, res);
})

router.get('/show',(req,res)=>{
    AboutusController.show(req, res);
})

module.exports = router;