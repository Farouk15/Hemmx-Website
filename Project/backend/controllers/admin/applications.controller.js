const applications = require('../../models/applications.model');
const fs = require('fs');
const nodemailer = require('nodemailer');
const Authorization = require('../../middleware/Authorization');

class applicationsController {

    static index(req, res) {
        applications.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/application',{records: data, admin: admin})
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
        applications.find(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static store(req, res) {     
        applications.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/applications');
        });
    }

    static count(req, res) {
        applications.count().then(data=>{
            res.send({'results': data})
        });
    }

    static competition(req, res) {
        applications.competition().then(data=>{
            data.forEach(elem=>{
                elem.img = JSON.parse(elem.img)
            })
            res.send({'results': data})
        });
    }

    static event(req, res) {
        applications.event().then(data=>{
            data.forEach(elem=>{
                elem.img = JSON.parse(elem.img)
            })
            res.send(data)
        });
    }

    static accept(req, res) {
        
        const transport = nodemailer.createTransport({
            service:"Gmail",
            auth: {
                user:"omarabbas2005@gmail.com",
                pass:"mozcpsmisulmutui"
            },
            tls: {
                rejectUnauthorized: false
            }
        })

        const message = {
            from:'omarabbas2005@gmail.com',
            to: req.query.email,
            subject: "Email Confirmation",
            html: `<h1>You Are Accepted</h1>`
        }

        transport.sendMail(message, (err, data)=>{
            if (err) {
                console.log(err)
            } else {
                applications.update(req.query).then(data=>{
                    res.redirect('http://localhost:2005/dashboard/applications');
                });
            }
        })
    }

    static reject(req, res) {
        const transport = nodemailer.createTransport({
            service:"Gmail",
            auth: {
                user:"omarabbas2005@gmail.com",
                pass:"mozcpsmisulmutui"
            },
            tls: {
                rejectUnauthorized: false
            }
        })

        const message = {
            from:'omarabbas2005@gmail.com',
            to: req.query.email,
            subject: "Email Confirmation",
            html: `<h1>You Are Rejected</h1>`
        }

        transport.sendMail(message, (err, data)=>{
            if (err) {
                console.log(err)
            } else {
                res.redirect('http://localhost:2005/dashboard/applications');
            }
        })
    }
}

module.exports = applicationsController;
