const express = require('express');
const router = express.Router();
const CategoryController = require('../../controllers/admin/category.controller'); 

router.get('/',(req,res)=>{
    CategoryController.index(req, res);
})

router.get('/create',(req,res)=>{
    CategoryController.create(req, res);
})

router.get('/show',(req,res)=>{
    CategoryController.show(req, res);
})

router.post('/store', (req,res)=>{
    CategoryController.store(req, res);
})

router.post('/update', (req,res)=>{
    CategoryController.update(req, res)
})

router.get('/destroy',(req,res)=>{
    CategoryController.destroy(req, res);
})


router.get('/chart', (req, res)=>{
    CategoryController.chart(req, res);
})

module.exports = router;