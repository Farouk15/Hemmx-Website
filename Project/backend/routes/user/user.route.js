const express = require('express');
const router = express.Router();
const userController = require('../../controllers/user/user.controller');

router.get('/register', (req,res)=>{
    userController.log(req, res);
})
router.get('/login', (req,res)=>{
    userController.reg(req, res);
})
router.post('/register', (req,res)=>{
    userController.register(req, res);
})
router.post('/login', (req,res)=>{
    userController.login(req, res);
})

module.exports = router;