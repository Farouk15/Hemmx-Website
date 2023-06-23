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

const jwt = require('jsonwebtoken');
const User = require('../models/user/user.model');

const requireAuth = (req, res, next) => {
    const token = req.cookies.jwt;
  
    // check json web token exists & is verified
    if (token) {
      jwt.verify(token, 'hemmx secret token', (err, decodedToken) => {
        if (err) {
          console.log(err.message);
          res.redirect('/login');
        } else {
          console.log(decodedToken);
          next();
        }
      });
    } else {
      res.redirect('/login');
    }
  };
  
  // check current user
  const checkUser = (req, res, next) => {
    const token = req.cookies.jwt;
    if (token) {
      jwt.verify(token, 'hemmx secret token', async (err, decodedToken) => {
        if (err) {
          res.locals.user = null;
          next();
        } else {
          let user = await User.findById(decodedToken.email);
          res.locals.user = user;
          next();
        }
      });
    } else {
      res.locals.user = null;
      next();
    }
  };
  
  
  module.exports = { requireAuth, checkUser };