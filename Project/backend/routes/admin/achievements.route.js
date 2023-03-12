const express = require('express');
const multer = require('multer');
const uuid = require("uuid");
const path = require("path");
const router = express.Router();
const AchievementsController = require('../../controllers/admin/achievements.controller');

const A_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../public/uploads/achievements');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})

const upload_achievement = multer({storage: A_storage});

router.get('/',(req,res)=>{
    AchievementsController.index(req, res);
})

router.get('/create',(req,res)=>{
    AchievementsController.create(req, res);
})

router.get('/show',(req,res)=>{
    AchievementsController.show(req, res);
})

router.post('/store', upload_achievement.array('img') ,(req,res)=>{
    AchievementsController.store(req, res);
})

router.post('/update', upload_achievement.array('img') ,(req,res)=>{
    AchievementsController.update(req, res);
})

router.get('/destroy',(req,res)=>{
    AchievementsController.destroy(req, res)
})

router.get('/destroyImg', (req,res)=>{
    AchievementsController.destroyImage(req, res);
})

router.get('/event',(req,res)=>{
    AchievementsController.event(req, res);
})

router.get('/comp',(req,res)=>{
    AchievementsController.competition(req, res);
})

router.get('/count',(req,res)=>{
    AchievementsController.count(req, res);
})

module.exports = router;