const express = require('express');
const router = express.Router();
const userController = require('../../controllers/user/user.controller');

router.get('/register', (req,res)=>{
    userController.log(req, res);
})
router.get('/login', (req,res)=>{
    userController.reg(req, res);
})
router.get('/', (req,res)=>{
    HomeController.index(req, res);
})
router.get('/', (req,res)=>{
    HomeController.index(req, res);
})

module.exports = router;