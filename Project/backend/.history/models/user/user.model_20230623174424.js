const db = require('../db/db');

class Users{
    constructor(username, password, email){
        this.username = username;
        this.password= password;
        this.email = email;
    }
    async find(username){
        const query = "SELECT  `username`, `email`,`isAdmin`,`isViewer`  FROM `users` WHERE `username`=?"
        return db.runquery(query,[username]);
    }
    async getLoginData(username){
        const query = "SELECT `password`,`email`,`status` FROM `users` WHERE `username`=? ";
        return db.runquery(query,[username]);
    }
    async add(user){
        const query = "INSERT INTO `users` (`username`, `email`, `password`, `isAdmin`,`isViewer`, `status`)"
                    +" VALUES (?, ?, ?, ?, ?, ?);"
        return db.runquery(query,user);
    }
}

module.exports = new Users;