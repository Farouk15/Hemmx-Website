const express = require('express');
const router = express.Router();
const PromoCodeController = require('../../controllers/admin/promo_code.controller');

router.get('/',(req,res)=>{
    PromoCodeController.index(req, res);
})

router.get('/create',(req,res)=>{
    PromoCodeController.create(req, res);
})

router.get('/show',(req,res)=>{
    PromoCodeController.show(req, res);
})

router.post('/store',(req,res)=>{
    PromoCodeController.store(req, res);
})

router.post('/update',(req,res)=>{
    PromoCodeController.update(req, res);   
})

router.get('/destroy',(req,res)=>{
    PromoCodeController.destroy(req, res);
})

module.exports = router;