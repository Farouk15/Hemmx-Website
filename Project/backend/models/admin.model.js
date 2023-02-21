const db = require('../db/db');
class Admin{
    constructor(username){
        this.username = username;
    }
    async roleChanged(username, isAdmin){
        const insertQuery = "INSERT INTO `admin` (`username`) VALUES (?);"
        const deleteQuery = "DELETE FROM `admin` WHERE `username`=? ;"
        if(isAdmin==1)
            return db.runquery(insertQuery,[username]);
        else
            return db.runquery(deleteQuery,[username]);
    }
}

module.exports = new Admin;