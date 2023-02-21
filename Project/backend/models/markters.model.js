const db = require('../database/db');

class Markter {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('users')
            .filter({type: 3})
            .getAll().then(course_category =>{
                resolve(course_category);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Markter;
