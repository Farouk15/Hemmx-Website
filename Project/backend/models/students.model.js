const db = require('../database/db');

class Student {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('students')
            .getAll().then(course_category =>{
                resolve(course_category);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static best() {
        return new Promise((resolve, reject) => { 
            db.table('students')
            .filter({degree: 'excellent'})
            .getAll().then(course_category =>{
                resolve(course_category);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Student;
