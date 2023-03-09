const aboutus = require('../../models/aboutus.model');
const fs = require('fs');

class AboutusController {

    static show(req, res) {
        aboutus.find(1).then(aboutus=>{
            res.send({'results': aboutus})
        });
    }

    static update(req, res) {
        aboutus.find(1).then(data=>{
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink('../assets/img/'+data[0].image,(err)=>{console.log(err)});
            } else{
                delete req.body.image
            }
            aboutus.update(req.body).then(data=>{
                res.redirect('/admin/pages/about_us/create.html');
            });
        })
    }
}

module.exports = AboutusController;
