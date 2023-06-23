const { request } = require('express');
const users  = require('../../models/user/user.model');
const { email } = require('../../models/user.model');
const maxAge = 3 * 24 * 60 * 60;
class userController {
    
    static createToken(email){
    return jwt.sign({ email }, 'hemmx secret token', {
        expiresIn: maxAge
    });
    };
    static log(req, res) {
        res.render('user/login');
    }
    static reg(req, res) {
        res.render('user/register');
    }
    static register(req, res) {
        let d = new Date
        hashText.CreateEncryptText(req.body.password)
        .then(hashedPass=>{
            let user = {
                name: req.body.name,
                email: req.body.email,
                password: hashedPass,
                regD: d,
                dob: request.body.dob,
                pMob: req.body.pMob,
                sMob: req.body.sMob,
                address: req.body.address,
                exp: req.body.exp,
                hSibling: req.body.hSibling,
                type: 1,
              };
              
            //Validation
            users.add(user)
                .then(result=>{
                    const token = createToken(user.email);
                    res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                    res.status(201).json({ user: user.email });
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
    async login(req, res) {
        let email = req.body.email;
        let password = req.body.password;
        let loginData = await users.getLoginData(email);
        console.log(loginData)
        if (!loginData || !loginData[0] || !loginData[0][0]) {
            res.status(200).json({
                success: false,
                msg: "Invalid login data.",
                error: "Login data not found or in incorrect format."
            });
            return;
        }
    
        let hashedPass = loginData[0][0].password;
    
        hashText.CreateEncryptText(password)
            .then(hashedPas => {
                console.log(hashedPas);
            });
    
        console.log("================================");
    
        hashText.compareDecryptWithEncrypt(password, hashedPass)
            .then(correct => {
                let token = this.createToken(email);
                res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                res.status(200).json({ user: email });
    
            }).catch(incorrect => {
                res.status(200).json({
                    success: false,
                    msg: "Username or password is incorrect.",
                    error: incorrect
                });
            });
    }
}

module.exports = userController;
