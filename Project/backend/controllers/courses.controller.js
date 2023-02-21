const course = require('../models/course.model');
const fs = require('fs');

class CourseController {
    
    static index(req, res) {
        course.all().then(data=>{
            res.send({'results': data})
        });
    }

    static show(req, res) {
        course.find(req.query.id).then(course=>{
            res.send({'results': course})
        });
    }

    static store(req, res) {        
        course.create(req.body).then(data=>{
            res.redirect('/admin/pages/courses/index.html');
        });
    }

    static destroy(req, res) {
        course.find(req.query.id).then(data=>{
            fs.unlink("../assets/img/courses/"+data[0].image, (err)=>{console.log(err)});
            course.destroy(req.query.id).then(data=>{
                res.redirect('/admin/pages/courses/index.html');
            });
        });
    }

    static update(req, res) {
        course.find(req.body.id).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../assets/img/courses/"+data[0].image, (err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            course.update(req.body).then(data=>{
                res.redirect('/admin/pages/courses/index.html');
            });
        })
    }

    static count(req, res) {
        course.count().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = CourseController;
