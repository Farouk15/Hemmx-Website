const AboutUs = require("../../models/aboutus.model");
const Course = require("../../models/course.model");
const Track = require("../../models/tracks.model");
const Instructor = require("../../models/instructors.model");
const New = require("../../models/latest_news.model");
const Message = require("../../models/messages.model");
const Student = require("../../models/students.model");
const Achievement = require("../../models/achievement.model");
const users  = require('../../models/user.model');
const jwt = require('jsonwebtoken');
const Authorization = require("../../middleware/Authorization");

class UserViewsController {
    static index(req, res) {
        AboutUs.find(1).then(aboutus=>{
            Course.all().then(courses=>{
                New.all().then(news=>{
                    Instructor.all().then(instructors=>{
                        Message.show().then(messages=>{
                            if(res.locals.isLoggedIn) {
                                Authorization.checkUser(req, res).then(user => {
                                    res.render('user/index', {aboutus: aboutus, courses: courses, news: news, instructors: instructors, messages: messages, user: user, currentPage: 'home'});
                                })
                            } else {
                                res.render('user/index', {aboutus: aboutus, courses: courses, news: news, instructors: instructors, messages: messages, currentPage: 'home'});
                            }
                        })
                    })
                })
            })
        })
    }

    static login(req, res) {
        if(res.locals.isLoggedIn && res.locals.type == "user") {
            Authorization.checkUser(req, res).then(user => {
                res.redirect('/')
            })
        } else {
            res.render('user/login', {currentPage: "login"});
        }
    }

    static register(req, res) {
        if(res.locals.isLoggedIn) {
            Authorization.checkUser(req, res).then(user => {
                res.redirect('/')
            })
        } else {
            res.render('user/register', {currentPage: "register"});
        }
    }

    static about(req, res) {
        AboutUs.find(1).then(aboutus=>{
            if(res.locals.isLoggedIn) {
                Authorization.checkUser(req, res).then(user => {
                    res.render('user/about', {user: user, aboutus: aboutus, currentPage: 'about'});
                })
            } else {
                res.render('user/about', {aboutus: aboutus, currentPage: 'about'});
            }
        })
    }

    static contact(req, res) {
        if(res.locals.isLoggedIn) {
            Authorization.checkUser(req, res).then(user => {
                res.render('user/contact', {user: user, currentPage: 'contact'});
            })
        } else {
            res.render('user/contact', {currentPage: 'contact'});
        }
    }

    static events(req, res) {
        Achievement.event().then(events=>{
            events.forEach(event=>{
                event.img = JSON.parse(event.img)
            })
            if(res.locals.isLoggedIn) {
                Authorization.checkUser(req, res).then(user => {
                    res.render('user/events', {events: events, user: user, currentPage: 'events'});
                })
            } else {
                res.render('user/events', {events: events, currentPage: 'events'});
            }
        })
    }

    static competitions(req, res) {
        Achievement.competition().then(competitions=>{
            competitions.forEach(competition=>{
                competition.img = JSON.parse(competition.img)
            })
            if(res.locals.isLoggedIn) {
                Authorization.checkUser(req, res).then(user => {
                    res.render('user/competitions', {competitions: competitions, user: user, currentPage: 'competitions'});
                })
            } else {
                res.render('user/competitions', {competitions: competitions, currentPage: 'competitions'});
            }
        })
    }

    static instructors(req, res) {
        Instructor.all().then(instructors=>{
            if(res.locals.isLoggedIn) {
                Authorization.checkUser(req, res).then(user => {
                    res.render('user/instructors', {instructors: instructors, user: user, currentPage: 'instructors'});
                })
            } else {
                res.render('user/instructors', {instructors: instructors, currentPage: 'instructors'});
            }
        })
    }

    static courses(req, res) {
        Course.all().then(courses=>{
            Track.all().then(tracks=>{
                Track.tracks_courses(tracks).then(track_courses=>{
                    if(res.locals.isLoggedIn) {
                        Authorization.checkUser(req, res).then(user => {
                            res.render('user/courses', {courses: courses, tracks: track_courses, user: user, currentPage: 'courses'});
                        })
                    } else {
                        res.render('user/courses', {courses: courses, tracks: track_courses, currentPage: 'courses'});
                    }
                })
            })
        })
    }

    static track_details(req, res) {
        Track.find(req.params.id).then(track=>{
            Track.tracks_courses(track).then(track_courses=>{
                if(res.locals.isLoggedIn) {
                    Authorization.checkUser(req, res).then(user => {
                        res.render('user/track_details', {track: track_courses, user: user, currentPage: 'track_details'});
                    })
                } else {
                    res.render('user/track_details', {track: track_courses, currentPage: 'track_details'});
                }
            })
        })
    }

    static profile(req, res) {
        if(res.locals.isLoggedIn) {
            Authorization.checkUser(req, res).then(user => {
                res.render('user/profile', {user: user, currentPage: 'profile'});
            })
        } else {
            res.redirect('/')
        }
    }
}

module.exports = UserViewsController;
