const express = require('express');
const router = express.Router();
const adminsController = require('../../controllers/admin/admins.controller');

router.get('/',(req,res)=>{
    adminsController.index(req, res);
});

router.get('/create',(req,res)=>{
    adminsController.create(req, res);
})

router.get('/show',(req,res)=>{
    adminsController.show(req, res);
})

router.post('/store', (req,res)=>{
    adminsController.store(req, res);
})

router.post('/update', (req,res)=>{
    adminsController.update(req, res);
})

router.post('/updateProfile', (req,res)=>{
    adminsController.updateProfile(req, res);
})

router.get('/destroy',(req,res)=>{
    adminsController.destroy(req, res)
})

router.post('/login',(req,res)=>{
    adminsController.login(req, res)
})

module.exports = router;