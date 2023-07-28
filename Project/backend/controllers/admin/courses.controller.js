const Course = require('../../models/course.model');
const Instructor = require('../../models/instructors.model');
const Category = require('../../models/category.model');
const fs = require('fs');
const Authorization = require('../../middleware/Authorization');

class CourseController {
    
    static index(req, res) {
        Course.all().then(courses=>{
            Instructor.all().then(instructors=>{
                Category.all().then(categories=> {
                    if(res.locals.isLoggedIn) {
                        if(res.locals.type == "admin") {
                            Authorization.checkAdmin(req, res).then(admin => {
                                res.render('admin/pages/courses', {records: courses, instructors: instructors, categories: categories, admin: admin});
                            })
                        } else {
                            res.redirect('/login')
                        }
                    } else {
                        res.redirect('/dashboard/login')
                    }
                })
            })
        });
    }

    static create(req, res) {
        Instructor.all().then(results=>{
            Category.all().then(data=> {
                if(res.locals.isLoggedIn) {
                    if(res.locals.type == "admin") {
                        Authorization.checkAdmin(req, res).then(admin => {
                            res.render('admin/pages/courses/create', {instructors: results, categories: data, admin: admin});
                        })
                    } else {
                        res.redirect('/login')
                    }
                } else {
                    res.redirect('/dashboard/login')
                }
            })
        })
    }

    static show(req, res) {
        Course.find(req.query.id).then(course=>{
            res.send({'results': course})
        });
    }

    static store(req, res) {
        Course.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/courses');
        });
    }

    static destroy(req, res) {
        Course.find(req.query.id).then(data=>{
            fs.unlink("../public/uploads/courses/"+data[0].image, (err)=>{console.log(err)});
            Course.destroy(req.query.id).then(data=>{
                res.redirect('http://localhost:2005/dashboard/courses');
            });
        });
    }

    static update(req, res) {
        Course.find(req.body.id).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../public/uploads/courses/"+data[0].image, (err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            console.log(req.body)
            Course.update(req.body).then(data=>{
                res.redirect('http://localhost:2005/dashboard/courses');
            });
        })
    }

    static count(req, res) {
        Course.count().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = CourseController;
