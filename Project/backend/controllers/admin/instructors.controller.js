const Instructor = require('../../models/instructors.model');
const fs = require('fs');

class InstructorController {
    
    static index(req, res) {
        Instructor.all().then(data=>{
            res.send({'results': data})
        });
    }

    static show(req, res) {
        Instructor.find(req.query.id).then(course=>{
            res.send({'results': course})
        });
    }

    static store(req, res) {        
        Instructor.create(req.body).then(data=>{
            res.redirect('/admin/pages/instructors/index.html');
        });
    }

    static destroy(req, res) {
        Instructor.find(req.query.id).then(data=>{
            fs.unlink("../assets/img/instructors/"+data[0].image, (err)=>{console.log(err)});
            Instructor.destroy(req.query.id).then(data=>{
                res.redirect('/admin/pages/instructors/index.html');
            });
        });
    }

    static update(req, res) {
        Instructor.find(req.body.id).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../assets/img/instructors/"+data[0].image, (err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            Instructor.update(req.body).then(data=>{
                res.redirect('/admin/pages/instructors/index.html');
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
