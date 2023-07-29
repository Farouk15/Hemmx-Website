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

    static find(email) {
        return new Promise((resolve, reject) => {
            db.table('admins').filter({email: email}).getAll().then(admins=>{
                resolve(admins);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static login(email){
        return new Promise((resolve, reject) => {
            db.table('admins').filter({email: email}).getAll().then(admin=>{
                resolve(admin);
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