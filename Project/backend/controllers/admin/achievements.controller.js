const Achievement = require('../../models/achievement.model');
const fs = require('fs');
const Authorization = require('../../middleware/Authorization');

class AchievementsController {

    static index(req, res) {
        Achievement.all().then(data=>{
            data.forEach(elem=>{
                elem.img = JSON.parse(elem.img)
            })
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/achievements',{records: data, admin: admin})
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
                    res.render('admin/pages/achievements/create', {admin: admin});
                })
            } else {
                res.redirect('/login')
            }
        } else {
            res.redirect('/dashboard/login')
        }
    }

    static show(req, res) {
        Achievement.find(req.query.id).then(data=>{
            data[0].img = JSON.parse(data[0].img)
            res.send({'results': data})
        });
    }

    static store(req, res) {     
        let image =[];
        req.files.forEach((elem)=>{
            image.push(elem.filename)
        })
        req.body.img = JSON.stringify({'data':image});
        Achievement.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/achievements');
        });
    }

    static destroy(req, res) {
        Achievement.find(req.query.id).then(data=>{
            data[0].img = JSON.parse(data[0].img)
            data[0].img.data.forEach((elem)=>{
                fs.unlink("../public/uploads/achievements/"+elem, (err)=>{console.log(err)});
            })
            Achievement.destroy(req.query.id).then(data=>{
                res.redirect('http://localhost:2005/dashboard/achievements');
            });
        });
    }

    static destroyImage(req, res) {
        fs.unlink("../public/uploads/achievements/"+req.query.img, (err)=>{console.log(err)});
        Achievement.find(req.query.id).then(data=>{
            data[0].img = JSON.parse(data[0].img)
            data[0].img.data.splice(data[0].img.data.indexOf(req.query.img), 1)
            Achievement.update({'img':JSON.stringify({'data':data[0].img.data}), 'id': req.query.id}).then(data=>{
                res.status(200).send({"results":'done'})
            });
        });
    }

    static update(req, res) {
        Achievement.find(req.body.id).then(data=>{
            data[0].img = JSON.parse(data[0].img)
            if(req.files.length){
                req.files.forEach((elem)=>{
                    data[0].img.data.push(elem.filename)
                })
            }
            req.body.img = JSON.stringify(data[0].img)
            Achievement.update(req.body).then(data=>{
                res.redirect('http://localhost:2005/dashboard/achievements');
            });
        })
    }

    static count(req, res) {
        Achievement.count().then(data=>{
            res.send({'results': data})
        });
    }

    static competition(req, res) {
        Achievement.competition().then(data=>{
            data.forEach(elem=>{
                elem.img = JSON.parse(elem.img)
            })
            res.send({'results': data})
        });
    }

    static event(req, res) {
        Achievement.event().then(data=>{
            data.forEach(elem=>{
                elem.img = JSON.parse(elem.img)
            })
            res.send(data)
        });
    }
}

module.exports = AchievementsController;
