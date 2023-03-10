const PromoCode = require('../../models/promo_code.model');

class PromoCodeController {

    static index(req, res) {
        PromoCode.all().then(data=>{
            res.send({'results': data})
        });
    }

    static show(req, res) {
        PromoCode.show(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static store(req, res) {
        PromoCode.create(req.body).then(data=>{
            res.redirect('/admin/pages/promo_code/index.html');
        });
    }

    static destroy(req, res) {
        PromoCode.destroy(req.query.id).then(data=>{
            res.redirect('/admin/pages/promo_code/index.html');
        });
    }

    static update(req, res) {
        PromoCode.update(req.body).then(data=>{
            res.redirect('/admin/pages/promo_code/index.html');
        });
    }

}

module.exports = PromoCodeController;