const jwt = require('jsonwebtoken');
const Admin = require('../models/admin.model');
const User = require('../models/user.model');
class Authorization {

  static isLoggedIn = (req, res, next) => {
    const token = req.cookies.jwt;
    if (token) {
      try {
        const decodedToken = jwt.verify(token, 'hemmx secret token');
        console.log(decodedToken)
        if(decodedToken.email) {
          res.locals.isLoggedIn = true;
          if(decodedToken.type == "user") {
            res.locals.type = "user";
            next();
          } else if(decodedToken.type == "admin") {
            res.locals.type = "admin";
            next();
          }
        } else {
          res.locals.isLoggedIn = false;
          res.locals.type = null;
          next();
        }
      } catch (error) {
        res.locals.isLoggedIn = false;
        res.locals.type = null;
        next();
      }
    } else {
      res.locals.isLoggedIn = false;
      res.locals.type = null;
      next();
    }
  };
  
  static checkUser(req, res) {
    return new Promise((resolve, reject) => {
      const token = req.cookies.jwt;
      if (token) {
        jwt.verify(token, 'hemmx secret token', async (err, decodedToken) => {
          if (err) {
            res.redirect('/login');
            reject('Invalid token');
          } else {
            try {
              const user = await User.find(decodedToken.email);
              resolve(user)
            } catch (error) {
              reject(error);
            }
          }
        });
      } else {
        res.redirect('/login');
        reject('Token not found');
      }
    });
  }  

  static checkAdmin(req, res) {
    return new Promise((resolve, reject) => {
      const token = req.cookies.jwt;
      if (token) {
        jwt.verify(token, 'hemmx secret token', async (err, decodedToken) => {
          if (err) {
            res.redirect('/dashboard/login');
            reject('Invalid token');
          } else {
            try {
              const admin = await Admin.find(decodedToken.email);
              resolve(admin)
            } catch (error) {
              reject(error);
            }
          }
        });
      } else {
        res.redirect('/dashboard/login');
        reject('Token not found');
      }
    });
  }  

}

module.exports = Authorization;