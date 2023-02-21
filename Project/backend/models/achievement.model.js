const db = require('../database/db');

class Achievement {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('achievements')
            .getAll().then(achievements =>{
                resolve(achievements);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('achievements').filter({id: id}).getAll().then(achievements=>{
                resolve(achievements);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('achievements').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('achievements').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('achievements').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static count() {
        return new Promise((resolve, reject) => { 
            db.table('achievements')
            .count().then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static competition() {
        return new Promise((resolve, reject) => { 
            db.table('achievements').filter({type: 'competition'})
            .getAll().then(achievements =>{
                resolve(achievements);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static event() {
        return new Promise((resolve, reject) => { 
            db.table('achievements').filter({type: 'event'})
            .getAll().then(achievements =>{
                resolve(achievements);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Achievement;
