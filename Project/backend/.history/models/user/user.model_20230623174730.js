const db = require('../db/db');

class Users{
    constructor(
        Full texts
        id	
        name	
        email	
        password	
        regD	
        dob	
        pMob	
        sMob	
        address	
        exp	
        hSibling	
        type	){
        this.username = username;
        this.password= password;
        this.email = email;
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
        const query = "INSERT INTO `users` (`username`, `email`, `password`, `isAdmin`,`isViewer`, `status`)"
                    +" VALUES (?, ?, ?, ?, ?, ?);"
        return db.runquery(query,user);
    }
}

module.exports = new Users;