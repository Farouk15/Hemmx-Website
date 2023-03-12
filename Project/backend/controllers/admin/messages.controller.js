const Message = require('../../models/messages.model');

class MessageController {

    static index(req, res) {
        Message.all().then(data=>{
            res.render('admin/pages/messages',{records: data})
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
