const Student = require('../../models/students.model');
const Authorization = require('../../middleware/Authorization');
class StudentsController {
    
    static index(req, res) {
        Student.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/students',{records: data, admin: admin})
                    })
                } else {
                    res.redirect('/login')
                }
            } else {
                res.redirect('/dashboard/login')
            }
        });
    }

    static best(req, res) {
        Student.best().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = StudentsController;
