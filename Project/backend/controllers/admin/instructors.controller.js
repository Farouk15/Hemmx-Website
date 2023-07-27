const Instructor = require('../../models/instructors.model');
const fs = require('fs');
const Authorization = require('../../middleware/Authorization');

class InstructorController {
    
    static index(req, res) {
        Instructor.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/instructors', {records: data, admin: admin});
                    })
                } else {
                    res.redirect('/login')
                }
            } else {
                res.redirect('/dashboard/login')
            }
        });
    }

    static create(req, res) {
        if(res.locals.isLoggedIn) {
            if(res.locals.type == "admin") {
                Authorization.checkAdmin(req, res).then(admin => {
                    res.render('admin/pages/instructors/create', {admin: admin});
                })
            } else {
                res.redirect('/login')
            }
        } else {
            res.redirect('/dashboard/login')
        }
    }

    static show(req, res) {
        Instructor.find(req.query.id).then(course=>{
            res.send({'results': course})
        });
    }

    static store(req, res) {        
        Instructor.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/instructor');
        });
    }

    static destroy(req, res) {
        Instructor.find(req.query.id).then(data=>{
            fs.unlink("../public/uploads/instructors/"+data[0].image, (err)=>{console.log(err)});
            Instructor.destroy(req.query.id).then(data=>{
                res.redirect('http://localhost:2005/dashboard/instructor');
            });
        });
    }

    static update(req, res) {
        Instructor.find(req.body.id).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../public/uploads/instructors/"+data[0].image, (err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            Instructor.update(req.body).then(data=>{
                res.redirect('http://localhost:2005/dashboard/instructor');
            });
        })
    }

    static count(req, res) {
        Instructor.count().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = InstructorController;
