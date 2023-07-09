const express = require('express');
const router = express.Router();
const userController = require('../../controllers/user/user.controller');

router.post('/register', (req,res)=>{
    userController.register(req, res);
})
router.post('/login', (req,res)=>{
    userController.login(req, res);
})
router.get('/logout', (req,res)=>{
    userController.logout(req, res);
})
router.post('/update', (req,res)=>{
    userController.update(req, res);
})
router.get('/confirm', (req,res)=>{
    userController.confirm(req, res);
})

module.exports = router;