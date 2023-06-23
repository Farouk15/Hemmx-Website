const db = require('../db/db');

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
    async find(username){
        const query = "SELECT * FROM `users` WHERE `email`=?"
        return db.runquery(query,[username]);
    }
    async getLoginData(username){
        const query = "SELECT `password` FROM `users` WHERE `email`=? ";
        return db.runquery(query,[username]);
    }
    async add(user){
        const query = "INSERT INTO `users` (`name`, `email`, `password`, `regD`	, `dob`, `pMob`, `sMob`, `address`,	`exp`, `hSibling`, `type`)"
                    +" VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);"
        return db.runquery(query,user);
    }
}

module.exports = new Users;