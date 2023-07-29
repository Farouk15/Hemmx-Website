const express = require('express');
const router = express.Router();
const UserViewsController = require('../../controllers/user/userViews.controller');

router.get('/', (req,res)=>{
    UserViewsController.index(req, res);
})

router.get('/register', (req,res)=>{
    UserViewsController.register(req, res);
})

router.get('/login', (req,res)=>{
    UserViewsController.login(req, res);
})

router.get('/courses', (req,res)=>{
    UserViewsController.courses(req, res);
})

router.get('/tracks/:id', (req,res)=>{
    UserViewsController.track_details(req, res);
})

router.get('/events', (req,res)=>{
    UserViewsController.events(req, res);
})

router.get('/competitions', (req,res)=>{
    UserViewsController.competitions(req, res);
})

router.get('/about', (req,res)=>{
    UserViewsController.about(req, res);
})

router.get('/instructors', (req,res)=>{
    UserViewsController.instructors(req, res);
})

router.get('/contact', (req,res)=>{
    UserViewsController.contact(req, res);
})

router.get('/profile', (req,res)=>{
    UserViewsController.profile(req, res);
})

module.exports = router;