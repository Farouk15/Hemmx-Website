const db = require('../database/db');

class Course {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('courses').join([{
                table: 'instructors',
                on: 'courses.instructor_id = instructors.id'
            }, {
                table: 'course_category',
                on: 'courses.category_id = course_category.id'
            }])
            .withFields(['courses.*', 'instructors.name', 'course_category.name as category_name'])
            .getAll().then(courses =>{
                resolve(courses);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('courses').filter({id: id}).getAll().then(course=>{
                resolve(course);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('courses').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('courses').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroyCategory(id) {
        return new Promise((resolve, reject) => {
            db.table('courses').filter({category_id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('courses').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static count() {
        return new Promise((resolve, reject) => { 
            db.table('courses')
            .count().then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Course;
