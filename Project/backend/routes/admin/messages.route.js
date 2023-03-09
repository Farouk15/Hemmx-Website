const express = require('express');
const router = express.Router();
const MessageController = require('../../controllers/admin/messages.controller');

router.get('/',(req,res)=>{
    MessageController.index(req, res);
})

router.get('/show',(req,res)=>{
    MessageController.show(req, res);
})

router.get('/destroy',(req,res)=>{
    MessageController.destroy(req, res);
})

router.post('/store',(req,res) => {
    MessageController.store(req, res);
})

router.get('/update',(req,res) => {
    MessageController.update(req, res);
})

module.exports = router;