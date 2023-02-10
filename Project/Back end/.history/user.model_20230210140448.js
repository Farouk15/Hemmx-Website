const db = require('db/db');
// const admin = require('./admin.model');
// const student = require('./student.model');

class Users{
    constructor(username, password, email){
        this.username = username;
        this.password= password;
        this.email = email;
    }
    isAdmin(admin){
        if(admin==undefined)
            return this.isAdmin;
        else
            this.isAdmin = admin;
    }
    isStudent(student){
        if(student==undefined)
            return this.isStudent;
        else
            this.isStudent = student;
    }
    async getAllUsers(){
        const query = "SELECT `username`,`email`,`isAdmin`,`isStudent`,`Status`  FROM `users`"
        return db.runquery(query,[]);
    }
    async find(username){
        const query = "SELECT  `username`, `email`,`isAdmin`,`isStudent`  FROM `users` WHERE `username`=?"
        return db.runquery(query,[username]);
    }
    async getLoginData(username){
        const query = "SELECT `password`,`email`,`status` FROM `users` WHERE `username`=? ";
        return db.runquery(query,[username]);
    }
    async add(user){
        const query = "INSERT INTO `users` (`username`, `email`, `password`, `isAdmin`,`isStudent`, `status`)"
                    +" VALUES (?, ?, ?, ?, ?, ?);"
        return db.runquery(query,user);
    }
    async blockUser(username, status){
        const query= "UPDATE `users` SET `status`=? WHERE `username`=?";
        return db.runquery(query,[status,username]);
    }
    async updatePass(username, password){
        const query= "UPDATE `users` SET `password`=? WHERE `username`=?";
        return db.runquery(query,[password,username]);
    }
    // async changeRoles(username, isAdmin, isStudent){
    //     admin.roleChanged(username, isAdmin);
    //     student.roleChanged(username, isStudent);
    //     const query= "UPDATE `users` SET `isAdmin`=?, `isStudent`=? WHERE `username`=?";
    //     return db.runquery(query,[isAdmin,isStudent, username]);
    // }
    // async deleteUser(username){
    //     const query= "DELETE FROM `users` WHERE `username`=?";
    //     return db.runquery(query,[username]);
    // }
}

module.exports = new Users;