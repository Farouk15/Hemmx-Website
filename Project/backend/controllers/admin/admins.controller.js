const Admin = require('../../models/admin.model');
const hashText = require('../../middleware/hashText');
const jwt = require('jsonwebtoken');
const Authorization = require('../../middleware/Authorization');
const maxAge = 3 * 24 * 60 * 60;

class adminsController {

    static createToken(data){
        return jwt.sign(data, 'hemmx secret token', {
            expiresIn: maxAge
        });
    };

    static index(req, res) {
        Admin.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/admins',{records: data, admin: admin})
                    })
                } else {
                    res.redirect('/login')
                }
            } else {
                res.redirect('/dashboard/login')
            }
        });
    }

    static show(req, res) {
        Admin.find(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static create(req, res) {
        if(res.locals.isLoggedIn) {
            if(res.locals.type == "admin") {
                Authorization.checkAdmin(req, res).then(admin => {
                    res.render('admin/pages/admins/create', {admin: admin});
                })
            } else {
                res.redirect('/login')
            }
        } else {
            res.redirect('/dashboard/login')
        }
    }

    static store(req, res) {
        hashText.CreateEncryptText(req.body.password).then(hashedPass=>{
        let user = {
            name: req.body.name,
            email: req.body.email,
            password: hashedPass
        }  
        Admin.create(user).then(data=>{
            res.redirect('http://localhost:2005/dashboard/admins');
        });  
        }) 
    }

    static update(req, res) {
        hashText.CreateEncryptText(req.body.password).then(hashedPass=>{
            let user = {
                id: req.body.id,
                name: req.body.name,
                email: req.body.email,
                password: hashedPass
            }  
            Admin.update(user).then(data=>{
                res.redirect('http://localhost:2005/dashboard/admins');
            });
        }) 
    }

    static updateProfile(req, res) {
        hashText.CreateEncryptText(req.body.password).then(hashedPass=>{
            if(req.body.password == "") {
                Admin.update({id: req.body.id, name: req.body.name,email: req.body.email}).then(data=>{
                    let token = this.createToken({email: req.body.email, type: "admin"});
                    res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                    res.redirect('http://localhost:2005/dashboard');
                });
            } else {
                Admin.update({id: req.body.id, name: req.body.name,email: req.body.email, password: hashedPass}).then(data=>{
                    let token = this.createToken({email: req.body.email, type: "admin"});
                    res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                    res.redirect('http://localhost:2005/dashboard');
                });
            }
        }) 
    }

    static destroy(req, res) {
        Admin.destroy(req.query.id).then(data=>{
            res.redirect('http://localhost:2005/dashboard/admins');
        });
    }

    static login(req, res) {
        let email = req.body.email;
        let password = req.body.password;
        let loginData = Admin.login(email);

        loginData.then(data=>{
            let hashedPass = data[0].password;
            hashText.compareDecryptWithEncrypt(password, hashedPass)
                .then(correct => {
                    if (correct) {
                        let token = this.createToken({email: email, type: "admin"});
                        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                        res.redirect('http://localhost:2005/dashboard')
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

    static logout(req, res) {
        res.clearCookie('jwt');
        res.redirect('/dashboard/login');
    }
}

module.exports = adminsController;