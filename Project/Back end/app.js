// // // // // // // require express modules // // // // // // // // // // // / 
const express = require('express');                     // use module named express 
const app = express();                                  // excute express
const Hash = require('./Hash');                         // import hashing function
const multer = require('multer');
const path = require("path");
const uuid = require("uuid");
const fs = require('fs');
const cors = require('cors');
const userRouter = require('./routes/user.route');
const permissionRouter = require('./routes/permission.route');
const Authorization = require('./middleware/Authorization');
app.listen(2005);                                       // listen and reply on port 2005
app.use(cors());
//==================== test the server =======================================
app.get('/test',(req,res)=>{res.send('connection is working')});
//==================== multer disk storage ===================================
const C_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/courses');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const I_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/instructors');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const A_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/achievements');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const N_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/news');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const Us_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const T_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/tracks');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const upload_courses = multer({storage: C_storage});
const upload_instructor = multer({storage: I_storage});
const upload_achievement = multer({storage: A_storage});
const upload_news = multer({storage: N_storage});
const upload_aboutUs = multer({storage: Us_storage});
const upload_tracks = multer({storage: T_storage});
// // // // // // // MySql database connect // // // // // // // // // // // // 



//==================== URL encoding ==========================================
app.use(express.json());

app.use(express.urlencoded({extended:true}));

<<<<<<< HEAD
// //==================== Allow Access ==========================================
// app.use((req, res, next)=>{
//     res.setHeader("Access-Control-Allow-Origin",
//                 "*");
//     res.setHeader("Access-Control-Allow-Headers",
//                 "Origin, Content-Type, Accept, token, Authorization");
//     res.setHeader("Access-Control-Allow-Methods",
//                 "GET, POST, PUT, DELETE, OPTIONS");
//     console.log("req.url:"+req.url.substring(0,  req.url.indexOf("s")+1   ));
//     console.log("req.method:"+req.method);
//     console.log("req.headers.token:"+req.headers.token);
//     if(req.method=="OPTIONS" ||
//         (req.method=="POST" && (req.url=="/users/login" || req.url=="/users/")) ||
//         (req.method=="GET" && (req.url.substring(0,req.url.lastIndexOf("/"))=="/users") ) ){
//             console.log("Allowed without token")
//             next();
//         }else
//         Authorization.authorize(req, res, next);
// });

=======
>>>>>>> 72bfc4339a60df08158dd9492255728f9189de1b
//==================== require Mysql =========================================
const mysql = require ('mysql');

//==================== creat connection ======================================
const Database = {'host':'localhost','user':'root','database':'hemmxdb'};

//==================== connect ===============================================
const connection = mysql.createConnection(Database);
connection.connect((err)=>{
    if (err)
    console.log(err)
    else
    console.log('database is connected')
});
//==================== Allow Access ==========================================
app.use((req, res, next)=>{
    res.setHeader("Access-Control-Allow-Origin",
                "*");
    res.setHeader("Access-Control-Allow-Headers",
                "Origin, Content-Type, Accept, token, Authorization");
    res.setHeader("Access-Control-Allow-Methods",
                "GET, POST, PUT, DELETE, OPTIONS");
                next();
    // console.log("req.url:"+req.url.substring(0,  req.url.indexOf("s")+1   ));
    // console.log("req.method:"+req.method);
    // console.log("req.headers.token:"+req.headers.token);
    // if(req.method=="OPTIONS" ||
    //     (req.method=="POST" && (req.url=="/users/login" || req.url=="/users/")) ||
    //     (req.method=="GET" && (req.url.substring(0,req.url.lastIndexOf("/"))=="/users") ) ){
    //         console.log("Allowed without token")
    //         next();
    //     }else
    //     Authorization.authorize(req, res, next);
});


//==================== Routers ===============================================
app.use("/users",userRouter);
app.use("/permissions", permissionRouter);
//==================== ADD course to Database ================================
app.post('/courses/store', upload_courses.single('image') ,(req,res)=>{
    req.body.image = req.file.filename;
    const saveQuery = "INSERT INTO courses SET ?";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/courses/index.html');
        }
    })
})

//==================== Edit course to Database ================================
app.post('/courses/update', upload_courses.single('image') ,(req,res)=>{
    const saveQuery = "UPDATE courses SET ? WHERE id='" + req.body.id + "'";
    const getImgQuery = `SELECT image FROM courses WHERE id ='${req.body.id}'`;
    connection.query(getImgQuery, (err, data)=>{
        if(!err){
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../assets/img/courses/"+data[0].image, (err)=>{console.log(err)});
            }else{
                delete req.body.image
            }
            connection.query(saveQuery,req.body,(err)=>{
                if(!err) {
                    res.redirect('/admin/pages/courses/index.html');
                }
            })
        }
    })    
})

//==================== Edit instructor to Database ================================
app.post('/instructor/update', upload_instructor.single('image') ,(req,res)=>{
    const saveQuery = "UPDATE instructors SET ? WHERE id="+req.body.id;
    const getImgQuery = `SELECT image FROM instructors WHERE id ='${req.body.id}'`;
    connection.query(getImgQuery, (err, data)=>{
        if(!err){
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../assets/img/instructors/"+data[0].image, (err)=>{console.log(err)});
            }else{
                delete req.body.image
            }
            connection.query(saveQuery,req.body,(err)=>{
                if(!err) {
                    res.redirect('/admin/pages/instructors/index.html');
                }
            })
        }
    })
})
//==================== ADD Account to Database ===============================
app.post('/AccRegister', (req,res)=>{
    Hash.HashPassword(req.query.password).then((hashedpassword)=>{
        const registerQuery = "INSERT INTO request_registration SET ? , `password` = '"+hashedpassword+"'";
        connection.query(registerQuery,req.body,(err,data)=>{
        console.log(err);
        })
    }).catch(err=>{
        console.log(err);
    });
})

//==================== ADD instructor to Database ============================
app.post('/instructor/store',  upload_instructor.single('image') ,(req,res)=>{
    req.body.image = req.file.filename;
    const addTrainerQuery = "INSERT INTO instructors SET ?";
    connection.query(addTrainerQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/instructors/index.html');
        }
    })
})

//==================== GET course from Database ==============================
app.get('/courses',(req,res)=>{
    const getQuery = "SELECT courses.*, instructors.name,course_category.name as category_name FROM courses INNER JOIN instructors ON courses.instructor_id = instructors.id INNER JOIN course_category ON courses.category_id = course_category.id";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/courses/show',(req,res)=>{
    const getQuery = "SELECT * FROM courses where id = " + req.query.id;
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

//==================== GET messages from Database ==============================
app.get('/message',(req,res)=>{
    const getQuery = "SELECT * FROM message ";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/message/show',(req,res)=>{
    const getQuery = "SELECT * FROM message WHERE approved=1";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/message/destroy',(req,res)=>{
    const deletemessageQuery = "DELETE FROM message WHERE id ="+req.query.id;
    connection.query(deletemessageQuery,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/messages/index.html');
        }
    })
})

app.post('/message/store',(req,res) => {
    const sendMassage = "INSERT INTO message SET ?"
    connection.query(sendMassage,req.body,(err) => {
        console.log(err);
    })
})

app.get('/message/update',(req,res) => {
    const sendMassage = "UPDATE message SET approved="+req.query.checked+" WHERE id=" + req.query.id;
    connection.query(sendMassage,(err) => {
        if(!err) {
            res.redirect('/admin/pages/messages/index.html');
        }
    })
})

//==================== GET trainers from Database ============================
app.get('/instructor',(req,res)=>{
    const getTrainerQuery = "SELECT * FROM instructors"
    connection.query(getTrainerQuery,(err,data)=>{
        console.log(err)
        res.send({'results':data})
    })
})

app.get('/instructor/show',(req,res)=>{
    const getTrainerQuery = "SELECT * FROM instructors WHERE id="+req.query.id;
    connection.query(getTrainerQuery,(err,data)=>{
        console.log(err)
        res.send({'results':data})
    })
})

//==================== DELETE course from database ===========================
app.get('/courses/destroy',(req,res)=>{
    const deleteCourseQuery = `DELETE FROM courses WHERE id ='${req.query.id}'`
    const getImgQuery = `SELECT image FROM courses WHERE id ='${req.query.id}'`
    connection.query(getImgQuery, (err,data)=>{
        if(!err){
            fs.unlink("../assets/img/courses/"+data[0].image, (err)=>{console.log(err)});
            connection.query(deleteCourseQuery, (err)=>{
                if(!err){
                    res.redirect('/admin/pages/courses/index.html');
                }
            })
        }
    })
})

//==================== DELETE trainer from database ===========================
app.get('/instructor/destroy',(req,res)=>{
    const deleteTrainerQuery = `DELETE FROM instructors WHERE id ='${req.query.id}'`
    const getImgQuery = `SELECT image FROM instructors WHERE id ='${req.query.id}'`
    connection.query(getImgQuery, (err,data)=>{
        if(!err){
            fs.unlink("../assets/img/instructors/"+data[0].image, (err)=>{console.log(err)});
            connection.query(deleteTrainerQuery,req.body,(err)=>{
                if(!err) {
                    res.redirect('/admin/pages/instructors/index.html');
                }
            })
        }
    })
})


//==================== call-up course from database ==========================
app.get('/CALLUPcourses',(req,res)=>{
    const getQuery = "SELECT * FROM courses WHERE ID = '" + req.query.ID + "'";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

//==================== call-up instructor from database ======================
app.get('/CALLUPinstructors',(req,res)=>{
    const getQuery = "SELECT * FROM instructors WHERE ID = '" + req.query.ID + "'";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

//==================== GET New course from Database ==========================
app.get('/GETNewCourses',(req,res)=>{
    const getQuery = " SELECT * FROM `courses` WHERE IF( YEAR(CURRENT_DATE) - YEAR(date) = 0 ,    MONTH(CURRENT_DATE) - MONTH(date) < 3 AND MONTH(CURRENT_DATE) - MONTH(date) > -1 , IF(YEAR(CURRENT_DATE) - YEAR(date) = 1 , MONTH(CURRENT_DATE) - MONTH(date) < 12 AND MONTH(CURRENT_DATE) - MONTH(date) > 8,'NO'));";
    
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        console.log("---"+data);
        res.send({'results':data})
    })
})

//==================== GET Best Students from Database =======================
app.get('/GETBestStudents',(req,res)=>{
    const getQuery = " SELECT * FROM `students` WHERE degree = 'excellent' ";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})


app.post('/achievements/store', upload_achievement.array('img') ,(req,res)=>{
    const saveQuery = "INSERT INTO achievements SET ?";
    let image =[];
    console.log(req.files)
    req.files.forEach((elem)=>{
        image.push(elem.filename)
    })
    req.body.img = JSON.stringify({'data':image})
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/achievements/index.html');
        }
    })
})


app.post('/achievements/update', upload_achievement.array('img') ,(req,res)=>{
    console.log(req.body)
    const updateQuery = "UPDATE achievements SET ? WHERE id=" + req.body.id;
    const getImgQuery = `SELECT img FROM achievements WHERE id ='${req.body.id}'`
    connection.query(getImgQuery,(err,data)=>{
        if(!err){
            data[0].img = JSON.parse(data[0].img)
            if(req.files.length){
                req.files.forEach((elem)=>{
                    data[0].img.data.push(elem.filename)
                })
            }
            req.body.img = JSON.stringify(data[0].img)
            connection.query(updateQuery,req.body,(err)=>{
                if(!err) {
                    res.redirect('/admin/pages/achievements/index.html');
                }
            })        
        }
    })
})


app.get('/achievements',(req,res)=>{
    const getQuery = "SELECT * FROM achievements";
    connection.query(getQuery,(err,data)=>{
        data.forEach(elem=>{
            elem.img = JSON.parse(elem.img)
        })
        res.send({'results':data})
    })
})

app.get('/achievements/show',(req,res)=>{
    const getQuery = `SELECT * FROM achievements where id =${req.query.id}`;
    connection.query(getQuery,(err,data)=>{
        data[0].img = JSON.parse(data[0].img)
        console.log(err);
        res.send({'results':data})
    })
})


app.get('/achievements/destroy',(req,res)=>{
    const deleteQuery = `DELETE FROM achievements WHERE id ='${req.query.id}'`
    const getImgQuery = `SELECT img FROM achievements WHERE id ='${req.query.id}'`
    connection.query(getImgQuery,(err,data)=>{
        if(!err){
            data[0].img = JSON.parse(data[0].img)
            data[0].img.data.forEach((elem)=>{
                fs.unlink("../assets/img/achievements/"+elem, (err)=>{console.log(err)});
            })
            connection.query(deleteQuery, (err)=>{
                if(!err) {
                    res.redirect('/admin/pages/achievements/index.html');
                }
            })
        }
    })
})


app.get('/achievements/destroyImg', (req,res)=>{
    fs.unlink("../assets/img/achievements/"+req.query.img, (err)=>{console.log(err)});
    let get_Q = `SELECT img FROM achievements WHERE id ='${req.query.id}'`
    let put_Q = `UPDATE achievements SET ? WHERE id = ${req.query.id}`
    connection.query(get_Q,(err,data)=>{
        if(!err){
            data[0].img = JSON.parse(data[0].img)
            data[0].img.data.splice(data[0].img.data.indexOf(req.query.img), 1)
            connection.query(put_Q,{'img':JSON.stringify({'data':data[0].img.data})},(err)=>{
                if(!err){
                    res.status(200).send({"results":'done'})
                }
            })
        }
    })
})


app.post('/latest_news/store', upload_news.single('image'), (req,res)=>{
    const saveQuery = "INSERT INTO latest_news SET ?";
    req.body.image = req.file.filename;
    console.log(req.body)
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('../admin/pages/news/index.html');
        }
    })
})


app.post('/latest_news/update', upload_news.single('image'), (req,res)=>{
    console.log(req.body)
    const updateQuery = "UPDATE latest_news SET ? WHERE id=" + req.body.id;
    const getImgQuery = `SELECT image FROM latest_news WHERE id =${req.body.id}`
    connection.query(getImgQuery,(err,data)=>{
        if(!err){
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink("../assets/img/news/"+data[0].image, (err)=>{console.log(err)});
            }else{
                delete req.body.image
            }
            connection.query(updateQuery,req.body,(err)=>{
                if(!err) {
                    res.redirect('../admin/pages/news/index.html');
                }
            })
        }
    })
})


app.get('/latest_news',(req,res)=>{
    const getQuery = "SELECT * FROM latest_news ";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/latest_news/show',(req,res)=>{
    const getQuery = "SELECT * FROM latest_news where id = " + req.query.id;
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})


app.get('/latest_news/destroy',(req,res)=>{
    const deleteQuery = "DELETE FROM `latest_news` WHERE ID ='" + req.query.id + "'"
    const getImgQuery = `SELECT image FROM latest_news WHERE id =${req.query.id}`
    connection.query(getImgQuery,(err,data)=>{
        if(!err){
            fs.unlink("../assets/img/news/"+data[0].image, (err)=>{console.log(err)});
            connection.query(deleteQuery, (err)=>{
                if(!err) {
                    res.redirect('../admin/pages/news/index.html');
                }
            })
        }
    })
})

app.post('/aboutus/update', upload_aboutUs.single('image'), (req,res)=>{
    const updateQuery = "UPDATE about_us SET ? WHERE id=1";
    const getImgQuery = `SELECT image FROM about_us WHERE id =1`
    connection.query(getImgQuery,(err,data)=>{
        if(!err){
            if(req.file){
                req.body.image = req.file.filename;
                fs.unlink('../assets/img/'+data[0].image,(err)=>{console.log(err)})
            }else{
                delete req.body.image
            }
            connection.query(updateQuery,req.body,(err)=>{
                if(!err) {
                    res.redirect('/admin/pages/about_us/create.html');
                }
            })
        }
    })
})

app.get('/aboutus/show',(req,res)=>{
    const getQuery = "SELECT * FROM about_us where id=1";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/category',(req,res)=>{
    const getQuery = "SELECT * FROM course_category"
    connection.query(getQuery,(err,data)=>{
        console.log(err)
        res.send({'results':data})
    })
})
//==================== GET tracks from Database ==============================
app.get('/Tracks',(req,res)=>{
    const getQuery = "SELECT tracks.* , instructors.name as instructor_name FROM tracks INNER JOIN instructors ON tracks.instructor_id = instructors.id";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data});
    });
});

//==================== Get selected track from database ======================
app.get('/Tracks/show',(req,res)=>{
    const getQuery = `SELECT tracks.* , instructors.name as instructor_name FROM tracks INNER JOIN instructors ON tracks.instructor_id = instructors.id WHERE tracks.ID = '${req.query.ID}'`;
    const getCourseQuery = `SELECT tracks_courses_relations.course_id , courses.course_name FROM tracks_courses_relations INNER JOIN courses ON tracks_courses_relations.course_id = courses.id WHERE tracks_courses_relations.track_id = ${req.query.ID}`
    connection.query(getQuery,(err,data)=>{
        if(!err){
            connection.query(getCourseQuery,(err,data2)=>{
                if(!err){
                    let courses = data2.map((elem)=>{
                        return {id:elem.course_id,name:elem.course_name}
                    })
                    data[0].courses = courses
                    res.send({'results':data})
                }
            })
        }
    })
})

//==================== Get selected track courses from database ==============
app.get('/Tracks/courses/show',(req,res)=>{
    const getCourseQuery = `SELECT tracks_courses_relations.course_id , courses.course_name FROM tracks_courses_relations INNER JOIN courses ON tracks_courses_relations.course_id = courses.id WHERE tracks_courses_relations.track_id = ${req.query.ID}`
    connection.query(getCourseQuery,(err,data)=>{
        if(!err){
            res.send({'results':data})
        }
    })
});

//==================== ADD track to Database ================================
app.post('/tracks/store', upload_tracks.single('image') ,(req,res)=>{
    let courses_id = req.body.C_ID
    delete req.body.C_ID 
    req.body.image = req.file.filename;
    const saveQuery = `INSERT INTO tracks SET ?;`;
    const saveRelationQuery = `INSERT INTO tracks_courses_relations ( track_id , course_id ) VALUES ?`
    connection.query(saveQuery,req.body,(err,data)=>{
        if(!err) {
            let data2 = courses_id.map((elem)=>{
                return [data.insertId,parseInt(elem)]
            })
            console.log([data2])
            connection.query(saveRelationQuery,[data2],(err)=>{
                if(!err){
                    res.redirect('/admin/pages/tracks/index.html');
                }
            })
        }
    })
})

//==================== UPDATE Track from database ===========================
app.post('/Tracks/update' ,upload_tracks.single('image') ,(req,res)=>{
    if(typeof(req.body.C_ID)=='string'){
        req.body.C_ID = [req.body.C_ID]
    }else if(!req.body.C_ID){
        req.body.C_ID = []
    }
    const saveQuery = "UPDATE tracks SET ? WHERE ID=" + req.body.ID + "";
    const getImgQuery = `SELECT image FROM tracks WHERE ID ='${req.body.ID}'`;
    const getRelationQuery = `SELECT id, course_id FROM tracks_courses_relations WHERE track_id = ${req.body.ID}`
    let deleteRelationQuery = `DELETE FROM tracks_courses_relations WHERE 0`
    const addRelationQuery = `INSERT INTO tracks_courses_relations ( track_id , course_id ) VALUES ?`
    let addedCourses_id =req.body.C_ID
    let deletedCourse_id = []
    delete req.body.C_ID
    connection.query(getImgQuery, (err, data)=>{
        if(!err){
            if(req.file){
                fs.unlink("../assets/img/tracks/"+data[0].image, (err)=>{console.log(err)});
                req.body.image = req.file.filename;
            }else{
                delete req.body.image
            }
            connection.query(getRelationQuery,(err,data2)=>{
                if(!err){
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
                    connection.query(deleteRelationQuery+deletedCourse_id,(err)=>{
                        if(!err){
                            connection.query(saveQuery,req.body,(err)=>{
                                if(!err){
                                    if(addedCourses_id[0]){
                                        connection.query(addRelationQuery,[addedCourses_id],(err)=>{
                                            if(!err) {
                                                res.redirect('/admin/pages/tracks/index.html');
                                            }
                                        })
                                    }else{res.redirect('/admin/pages/tracks/index.html');}
                                }
                            })
                        }
                    })
                }
            })
            
        }
    })    
})

//==================== DELETE Track from database ===========================
app.get('/Tracks/destroy',(req,res)=>{
    const deleteTrackQuery = `DELETE FROM tracks WHERE ID ='${req.query.id}'`
    const getImgQuery = `SELECT image FROM tracks WHERE ID ='${req.query.id}'`
    connection.query(getImgQuery, (err,data)=>{
        if(!err){
            fs.unlink("../assets/img/tracks/"+data[0].image, (err)=>{console.log(err)});
            connection.query(deleteTrackQuery, (err)=>{
                if(!err){
                    res.redirect('/admin/pages/tracks/index.html');
                }
            })
        }
    })
})

app.post('/category/store', (req,res)=>{
    const saveQuery = "INSERT INTO course_category SET ?";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/category/index.html');
        }
    })
})

app.get('/category',(req,res)=>{
    const getQuery = "SELECT * FROM course_category ";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/category/show',(req,res)=>{
    const getQuery = "SELECT * FROM course_category where id = " + req.query.id;
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.post('/category/update', (req,res)=>{
    const saveQuery = "UPDATE course_category SET ? WHERE id="+req.body.id;
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/category/index.html');
        }
    })
})

app.get('/category/destroy',(req,res)=>{
    const deleteQuery = "DELETE FROM course_category WHERE id ="+req.query.id;//delete relations of courses on delete
    const deleteCourseQuery = `DELETE FROM courses WHERE category_id = ${req.query.id}`
    connection.query(deleteQuery, (err)=>{
        if(!err) {
            connection.query(deleteCourseQuery,(err)=>{
                if(!err){
                    res.redirect('/admin/pages/category/index.html');
                }
            })
        }else{console.log(err)}
    })
})

app.get('/achievements/event',(req,res)=>{
    const getQuery = "SELECT * FROM achievements WHERE type = 'event'";
    connection.query(getQuery,(err,data)=>{
        data.forEach(elem=>{
            elem.img = JSON.parse(elem.img)
        })
        res.send({'results':data})
    })
})

app.get('/achievements/comp',(req,res)=>{
    const getQuery = "SELECT * FROM achievements WHERE type = 'competition'";
    connection.query(getQuery,(err,data)=>{
        data.forEach(elem=>{
            elem.img = JSON.parse(elem.img)
        })
        res.send({'results':data})
    })
})

app.get('/courses/count',(req,res)=>{
    const getQuery = "SELECT COUNT(course_name) AS courses_count FROM courses";
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})

app.get('/tracks/count',(req,res)=>{
    const getQuery = "SELECT COUNT(name) AS tracks_count FROM tracks";
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})

app.get('/instructors/count',(req,res)=>{
    const getQuery = "SELECT COUNT(name) AS instructors_count FROM instructors";
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})

app.get('/achievements/count',(req,res)=>{
    const getQuery = "SELECT COUNT(title) AS achievements_count FROM achievements";
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})

app.get('/categories/chart', (req, res)=>{
    const getCategories = "SELECT COUNT(courses.category_id) AS course_count, course_category.name FROM courses INNER JOIN course_category ON courses.category_id = course_category.id GROUP by category_id";
    connection.query(getCategories, (err, data)=>{
        if(err) {
            console.log(err);
        } else {
            let category_names = [];
            let course_count = [];
            for(let i =0; i<data.length; i++) {
                category_names.push(data[i].name);
                course_count.push(data[i].course_count)
            }
            res.send({"names": category_names, "count": course_count});
        }
    })
})

app.post('/promo_code/store',(req,res)=>{
    const saveQuery = "INSERT INTO promo_code SET ?";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/promo_code/index.html');
        }
    })
})


app.post('/promo_code/update',(req,res)=>{
    const updateQuery = "UPDATE promo_code SET ? WHERE id=" + req.body.id;
        connection.query(updateQuery,req.body,(err)=>{
            if(!err) {
                res.redirect('/admin/pages/promo_code/index.html');
            }
        })     
})


app.get('/promo_code',(req,res)=>{
    const getQuery = "SELECT * FROM promo_code";
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})

app.get('/promo_code/show',(req,res)=>{
    const getQuery = `SELECT * FROM promo_code where id =${req.query.id}`;
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})


app.get('/promo_code/destroy',(req,res)=>{
    const deleteQuery = `DELETE FROM promo_code WHERE id ='${req.query.id}'`
        connection.query(deleteQuery, (err)=>{
            if(!err) {
                res.redirect('/admin/pages/promo_code/index.html');
            }
        })
})

app.get('/markters',(req,res)=>{
    const getQuery = "SELECT * FROM users WHERE type = 3";
    connection.query(getQuery,(err,data)=>{
        res.send({'results':data})
    })
})