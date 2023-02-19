const db = require('../database/db');

class PromoCode {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('promo_code')
            .getAll().then(promo_code =>{
                resolve(promo_code);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static show(id) {
        return new Promise((resolve, reject) => {
            db.table('promo_code').filter({id: id}).getAll().then(promo_code=>{
                resolve(promo_code);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('promo_code').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('promo_code').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('promo_code').filter({id: data.id}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

}

module.exports = PromoCode;
