const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const TracksController = require('../../controllers/admin/tracks.controller');

const T_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../public/uploads/tracks');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})

const upload_tracks = multer({storage: T_storage});

router.get('/',(req,res)=>{
    TracksController.index(req, res);
});

router.get('/create',(req,res)=>{
    TracksController.create(req, res);
});

router.get('/show',(req,res)=>{
    TracksController.show(req, res);
})

router.get('/courses/show',(req,res)=>{
    TracksController.track_courses(req, res);
});

router.post('/store', upload_tracks.single('image') ,(req,res)=>{
    TracksController.store(req, res);
})

router.post('/update' ,upload_tracks.single('image') ,(req,res)=>{
    TracksController.update(req, res);
})

router.get('/destroy',(req,res)=>{
    TracksController.destroy(req, res);
})

router.get('/count',(req,res)=>{
    TracksController.count(req, res);
})

module.exports = router;