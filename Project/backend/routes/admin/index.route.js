const express = require('express');
const adminsController = require('../../controllers/admin/admins.controller');
const router = express.Router();
const IndexController = require('../../controllers/admin/index.controller'); 

router.get('/',(req,res)=>{
    IndexController.index(req, res);
})

router.get('/login',(req,res)=>{
    IndexController.login(req, res);
})

router.get('/logout',(req,res)=>{
    adminsController.logout(req, res);
})

router.get('/profile', (req,res)=>{
    IndexController.profile(req, res);
})

module.exports = router;