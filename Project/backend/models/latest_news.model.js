const db = require('../database/db');

class New {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('latest_news')
            .getAll().then(latest_news =>{
                resolve(latest_news);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('latest_news').filter({id: id}).getAll().then(course=>{
                resolve(course);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('latest_news').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('latest_news').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('latest_news').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static count() {
        return new Promise((resolve, reject) => { 
            db.table('latest_news')
            .count().then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = New;