    const applications = require('../../models/applications.model');
const fs = require('fs');
    ///////======== صباح الفل عليك يا سيف - عمر  =======\\\\\\\
class applicationsController {

    static index(req, res) {
        applications.all().then(data=>{
            
            res.render('admin/pages/application',{records: data})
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
}

module.exports = applicationsController;
