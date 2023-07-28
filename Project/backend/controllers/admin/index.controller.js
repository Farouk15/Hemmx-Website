const Category = require('../../models/category.model');
const Course = require('../../models/course.model');
const Instructor = require('../../models/instructors.model');
const Track = require('../../models/tracks.model');
const Achievement = require('../../models/achievement.model');
const Authorization = require('../../middleware/Authorization');

class IndexController {
    
    static index(req, res) {
        Category.chartData().then(data=>{
            let category_names = [];
            let course_count = [];
            for(let i =0; i<data.length; i++) {
                category_names.push(data[i].name);
                course_count.push(data[i].course_count)
            }
            Course.count().then(courses=>{
                Instructor.count().then(instructors=>{
                    Track.count().then(tracks=>{
                        Achievement.count().then(achievements=>{
                            if(res.locals.isLoggedIn) {
                                if(res.locals.type == "admin") {
                                    Authorization.checkAdmin(req, res).then(admin => {
                                        res.render('admin/pages', {names: category_names, count: course_count, courses_count: courses, instructors_count: instructors, tracks_count: tracks, achievements_count: achievements, admin: admin});
                                    })
                                } else {
                                    res.redirect('/login')
                                }
                            } else {
                                res.redirect('/dashboard/login')
                            }
                        })
                    })
                })
            })
        });
    }

    static login(req, res) {
        if(res.locals.isLoggedIn && res.locals.type == "admin") {
            res.redirect('/dashboard')
        } else {
            if(res.locals.type == "user") {
                res.redirect('/login')
            }
            res.render('admin/pages/admins/login', {admin: null});
        }
    }

    static profile(req, res) {
        if(res.locals.isLoggedIn) {
            if(res.locals.type == "admin") {
                Authorization.checkAdmin(req, res).then(admin => {
                    res.render('admin/pages/profile', {admin: admin});
                })
            } else {
                res.redirect('/login')
            }
        } else {
            res.redirect('/')
        }
    }
}

module.exports = IndexController;