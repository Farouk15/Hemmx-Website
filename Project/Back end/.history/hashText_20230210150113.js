const bcrypt = require('bcrypt');
const config = require('./config');
class textCrypt{
    static CreateEncryptText(plainText){
        return new Promise( (resolve, reject)=>{
                bcrypt.hash(plainText,Math.floor(Math.random() * 3+10))
                    .then(hashedPass=>{
                        resolve(hashedPass);
                    })
                    .catch(err=>{
                        reject(err);
                    });
        });
    }
    static compareDecryptWithEncrypt(plainText,hashText){
        return new Promise((resolve, reject)=>{
            bcrypt.compare(plainText,hashText)
                .then(same=>{
                    console.log(plainText);
                    console.log(hashText);
                    console.log(same);
                    if(same)
                        resolve(true);
                    else
                        reject(false);
                })
                .catch(err=>{
                    reject(err);
                });
        });
    }

}
/*
//  normal fun
    const crypt = new textCrypt();
    crypt.CreateEncryptText("sd");
    //static
    textCrypt.CreateEncryptText("sd");
*/

module.exports = textCrypt;