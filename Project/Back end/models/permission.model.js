const db = require('../db/db');
class Permission{
    constructor(role, url, method){
        this.role = role;
        this.url= url;
        this.method = method;
    }
    async getAllPermissions(){
        const query = "SELECT * FROM `premission`"
        return db.runquery(query,[]);
    }
    async getAllPermission(role){
        const query = "SELECT * FROM `premission` WHERE role=?"
        return db.runquery(query,[role]);
    }
    async find(role, url, method){
        const query = "SELECT * FROM `premission` WHERE role=? and (url=? or url='*') and (INSTR(method,?) or method='*')";
        return db.runquery(query,[role,url,method]);
    }
    async addPer(role, url, method){
        const query = "INSERT INTO `premission`(`role`, `url`, `method`) VALUES (?,?,?)"
        return db.runquery(query,[role,url,method]);
    }
    async deletePer(role, url, method){
        const query = "DELETE FROM `premission` WHERE `role`=? AND `url`=? AND `method`=?"
        return db.runquery(query,[role,url,method]);
    }
}

module.exports = new Permission;