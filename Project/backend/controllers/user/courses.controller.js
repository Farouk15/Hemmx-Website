const Course = require('../../models/course.model');
const Track = require('../../models/tracks.model');

class CourseController {
    
    static index(req, res) {
        Course.all().then(courses=>{
            Track.all().then(tracks=>{
                res.render('user/courses', {records: courses, tracks: tracks});
            })
        });
    }
}

module.exports = CourseController;