
const empform = require('../../models/applications.model');
const fs = require('fs');

class AchievementsController {
    static create(req, res) {
        res.render('user/empform',{currentPage: 'empform'});
    }
    static store(req, res) {     
        let cv =[];
        req.files.forEach((elem)=>{
            cv.push(elem.filename)
        })
        req.body.cv = JSON.stringify({'data':cv});
        empform.create(req.body).then(data=>{
            // res.redirect('http://localhost:2005/dashboard/achievements');
            console.log("here")
        });
    }

}

module.exports = AchievementsController;
