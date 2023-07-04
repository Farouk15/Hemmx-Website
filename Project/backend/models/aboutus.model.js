const db = require('../database/db');
class AboutUs {

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('about_us').filter({id: id}).getAll().then(course=>{
                resolve(course);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('about_us').filter({id: 1}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = AboutUs;
