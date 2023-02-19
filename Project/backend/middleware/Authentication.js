const jwt = require('jsonwebtoken');
const config = require('../config/config');
class Authentication{
    static createToken(tokenPayloadData){
        return new Promise((resolve, reject)=>{
            try{
                const token = jwt.sign(tokenPayloadData,
                    config.privateKey,{expiresIn:"1d"});
                resolve(token);
            }catch(err){
                reject(err);
            }
        });
    }
    static decodeToken(token){
        return new Promise((resolve, reject)=>{
            try{
                const decodeToken = jwt.verify(token,
                    config.privateKey);
                resolve(decodeToken);
            }catch(err){
                reject(err);
            }
        })
    }
}

module.exports = Authentication;