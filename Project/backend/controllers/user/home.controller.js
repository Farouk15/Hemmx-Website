// نصر ضيف كل الموديلز اللي انت محتاجها في صفحة الهوم بتاعة اليوزر هنل
class HomeController {

    static index(req, res) {
        // هنا هتعمل فصلة وتبعت الداتا اللي هتروح للفايل بتاع اليوزر وهتروح الإنديكس بتاع اليوزر وتطبع فيه الداتا
        res.render('user/index');
    }
}

module.exports = HomeController;
