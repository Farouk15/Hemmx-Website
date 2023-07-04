const db = require('../../database/db');

class Users{
    constructor(name, email, password, regD	, dob, pMob, sMob, address,	exp	,hSibling, type){
        this.name = name;
        this.email = email;
        this.password = password;
        this.regD = regD;
        this.dob = dob;
        this.pMob = pMob;
        this.sMob = sMob;
        this.address = address;
        this.exp = exp;
        this.hSibling = hSibling;
        this.type = type;
    }
    static find(email){
        return new Promise((resolve, reject) => {
            db.table('users').filter({email: [email]}).getAll().then(user=>{
                resolve(user);
            }).catch(err => {
                reject(err);
            })
        })
        // const query = "SELECT * FROM `users` WHERE `email`=?"
        // return db.runquery(query,[email]);
    }
    static getLoginData(email){
        return new Promise((resolve, reject) => {
            db.table('users').filter({email: [email]}).getAll().then(user=>{
                resolve(user);
            }).catch(err => {
                reject(err);
            })
        })
        // const query = "SELECT `password` FROM `users` WHERE `email`=? ";
        // return db.runquery(query,[email]);
    }
    static add(user){
        return new Promise((resolve, reject) => {
            db.table('users').insert(user).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }
}

module.exports = Users;