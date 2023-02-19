// ========================== Require Hashing Function ==============================================================================================================
const bcrypt = require('bcrypt')

// ========================== hashing class =========================================================================================================================
class Hash {

    // 1. Hashing function... 
    static HashPassword(text) {

        // 1.2. Hashing the password...
        try{
            let randomSalt = Math.floor(Math.random() * 3+10);
            let hashedpassword = bcrypt.hash(text, randomSalt);
            return hashedpassword;
        }
        // 1.3. Printing error if exists...
        catch(err)
        {
            console.log(err);
        }
    } 

}

// ========================== exporting the function ================================================================================================================
module.exports = Hash;