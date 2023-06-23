class userController {

    static log(req, res) {
        res.render('user/index');
    }
    static reg(req, res) {
        res.render('user/regisster');
    }
}

module.exports = userController;
