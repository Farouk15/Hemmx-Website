const PromoCode = require('../../models/promo_code.model');
const Markter = require('../../models/markters.model');
const Authorization = require('../../middleware/Authorization');

class PromoCodeController {

    static index(req, res) {
        Markter.all().then(markters=>{
            PromoCode.all().then(data=>{
                if(res.locals.isLoggedIn) {
                    if(res.locals.type == "admin") {
                        Authorization.checkAdmin(req, res).then(admin => {
                            res.render('admin/pages/promo_code', {records: data, markters: markters, admin: admin});
                        })
                    } else {
                        res.redirect('/login')
                    }
                } else {
                    res.redirect('/dashboard/login')
                }
            })
        });
    }

    static show(req, res) {
        PromoCode.show(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static create(req, res) {
        Markter.all().then(markters=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/promo_code/create', {markters: markters, admin: admin});
                    })
                } else {
                    res.redirect('/login')
                }
            } else {
                res.redirect('/dashboard/login')
            }
        })
    }

    static store(req, res) {
        PromoCode.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/promo_code');
        });
    }

    static destroy(req, res) {
        PromoCode.destroy(req.query.id).then(data=>{
            res.redirect('http://localhost:2005/dashboard/promo_code');
        });
    }

    static update(req, res) {
        PromoCode.update(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/promo_code');
        });
    }

}

module.exports = PromoCodeController;