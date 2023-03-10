const Student = require('../../models/students.model');

class StudentsController {
    
    static index(req, res) {
        Student.all().then(data=>{
            res.send({'results': data})
        });
    }

    static best(req, res) {
        Student.best().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = StudentsController;
