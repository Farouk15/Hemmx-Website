const Markter = require('../../models/markters.model');

class MarktersController {
    
    static index(req, res) {
        Markter.all().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = MarktersController;
