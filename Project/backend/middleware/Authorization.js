const jwt = require('jsonwebtoken');
const User = require('../models/user/user.model');
class Authorization {

  static isLoggedIn = (req, res, next) => {
    const token = req.cookies.jwt;
    if (token) {
      try {
        const decodedToken = jwt.verify(token, 'hemmx secret token');
        res.locals.isLoggedIn = true; // User is logged in
        next(); // Continue to the next middleware or route handler
      } catch (error) {
        res.locals.isLoggedIn = false; // Invalid token or expired token
        next(); // Continue to the next middleware or route handler
      }
    } else {
      res.locals.isLoggedIn = false; // No token found
      next(); // Continue to the next middleware or route handler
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

}

const isLoggedIn = (req, res, next) => {
  const token = req.cookies.jwt;
  if (token) {
    try {
      const decodedToken = jwt.verify(token, 'hemmx secret token');
      res.locals.isLoggedIn = true;
      next();
    } catch (error) {
      res.locals.isLoggedIn = false;
      next();
    }
  } else {
    res.locals.isLoggedIn = false; // No token found
    next();
  }
};

module.exports = Authorization, isLoggedIn;