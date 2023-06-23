class userController {

    static log(req, res) {
        res.render('user/login');
    }
    static reg(req, res) {
        res.render('user/register');
    }
}

module.exports = userController;
