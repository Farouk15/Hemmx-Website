const express = require('express');
const router = express.Router();
const UserempformController = require('../../controllers/user/empform.controller');

const multer = require('multer');
const uuid = require("uuid");
const path = require("path");

const A_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../public/uploads/empform');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const upload_achievement = multer({storage: A_storage});
router.get('/', (req,res)=>{
    UserempformController.create(req, res);
})
router.post('/store', upload_achievement.array('cv') ,(req,res)=>{
    UserempformController.store(req, res);
})

module.exports = router;