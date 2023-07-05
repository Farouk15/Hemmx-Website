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

  if (!token) {
    return res.redirect('/login');
  } else {
  jwt.verify(token, 'hemmx secret token', (err, decodedToken) => {
    if (decodedToken[0] == undefined) {
      return res.redirect('/login');
    } else {
      console.log("decoded token = "+decodedToken[0]);
      next();
    }
  });
}
};

  
  // check current user
  const checkUser = (req, res, next) => {
    const token = req.cookies.jwt;
    if (token) {
      jwt.verify(token, 'hemmx secret token', async (err, decodedToken) => {
        if (err) {
          res.locals.user = null;
          return res.redirect('/login')
        } else {
          let user = await User.find(decodedToken.email);
          let type = await User.find(decodedToken.email);
          console.log("user : "+user[0].id)
          console.log("user : "+user[0].email)
          console.log("type : "+type[0].type)
          if(type[0].type == 2){
            res.locals.user = user;
            next();
          }
          else{
            res.locals.user = null;
            return res.redirect('/')
          }
        }
      });
    } else if (!token){
      res.redirect('/login')
      res.locals.user = null;
      next();
    }
  };
  
  
  module.exports = { requireAuth, checkUser };