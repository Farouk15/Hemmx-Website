const aboutus = require('../../models/aboutus.model');
const fs = require('fs'); 
const Authorization = require('../../middleware/Authorization');

class AboutusController {

    static index(req, res) {
        aboutus.find(1).then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/about_us/create', {records: data, admin: admin});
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
        aboutus.find(1).then(aboutus=>{
            res.send({'results': aboutus})
        });
    }

    static update(req, res) {
        aboutus.find(1).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink('../public/uploads/about_us/'+data[0].image,(err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            aboutus.update(req.body).then(data=>{
                res.redirect('http://localhost:2005/dashboard/aboutus');
            });
        })
    }
}

module.exports = AboutusController;
