const AboutUs = require("../../models/aboutus.model");
const Course = require("../../models/course.model");
const Track = require("../../models/tracks.model");
const Instructor = require("../../models/instructors.model");
const New = require("../../models/latest_news.model");
const Message = require("../../models/messages.model");
const Student = require("../../models/students.model");
const Achievement = require("../../models/achievement.model");
const users  = require('../../models/user/user.model');
const jwt = require('jsonwebtoken');


class UserViewsController {
    static index(req, res) {
        AboutUs.find(1).then(aboutus=>{
            Course.all().then(courses=>{
                New.all().then(news=>{
                    Instructor.all().then(instructors=>{
                        Message.show().then(messages=>{
                            res.render('user/index', {aboutus: aboutus, courses: courses, news: news, instructors: instructors, messages: messages, currentPage: 'home'});
                        })
                    })
                })
            })
        })
    }

    static login(req, res) {
        res.render('user/login', {currentPage: "login"});
    }

    static register(req, res) {
        res.render('user/register', {currentPage: "register"});
    }

    static about(req, res) {
        const token = req.cookies.jwt;
        jwt.verify(token, 'hemmx secret token', (err, decodedToken) => {
            if (err) {
              console.log(err.message);
              return res.redirect('user/login');
            } else {
                AboutUs.find(1).then(aboutus=>{
                    users.find(decodedToken.email).then(data=>{
                        res.render('user/about', {aboutus: aboutus, currentPage: 'about', data: data});
                    })
                })
            }
        });
        
    }

    static contact(req, res) {
        res.render('user/contact', {currentPage: 'contact'});
    }

    static events(req, res) {
        Achievement.event().then(events=>{
            events.forEach(event=>{
                event.img = JSON.parse(event.img)
            })
            res.render('user/events', {events: events, currentPage: 'events'});
        })
    }

    static competitions(req, res) {
        Achievement.competition().then(competitions=>{
            competitions.forEach(competition=>{
                competition.img = JSON.parse(competition.img)
            })
            res.render('user/competitions', {competitions: competitions, currentPage: 'comeptitions'});
        })
    }

    static instructors(req, res) {
        Instructor.all().then(instructors=>{
            res.render('user/instructors', {instructors: instructors, currentPage: 'instructors'});
        })
    }

    static courses(req, res) {
        Course.all().then(courses=>{
            Track.all().then(tracks=>{
                Track.tracks_courses(tracks).then(track_courses=>{
                    res.render('user/courses', {courses: courses, tracks: track_courses, currentPage: 'courses'});
                })
            })
        })
    }

    static track_details(req, res) {
        Track.find(req.params.id).then(track=>{
            Track.tracks_courses(track).then(track_courses=>{
                res.render('user/track_details', {track: track_courses, currentPage: 'track_details'});
            })
        })
    }
}

module.exports = UserViewsController;
