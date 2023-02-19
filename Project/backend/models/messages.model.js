const db = require('../database/db');

class Message {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('message')
            .getAll().then(message =>{
                resolve(message);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static show() {
        return new Promise((resolve, reject) => {
            db.table('message').filter({approved: 1}).getAll().then(message=>{
                resolve(message);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('message').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('message').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('message').filter({id: data.id}).update({approved: data.checked})
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

}

module.exports = Message;
