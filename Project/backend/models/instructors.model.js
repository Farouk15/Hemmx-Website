const db = require('../database/db');

class Instructor {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('instructors')
            .getAll().then(instructors =>{
                resolve(instructors);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('instructors').filter({id: id}).getAll().then(course=>{
                resolve(course);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('instructors').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('instructors').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('instructors').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static count() {
        return new Promise((resolve, reject) => { 
            db.table('instructors')
            .count().then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Instructor;
