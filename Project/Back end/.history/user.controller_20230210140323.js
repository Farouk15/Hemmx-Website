const users = require('models/user.model');
const students = require('models/student.model');
const hashText = require('middleware/hashText');
const authen = require('middleware/Authentication');
const mailer = require('middleware/mailer');
const { hash } = require('bcrypt');
const config = require('config/config');
// async function getAllUsers(req,res){

//         users.getAllUsers()
//             .then(result=>{
//                 console.log("In getAllUsers")
//                 res.status(200).json({success:true, data: result[0]});
//             })
//             .catch(err=>{
//                 console.log(err);
//                 res.status(400).json({success:false, error: err.message });
//             });
    
// }
// async function findUser(req,res, next){
//     users.find(req.params.user)
//         .then(result=>{
//             console.log(result[0].length)
//             if(result[0].length>0){
//                 //send the email here
//                 //mailer.verify().then(console.log).catch(console.error);
//                 var userData = result[0][0];
//                 var tokenUrl = 'http://localhost:8000/?ojr=changePass&email='+userData.email+'&token=';
//                 authen.createToken({username: userData.username, email:userData.email})
//                       .then(token=>{tokenUrl += token;
                    
//                         mailer.sendMail({
//                             from: config.senderEmail,
//                             to: userData.email,
//                             subject: 'TechLearn Forgot Password',
//                             html:'<h2>You can change your password</h2> click the following link to chane your password: <br />'
//                             + '<a href='+tokenUrl+'> click here</a>'
//                         }).then(info=>{
//                             res.status(200).json({success:true, data: result[0]});
//                         }).catch(err=>{
//                             console.log(err);
//                             res.status(200).json({success:false, data: 'I can not send email now'});
//                         })

                    
//                     }).catch(err=>{tokenUrl += 'invalid token try to login'});
                
                
//             }else
//                 res.status(200).json({success:false, data: 'User dosent exists'});
//         })
//         .catch(err=>{
//             res.status(400).json({success:false, error: err.message });
//         });
// }

// async function blockUser(req,res, next){
//     users.blockUser(req.body.username, req.body.status)
//         .then(result=>{
//             if(result[0].affectedRows==1)
//                 res.status(200).json({success:true,msg:'user status changed successfully', data: result[0].affectedRows});
//             else
//                 res.status(200).json({success:false,msg:'user status not changed successfully', data: result[0].affectedRows});
//         })
//         .catch(err=>{
//             res.status(400).json({success:false,msg:'I can\'t change user status now.', error: err.message });
//         });
// }

// async function changeRoles(req,res, next){
//     users.changeRoles(req.body.username, req.body.isAdmin,req.body.isSuper,req.body.isEditor,req.body.isStudent)
//         .then(result=>{
//             if(result[0].affectedRows==1)
//                 res.status(200).json({success:true,msg:'user roles changed successfully', data: result[0].affectedRows});
//             else
//                 res.status(200).json({success:false,msg:'user roles not changed successfully', data: result[0].affectedRows});
//         })
//         .catch(err=>{
//             res.status(400).json({success:false,msg:'I can\'t change user roles now.', error: err.message });
//         });
// }

// async function deleteUser(req,res, next){
//     users.deleteUser(req.body.username)
//         .then(result=>{
//             if(result[0].affectedRows==1)
//                 res.status(200).json({success:true,msg:'user deleted successfully', data: result[0].affectedRows});
//             else
//                 res.status(200).json({success:false,msg:'user not deleted successfully', data: result[0].affectedRows});
//         })
//         .catch(err=>{
//             res.status(400).json({success:false,msg:'I can\'t delete this user now.', error: err.message });
//         });
// }
async function login(req, res, next){
    let username = req.body.username;
    let password = req.body.password;
    let loginData = await users.getLoginData(username);
    let hashedPass = loginData[0][0].password;
    let email = loginData[0][0].email;
    let status = loginData[0][0].Status;
    
    if(status=="Block")
        res.status(200).json({
            success:false, 
            msg:"User blocked, and can't login, communicate with the site administrator"
        });
    
    hashText.CreateEncryptText(password)
        .then(hashedPas=>{
            console.log(hashedPas);
        });
    console.log("================================");
    hashText.compareDecryptWithEncrypt( password, hashedPass)
        .then(correct=>{
            createToken(username, email,"login success", res);
        }).catch(incorrect=>{
            res.status(200).json({success:false,
                msg:"username or password is incorrect. ", 
                error: incorrect });
        })
    /*hashText.CreateEncryptText(password)
        .then(hashedPass=>{


        }).catch(err=>{
            res.status(400).json({success:false,
                msg:"please enter a valid password ", 
                error: err.message });
        });*/

}

async function createToken(username, email, msg, res){
    authen.createToken({username: username, email:email})
                            .then(token=>{
                                res.status(200).json({
                                        success:true, 
                                        msg:msg,
                                        token: token,
                                        user:username,
                                        email: email});
                            })
                            .catch(err=>{
                                res.status(200).json({
                                    success:true, 
                                    msg:msg,
                                    token: 'invalid token try to login'});
                            });
}

async function addUser(req,res, next){

    hashText.CreateEncryptText(req.body.password)
        .then(hashedPass=>{
            let user = [
                req.body.username,
                req.body.email,
                hashedPass,
                0, //isAdmin
                1, //isStudent
                "active" //status
            ];
            //Validation
            users.add(user)
                .then(result=>{
                    res.status(200).json({success:true,
                        msg:"user added successfully", 
                        });
                })
                .catch(err=>{
                    res.status(400).json({success:false,
                        msg:"user can't added", 
                        error: err.message });
                });

        })
        .catch(err=>{
            res.status(400).json({success:false,
                msg:"please enter a valid password ", 
                error: err.message });
        });

    
}

async function updatePass(req,res, next){
    hashText.CreateEncryptText(req.body.password)
    .then(hashedPass=>{
        
            users.updatePass(req.body.username, hashedPass)
                .then(result=>{
                    if(result[0].affectedRows==1)
                        createToken(req.body.username, req.body.email,'password updated successfully', res);
                    else
                        res.status(200).json({success:false,msg:'password not updated successfully', data: result[0].affectedRows});
                })
                .catch(err=>{
                    res.status(400).json({success:false,msg:'I can\'t update the password of this user now.', error: err.message });
                });
        }).catch(err=>{
            res.status(400).json({success:false,
                msg:"please enter a valid password ", 
                error: err.message });
        });
}
module.exports = {getAllUsers, findUser, addUser,
         login,blockUser,deleteUser,changeRoles, updatePass};