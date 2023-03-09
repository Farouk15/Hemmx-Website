const New = require('../../models/latest_news.model');
const fs = require('fs');

class NewsController {
    
    static index(req, res) {
        New.all().then(data=>{
            res.send({'results': data})
        });
    }

    static show(req, res) {
        New.find(req.query.id).then(course=>{
            res.send({'results': course})
        });
    }

    static store(req, res) {        
        New.create(req.body).then(data=>{
            res.redirect('../admin/pages/news/index.html');
        });
    }

    static destroy(req, res) {
        New.find(req.query.id).then(data=>{
            fs.unlink("../assets/img/news/"+data[0].image, (err)=>{console.log(err)});
            New.destroy(req.query.id).then(data=>{
                res.redirect('../admin/pages/news/index.html');
            });
        });
    }

    static update(req, res) {
        New.find(req.body.id).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../assets/img/news/"+data[0].image, (err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            New.update(req.body).then(data=>{
                res.redirect('../admin/pages/news/index.html');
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
