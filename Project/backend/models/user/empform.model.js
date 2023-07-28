const db = require('../../database/db');
class Achievement {
    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('empform').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Achievement;
