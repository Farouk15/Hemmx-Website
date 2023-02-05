// ========================== require hashing function ==============================================================================================================
// const hash = require('./Hash.js');                                              // import hashing function
// const bcrypt = require('bcrypt')

// ========================== Initialization ========================================================================================================================

let RequestRegisterButton = document.getElementById('RegisterButton');          // request register button
let RegisterName = document.getElementById('RegisterName')                      // Get the registing name
let RegisterEmail = document.getElementById('RegisterEmail')                    // Get the registing email
let RegisterUsername = document.getElementById('RegisterUsername')              // Get the registing username
let RegisterPassword = document.getElementById('RegisterPassword')              // Get the registing password

// ======================= Hashing The Password =====================================================================================================================
// hash.HashPassword(RegisterPassword).then((hashed)=>{
//     console.log(hashed);
//     // hash.ComparePassword(req.body.password, hashed).then((compareResult)=>{
//     //     console.log(compareResult);
    
//     // }).catch(err=>{
//     //     console.log(err);
//     // });
//     // console.log(hashed);
// }).catch(err=>{
//     console.log(err)
// });

// ======================= Regitration function =====================================================================================================================
RegisterButton.onclick = () => {

    // 1. Preparing the Object
    let insertAccData = {'username' : RegisterUsername.value  , 'email' : RegisterEmail.value , 'name' : RegisterName.value };

    // 2. Preparing the Url
    let insertAccUrl = "http://localhost:2005/AccRegister?password="+ RegisterPassword.value;

    // 3. Doing a fetch that will inserts the data
    fetch(insertAccUrl,{
        method : 'POST',
        headers : {'content-Type':'application/json'},
        body : JSON.stringify(insertAccData)
    });

}