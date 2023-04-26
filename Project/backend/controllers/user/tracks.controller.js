const Track = require('../../models/tracks.model');
const Course = require('../../models/course.model');

class TracksController {

    static index(req, res) {
        Track.all().then(data=>{
            Course.all().then(courses=>{
                res.render('user/track-details', {records: data, courses: courses});
            })
        });
    }

}

module.exports = TracksController;