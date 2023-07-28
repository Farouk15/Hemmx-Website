const Authorization = require('../../middleware/Authorization');
const Message = require('../../models/messages.model');

class MessageController {

    static index(req, res) {
        Message.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/messages',{records: data, admin: admin})
                    })
                } else {
                    res.redirect('/login')
                }
            } else {
                res.redirect('/dashboard/login')
            }
        });
    }

    static show(req, res) {
        Message.show().then(data=>{
            res.send({'results': data})
        });
    }

    static store(req, res) {
        Message.create(req.body).then(data=>{
            res.redirect('/index.html');
        });
    }

    static destroy(req, res) {
        Message.destroy(req.query.id).then(data=>{
            res.redirect('http://localhost:2005/dashboard/message');
        });
    }

    static update(req, res) {
        Message.update(req.query).then(data=>{
            res.redirect('http://localhost:2005/dashboard/message');
        });
    }

}

module.exports = MessageController;
