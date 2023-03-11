const PromoCode = require('../../models/promo_code.model');
const Markter = require('../../models/markters.model');

class PromoCodeController {

    static index(req, res) {
        Markter.all().then(markters=>{
            PromoCode.all().then(data=>{
                res.render('admin/pages/promo_code', {records: data, markters: markters});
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
        res.render('admin/pages/promo_code/create', {markters: markters});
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