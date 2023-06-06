const Category = require('../../models/category.model');
const Course = require('../../models/course.model');
const Instructor = require('../../models/instructors.model');
const Track = require('../../models/tracks.model');
const Achievement = require('../../models/achievement.model');

class IndexController {

    static index(req, res) {
        Category.chartData().then(data=>{
            let category_names = [];
            let course_count = [];
            for(let i =0; i<data.length; i++) {
                category_names.push(data[i].name);
                course_count.push(data[i].course_count)
            }
            Course.count().then(courses=>{
                Instructor.count().then(instructors=>{
                    Track.count().then(tracks=>{
                        Achievement.count().then(achievements=>{
                            res.render('admin/pages', {names: category_names, count: course_count, courses_count: courses, instructors_count: instructors, tracks_count: tracks, achievements_count: achievements});
                        })
                    })
                })
            })
        });
    }
}

module.exports = IndexController;