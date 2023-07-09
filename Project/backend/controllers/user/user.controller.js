const { request } = require('express');
const nodemailer = require('nodemailer');
const users  = require('../../models/user/user.model');
const { email } = require('../../models/user.model');
const maxAge = 3 * 24 * 60 * 60;
const hashText = require('../../middleware/hashText');
const jwt = require('jsonwebtoken');
const Users = require('../../models/user/user.model');
class userController {
    
    static createToken(email){
        return jwt.sign({ email }, 'hemmx secret token', {
            expiresIn: maxAge
        });
    };
    
    static register(req, res) {
        let d = new Date
        hashText.CreateEncryptText(req.body.password)
        .then(hashedPass=>{
            let user = {
                name: req.body.name,
                email: req.body.email,
                password: hashedPass,
                regD: d,
                dob: req.body.dob,
                pMob: req.body.parentMobile,
                sMob: req.body.studentMobile,
                address: req.body.address,
                exp: req.body.experience,
                hSibling: req.body.hasSibling,
                type: 1,
              };
              
            //Validation
            users.add(user)
                .then(result=>{
                    const token = userController.createToken(user.email);
                    res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                    // res.render('user/about', {data: email})
                    res.redirect('http://localhost:2005/');
                    const transport = nodemailer.createTransport({
                        service:"Gmail",
                        auth: {
                            user:"omarabbas2005@gmail.com",
                            pass:"mozcpsmisulmutui"
                        },
                        tls: {
                            rejectUnauthorized: false
                        }
                    })
            
                    const message = {
                        from:'omarabbas2005@gmail.com',
                        to: req.body.email,
                        subject: "Email Confirmation",
                        html: `<h1>Please Confirm Your Email</h1>
                        <a href="http://localhost:2005/user/confirm?token=${req.cookies.jwt}">Confirm Your Email</a>
                        <p>This link will expire in 1 hour.</p>  `
                    }
            
                    transport.sendMail(message, (err, data)=>{
                        if (err) {
                            console.log(err)
                        } else {
                                res.redirect('http://localhost:2005/');
                        }
                    })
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
    static login(req, res) {
        let email = req.body.email;
        let password = req.body.password;
        let loginData = users.getLoginData(email);
        loginData.then(data=>{
            let hashedPass = data[0].password;
        
            hashText.compareDecryptWithEncrypt(password, hashedPass)
                .then(correct => {
                    if (correct) {
                        let token = this.createToken(email);
                        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                        res.redirect('http://localhost:2005')
                    } else {
                        res.status(200).json({
                            success: false,
                            msg: "Username or password is incorrect.",
                        });    
                    }
                }).catch(incorrect => {
                    res.status(200).json({
                        success: false,
                        msg: "Username or password is incorrect.",
                        error: incorrect
                    });
                });

        }).catch(err=>{
            res.status(200).json({
                success: false,
                msg: "Invalid login data.",
                error: "Login data not found or in incorrect format."
            });
        })
    
    }

    static update(req, res) {
        let d = new Date
        hashText.CreateEncryptText(req.body.password)
        .then(hashedPass=>{
            let user = {
                id: req.body.id,
                name: req.body.name,
                email: req.body.email,
                password: hashedPass,
                regD: d,
                dob: req.body.dob,
                pMob: req.body.parentMobile,
                sMob: req.body.studentMobile,
                address: req.body.address,
                exp: req.body.experience,
                hSibling: req.body.hasSibling,
                type: 1,
            };
            Users.update(user).then(data=>{
                res.redirect('http://localhost:2005');
            });
        })
    }

    static logout(req, res) {
        res.clearCookie('jwt');
        res.redirect('/login');
    }

    static confirm(req, res) {
        const decodedToken = jwt.verify(req.query.token, 'hemmx secret token');
        const email = decodedToken.email;
        Users.confirm(email).then(data=>{
            res.redirect('http://localhost:2005/');
        });
    }
}

module.exports = userController;
