const Message = require('../models/messages.model');

class MessageController {

    static index(req, res) {
        Message.all().then(data=>{
            res.send({'results': data})
        });
    }

    static show(req, res) {
        Message.show().then(data=>{
            res.send({'results': data})
        });
    }

    static store(req, res) {
        Message.create(req.body).then(data=>{
            res.status(200).send({"results":'done'});
        });
    }

    static destroy(req, res) {
        Message.destroy(req.query.id).then(data=>{
            res.redirect('/admin/pages/messages/index.html');
        });
    }

    static update(req, res) {
        Message.update(req.query).then(data=>{
            res.redirect('/admin/pages/messages/index.html');
        });
    }

}

module.exports = MessageController;