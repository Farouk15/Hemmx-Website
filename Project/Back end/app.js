// // // // // // // require express modules // // // // // // // // // // // / 
const express = require('express');                     // use module named express 
const app = express();                                  // excute express
const Hash = require('./Hash');                         // import hashing function
const multer = require('multer');
const path = require("path");
const uuid = require("uuid");
const fs = require('fs');
app.listen(2005);                                       // listen and reply on port 2005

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
        destStorage(null,'../assets/img/trainers');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const A_storage = multer.diskStorage({
    destination: (req,file,destStorage)=>{
        destStorage(null,'../assets/img/achievement');
    },
    filename: (req,file,fileName)=>{
        let name = uuid.v1();
        fileName(null,name+path.extname(file.originalname));
    }
})
const upload_courses = multer({C_storage});
const upload_instructor = multer({I_storage});
const upload_achievement = multer({A_storage});

// // // // // // // MySql database connect // // // // // // // // // // // // 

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
app.use((req,res,next)=>{
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','*');
    res.setHeader('Access-Control-Allow-Headers','*');
    next();
})

//==================== URL encoding ==========================================
app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use('/admin', express.static('../admin'));
//==================== ADD course to Database ================================
app.post('/courses/store', upload_courses.single('image') ,(req,res)=>{
    req.body.image = req.file.name;
    const saveQuery = "INSERT INTO courses SET ?";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/courses/index.html');
        }
    })
})

//==================== Edit course to Database ================================
app.put('/courses/update', upload_courses.single('image') ,(req,res)=>{
    if(req.file){
        fs.unlink("../assets/img/courses/"+req.body.image, (err)=>{console.log(err)});
        req.body.image = req.file.filename;
    }
    const saveQuery = "UPDATE courses SET ? WHERE ID='" + req.query.id + "'";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/courses/index.html');
        }
    })
})

//==================== Edit instructor to Database ================================
app.put('/instructor/update', upload_instructor.single('image') ,(req,res)=>{
    if(req.file){
        fs.unlink("../assets/img/trainers/"+req.body.image, (err)=>{console.log(err)});
        req.body.image = req.file.filename;
    }
    const saveQuery = "UPDATE instructors SET ? WHERE id="+req.body.id;
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/instructors/index.html');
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
    connection.query(addTrainerQuery,req.body,(err,data)=>{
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
            fs.unlink("../assets/img/courses/"+data.image, (err)=>{console.log(err)});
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
    const deleteTrainerQuery = `DELETE FROM instructors WHERE ID ='${req.body.id}'`
    const getImgQuery = `SELECT image FROM instructors WHERE ID ='${req.query.id}'`
    connection.query(getImgQuery, (err,data)=>{
        if(!err){
            fs.unlink("../assets/img/trainers/"+data.image, (err)=>{console.log(err)});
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


app.post('/achievements/store', upload_achievement.array('image') ,(req,res)=>{
    const saveQuery = "INSERT INTO achievements SET ?";
    let image =[];
    req.files.forEach((elem)=>{
        image.push(elem.filename)
    })
    req.body.images = JSON.stringify({'data':image})
    console.log(req.body)
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/achievements/index.html');
        }
    })
})


app.post('/achievements/update', upload_achievement.array('image') ,(req,res)=>{
    console.log(req.body)
    const updateQuery = "UPDATE achievements SET ? WHERE id=" + req.body.id;
    if(req.files.length){
        req.files.filename.forEach((elem)=>{
            req.body.images.data.push(elem)
        })
    }
    req.body.images = JSON.stringify(req.body.images)
    connection.query(updateQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/achievements/index.html');
        }
    })
})


app.get('/achievements',(req,res)=>{
    const getQuery = "SELECT * FROM achievements ";
    connection.query(getQuery,(err,data)=>{
        data.forEach(elem=>{
            elem.images = JSON.parse(elem.images)
        })
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/achievements/show',(req,res)=>{
    const getQuery = `SELECT * FROM achievements where id =${req.query.id}`;
    connection.query(getQuery,(err,data)=>{
        data[0].images = JSON.parse(data[0].images)
        console.log(err);
        res.send({'results':data})
    })
})


app.get('/achievements/destroy',(req,res)=>{
    const deleteQuery = `DELETE FROM achievements WHERE id ='${req.query.id}'`
    const getImgQuery = `SELECT images FROM achievements WHERE id ='${req.query.id}'`
    connection.query(getImgQuery,(err,data)=>{
        if(!err){
            data.images = JSON.parse(data.images)
            data.images.data.forEach((elem)=>{
                fs.unlink("../assets/img/achievement/"+elem, (err)=>{console.log(err)});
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
    fs.unlink("../assets/img/achievement"+req.query.img, (err)=>{console.log(err)});
    let get_Q = `GET images FROM achievements WHERE id ='${req.query.id}' AS images`
    let put_Q = `UPDATE achievements SET ? WHERE id = ${req.query.id}`
    connection.query(get_Q,(err,data)=>{
        if(!err){
            data.images = JSON.parse(data.images)
            data.images.data.splice(data.images.data.indexOf(req.query.img), 1)
            connection.query(put_Q,{'images':JSON.stringify({'data':data.images.data})},(err)=>{
                if(!err){
                    res.status(200).send('done')
                }
            })
        }
    })
})


app.post('/latest_news/store', (req,res)=>{
    const saveQuery = "INSERT INTO latest_news SET ?";
    console.log(req.body)
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('../admin/pages/news/index.html');
        }
    })
})


app.post('/latest_news/update', (req,res)=>{
    console.log(req.body)
    const updateQuery = "UPDATE latest_news SET ? WHERE id=" + req.body.id;
    connection.query(updateQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('../admin/pages/news/index.html');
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
    connection.query(deleteQuery, (err)=>{
        if(!err) {
            res.redirect('../admin/pages/news/index.html');
        }
    })
})

app.post('/aboutus/update', (req,res)=>{
    const updateQuery = "UPDATE about_us SET ? WHERE id=1";
    connection.query(updateQuery,req.body,(err)=>{

        if(!err) {
            res.redirect('/admin/pages/about_us/create.html');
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
    const getQuery = "SELECT * FROM tracks ";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data});
    });
});

//==================== Get selected track from database ======================
app.get('/Tracks/show',(req,res)=>{
    const getQuery = "SELECT * FROM tracks WHERE ID = '" + req.query.ID + "'";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

//==================== Get selected track courses from database ==============
app.get('/Tracks/courses/show',(req,res)=>{
    var IDarray = req.query.ID.split(",");
    let getQuery = "SELECT * FROM courses WHERE ";
    for(var i=0; i<IDarray.length; i++)
    {
        if(i == 0)
        {
            getQuery = getQuery.concat(" ID = '"+IDarray[i]+"'")
        }else
        {
            getQuery = getQuery.concat(" OR ID = '"+IDarray[i]+"'")
        }   
    };
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
});
