const AboutUs = require("../../models/aboutus.model");
const Course = require("../../models/course.model");
const Instructor = require("../../models/instructors.model");
const New = require("../../models/latest_news.model");
const Message = require("../../models/messages.model");
const Student = require("../../models/students.model");
class HomeController {

    static index(req, res) {
        AboutUs.find(1).then(aboutus=>{
            Course.all().then(courses=>{
                New.all().then(news=>{
                    Instructor.all().then(instructors=>{
                        Message.show().then(messages=>{
                            console.log(news)
                            res.render('user/index', {aboutus: aboutus, courses: courses, news: news, instructors: instructors, messages: messages});
                        })
                    })
                })
            })
        })
    }
}

module.exports = HomeController;
