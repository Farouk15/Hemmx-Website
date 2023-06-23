// const permissionModel = require("../models/permission.model");
// const userModel = require("../models/user.model");
// const Authentication = require("./Authentication");

// class Authorization{
//     async authorize(req, res, next){
//         console.log("authorize method");
//         let token =req.headers.token;
//         if(token==undefined || token =="" || token==null || token=="null"){
//             res.status(400).json({success:false, error: "you must add token to your headers" });
//         }else{
//             Authentication.decodeToken(token)
//                 .then(decodeToken=>{
//                     userModel.find(decodeToken.username)
//                         .then(data=>{
                           
//                             var isAdmin = data[0][0].isAdmin;
//                             var isStudent = data[0][0].isStudent;
//                             if(isAdmin)
//                             permissionModel.find("admin", req.url,req.method).then(data=>{
//                                 console.log("isAdmin")
//                                 console.log(data[0])
//                                 if(data[0].length>0) next();else
//                                 res.status(401).json({success:false, error: "Not Authorized" });});
//                             else if(isStudent)
//                                 permissionModel.find("user", req.url,req.method).then(data=>{
//                                     if(data[0].length>0) next();else
//                                     res.status(401).json({success:false, error: "Not Authorized" });});
//                             else
//                                 res.status(401).json({success:false, error: "Not Authorized" });
//                         }).catch(err=>{
//                             res.status(400).json({success:false, error: err.message });
//                         })
                    
//                 }).catch(err=>{
//                     res.status(400).json({success:false, error: "your token not valid" });
//                 })
            
//         }
//     }
// }
// module.exports = new Authorization;