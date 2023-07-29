const Track = require('../../models/tracks.model');
const Course = require('../../models/course.model');
const Instructor = require('../../models/instructors.model');
const fs = require('fs');
const Authorization = require('../../middleware/Authorization');

class TracksController {

    static index(req, res) {
        Track.all().then(data=>{
            Course.all().then(courses=>{
                Instructor.all().then(instructors=>{
                    Track.tracks_courses(data).then(track_courses=>{
                        if(res.locals.isLoggedIn) {
                            if(res.locals.type == "admin") {
                                Authorization.checkAdmin(req, res).then(admin => {
                                    res.render('admin/pages/tracks', {records: track_courses, courses: courses, instructors: instructors, admin: admin});
                                })
                            } else {
                                res.redirect('/login')
                            }
                        } else {
                            res.redirect('/dashboard/login')
                        }
                    })
                })
            })
        });
    }

    static create(req, res) {
        Track.all().then(results=>{
            Course.all().then(courses=>{
                Instructor.all().then(instructors=>{
                    if(res.locals.isLoggedIn) {
                        if(res.locals.type == "admin") {
                            Authorization.checkAdmin(req, res).then(admin => {
                                res.render('admin/pages/tracks/create', {courses: courses, instructors: instructors, admin: admin});
                            })
                        } else {
                            res.redirect('/login')
                        }
                    } else {
                        res.redirect('/dashboard/login')
                    }
                })
            })
        })
    }

    static show(req, res) {
        Track.find(req.query.ID).then(data=>{
            Track.tracks_courses(req.query.ID).then(data2=>{
                let courses = data2.map((elem)=>{
                    return {id:elem.course_id,name:elem.course_name}
                })
                data[0].courses = courses
                res.send({'results':data})
            })
        });
    }

    static track_courses(req, res) {
        Track.tracks_courses(req.query.ID).then(data=>{
            res.send({'results':data})
        });
    }

    static store(req, res) {    
        let courses_id = req.body.C_ID
        delete req.body.C_ID 
        req.body.image = req.file.filename;
        Track.create(req.body).then(data=>{
            courses_id.map((elem)=>{
                Track.create_track_course(data.insertId, parseInt(elem));
            })
            res.redirect('http://localhost:2005/dashboard/tracks');
        });
    }

    static destroy(req, res) {
        Track.find(req.query.id).then(data=>{
            fs.unlink("../public/uploads/tracks/"+data[0].image, (err)=>{console.log(err)});
            Track.destroy(req.query.id).then(data=>{
                res.redirect('http://localhost:2005/dashboard/tracks');
            });
        });
    }

    static update(req, res) {
        if(typeof(req.body.C_ID)=='string'){
            req.body.C_ID = [req.body.C_ID]
        } else if(!req.body.C_ID){
            req.body.C_ID = []
        }
        let deleteRelationQuery = `DELETE FROM tracks_courses_relations WHERE 0`;
        let addedCourses_id =req.body.C_ID
        let deletedCourse_id = []
        delete req.body.C_ID
        Track.find(req.body.ID).then(data=>{
            if(req.file){
                fs.unlink("../public/uploads/tracks/"+data[0].image, (err)=>{console.log(err)});
                req.body.image = req.file.filename;
            } else{
                delete req.body.image
            }

            Track.tracks_courses([req.body.ID]).then(data2=>{
                data2.forEach((elem)=>{
                    let found = -1
                    addedCourses_id.forEach((elem2,i)=>{
                        if(elem2 == elem.course_id){found = i}
                    })
                    if(found!=-1){addedCourses_id.splice(found, 1)
                    }else{deletedCourse_id.push(elem.id)}
                })
                deletedCourse_id = deletedCourse_id.map((elem)=>{
                    return ` OR (id = ${elem})`
                }).join(' ')
                addedCourses_id = addedCourses_id.map((elem)=>{
                    return [req.body.ID,parseInt(elem)]
                })

                Track.runQuery(deleteRelationQuery+deletedCourse_id).then(result=>{
                    Track.update(req.body).then(update=>{
                        if(addedCourses_id[0]){
                            addedCourses_id.forEach(course=>{
                                Track.create_track_course(course[0], course[1]);
                            })
                        }
                    })
                    res.redirect('http://localhost:2005/dashboard/tracks');
                })
            })
        })
    }

    static count(req, res) {
        Track.count().then(data=>{
            res.send({'results': data})
        });
    }
}

module.exports = TracksController;