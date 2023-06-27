const AboutUs = require("../../models/aboutus.model");
const Course = require("../../models/course.model");
const Track = require("../../models/tracks.model");
const Instructor = require("../../models/instructors.model");
const New = require("../../models/latest_news.model");
const Message = require("../../models/messages.model");
const Student = require("../../models/students.model");
const Achievement = require("../../models/achievement.model");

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
        res.render('user/login');
    }

    static register(req, res) {
        res.render('user/register');
    }

    static about(req, res) {
        AboutUs.find(1).then(aboutus=>{
            res.render('user/about', {aboutus: aboutus, currentPage: 'about'});
        })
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
            Track.tracks_courses().then(tracks=>{
                console.log(tracks);
                res.render('user/courses', {courses: courses, tracks: tracks, currentPage: 'courses'});
            })
        })
    }
}

module.exports = UserViewsController;
