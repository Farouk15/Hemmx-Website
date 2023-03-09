const permissions = require('../../models/permission.model');

async function getAllPermissions(req,res){
    permissions.getAllPermissions()
        .then(result=>{
            res.status(200).json({success:true, data: result[0]});
        })
        .catch(err=>{
            res.status(400).json({success:false, error: err.message });
        });
}
async function addPermissions(req,res){
    permissions.addPer(req.body.role,req.body.url, req.body.methods )
        .then(result=>{
            res.status(200).json({success:true, data: result[0]});
        })
        .catch(err=>{
            res.status(400).json({success:false, error: err.message });
        });
}
async function deletePermissions(req,res){
    permissions.deletePer(req.body.role,req.body.url, req.body.methods )
        .then(result=>{
            res.status(200).json({success:true,msg:'deleted successfully', data: result[0]});
        })
        .catch(err=>{
            res.status(400).json({success:false, msg: err.message });
        });
}
module.exports = {getAllPermissions,addPermissions,deletePermissions}