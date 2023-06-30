const db = require('../database/db');
const Course = require('./course.model');

class Track {

    static all() {
        return new Promise((resolve, reject) => { 
            db.table('tracks').join([{
                table: 'instructors',
                on: 'tracks.instructor_id = instructors.id'
            },])
            .withFields(['tracks.*', 'instructors.name as instructor_name'])
            .getAll().then(tracks =>{
                resolve(tracks);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static find(id) {
        return new Promise((resolve, reject) => {
            db.table('tracks').join([{
                table: 'instructors',
                on: 'tracks.instructor_id = instructors.id'
            },])
            .withFields(['tracks.*', 'instructors.name as instructor_name'])
            .filter({'tracks.ID': id}).getAll().then(tracks=>{
                resolve(tracks);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            db.table('tracks').insert(data).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static create_track_course(track_id, course_id) {
        return new Promise((resolve, reject) => {
            db.table('tracks_courses_relations').insert({'track_id': track_id, 'course_id': course_id}).then(result=>{
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static destroy(id) {
        return new Promise((resolve, reject) => {
            db.table('tracks').filter({id: id}).remove()
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static runQuery(query) {
        return new Promise((resolve, reject) => {
            db.query(query)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static update(data) {
        return new Promise((resolve, reject) => {
            db.table('tracks').filter({id: data.ID}).update(data)
            .then(result => {
                resolve(result);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static count() {
        return new Promise((resolve, reject) => { 
            db.table('tracks')
            .count().then(count =>{
                resolve(count);
            }).catch(err => {
                reject(err);
            })
        })
    }

    static tracks_courses(tracks) {
        return new Promise((resolve, reject) => {
            const promises = [];
        
            tracks.forEach(track => {
                const trackPromise = db
                    .table('tracks_courses_relations')
                    .filter({ track_id: track.ID })
                    .getAll()
                    .then(courses => {
                        const track_courses = [];
        
                        const coursePromises = courses.map(course => {
                            return Course.find(course.course_id).then(results => {
                                track_courses.push(results[0]);
                            });
                        });
        
                        return Promise.all(coursePromises)
                            .then(() => {
                                track.track_courses = track_courses;
                            });
                    });
        
                promises.push(trackPromise);
            });
        
            Promise.all(promises)
                .then(() => {
                    resolve(tracks);
                })
                .catch(err => {
                    reject(err);
                });
        });        
    }
}

module.exports = Track;
