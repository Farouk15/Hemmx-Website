const New = require('../../models/latest_news.model');
const fs = require('fs');
const Authorization = require('../../middleware/Authorization');

class NewsController {
    
    static index(req, res) {
        New.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/news', {records: data, admin: admin});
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
                    res.render('admin/pages/news/create', {admin: admin});
                })
            } else {
                res.redirect('/login')
            }
        } else {
            res.redirect('/dashboard/login')
        }
    }

    static show(req, res) {
        New.find(req.query.id).then(course=>{
            res.send({'results': course})
        });
    }

    static store(req, res) {        
        New.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/latest_news');
        });
    }

    static destroy(req, res) {
        New.find(req.query.id).then(data=>{
            fs.unlink("/public/uploads/news/"+data[0].image, (err)=>{console.log(err)});
            New.destroy(req.query.id).then(data=>{
                res.redirect('http://localhost:2005/dashboard/latest_news');
            });
        });
    }

    static update(req, res) {
        New.find(req.body.id).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("/public/uploads/news/"+data[0].image, (err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            New.update(req.body).then(data=>{
                res.redirect('http://localhost:2005/dashboard/latest_news');
            });
        })
    }

    static count(req, res) {
        New.count().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = NewsController;
