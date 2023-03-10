const db = require('../database/db');

class Category {

    static all() {
        return new Promise((resolve, reject) => {  
            db.table('course_category')
            .getAll().then(course_category =>{
                resolve(course_category);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('course_category').filter({id: id}).getAll().then(course_category=>{
                resolve(course_category);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('course_category').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('course_category').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('course_category').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static chartData() {
        return new Promise((resolve, reject) => { 
            db.query("SELECT COUNT(courses.category_id) AS course_count, course_category.name FROM courses INNER JOIN course_category ON courses.category_id = course_category.id GROUP by category_id")
            .then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Category;
