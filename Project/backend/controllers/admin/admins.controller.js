const admins = require('../../models/admin.model');
const hashText = require('../../middleware/hashText');

class adminsController {

    static index(req, res) {
        admins.all().then(data=>{
            res.render('admin/pages/admins',{records: data})
        });
    }

    static show(req, res) {
        admins.find(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static create(req, res) {
        res.render('admin/pages/admins/create');
    }

    static store(req, res) {
        hashText.CreateEncryptText(req.body.password).then(hashedPass=>{
        let user = {
            name: req.body.name,
            email: req.body.email,
            password: hashedPass
        }  
        admins.create(user).then(data=>{
            res.redirect('http://localhost:2005/dashboard/admins');
        });  
        }) 
    }

    static update(req, res) {
        hashText.CreateEncryptText(req.body.password).then(hashedPass=>{
            let user = {
                id: req.body.id,
                name: req.body.name,
                email: req.body.email,
                password: hashedPass
            }  
            admins.update(user).then(data=>{
                res.redirect('http://localhost:2005/dashboard/admins');
            });
        }) 
    }

    static destroy(req, res) {
        admins.destroy(req.query.id).then(data=>{
            res.redirect('http://localhost:2005/dashboard/admins');

        });
    }
}

module.exports = adminsController;