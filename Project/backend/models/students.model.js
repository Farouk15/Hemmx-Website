const db = require('../database/db');

class Student {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('users')
            .getAll().then(students =>{
                resolve(students);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static best() {
        return new Promise((resolve, reject) => { 
            db.table('students')
            .filter({degree: 'excellent'})
            .getAll().then(students =>{
                resolve(students);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Student;
