const Instructor = require('../../models/instructors.model');
const fs = require('fs');

class InstructorController {
    
    static index(req, res) {
        Instructor.all().then(data=>{
            res.render('admin/pages/instructors', {records: data});
        });
    }

    static create(req, res) {
        res.render('admin/pages/instructors/create');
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
