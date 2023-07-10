const db = require('../database/db');

class admins {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('admins')
            .getAll().then(admins =>{
                resolve(admins);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('admins').filter({id: id}).getAll().then(admins=>{
                resolve(admins);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('admins').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }


    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('admins').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('admins').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }  
}

module.exports = admins;