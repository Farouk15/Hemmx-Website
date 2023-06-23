
class HomeController {

    static index(req, res) {
        // هنا هتعمل فصلة وتبعت الداتا اللي هتروح للفايل بتاع اليوزر وهتروح الإنديكس بتاع اليوزر وتطبع فيه الداتا
        res.render('user/index');
    }
}

module.exports = HomeController;
