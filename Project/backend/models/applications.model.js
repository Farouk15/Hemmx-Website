const db = require('../database/db');

class applications {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('applications')
            .getAll().then(applications =>{
                resolve(applications);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('applications').filter({id: id}).getAll().then(applications=>{
                resolve(applications);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('applications').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }


<<<<<<< HEAD
    static count() {
=======
    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('applications').filter({email: data.email}).update({ status: 1 })
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

  static count() {
>>>>>>> af4734df54b58ebe3d2b8ae303c3f381d180ca04
        return new Promise((resolve, reject) => { 
            db.table('applications')
            .count().then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static competition() {
        return new Promise((resolve, reject) => { 
            db.table('applications').filter({type: 'competition'})
            .getAll().then(applications =>{
                resolve(applications);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static event() {
        return new Promise((resolve, reject) => { 
            db.table('applications').filter({type: 'event'})
            .getAll().then(events =>{
                resolve(events);
            }).catch(err => {
                reject(err);
            })
        })
    }

    
}

module.exports = applications;
