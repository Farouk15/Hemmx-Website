const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const NewsController = require('../../controllers/admin/latest_news.controller');

const N_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../public/uploads/news');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})

const upload_news = multer({storage: N_storage});

router.get('/',(req,res)=>{
    NewsController.index(req, res)
})

router.get('/create',(req,res)=>{
    NewsController.create(req, res)
})

router.get('/show',(req,res)=>{
    NewsController.show(req, res);
})

router.post('/store', upload_news.single('image'), (req,res)=>{
    req.body.image = req.file.filename;
    NewsController.store(req, res);    
})

router.post('/update', upload_news.single('image'), (req,res)=>{
    NewsController.update(req, res);
})

router.get('/destroy',(req,res)=>{
    NewsController.destroy(req, res);
})

module.exports = router;