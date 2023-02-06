// // // // // // // require express modules // // // // // // // // // // // / 
const express = require('express');                     // use module named express 
const app = express();                                  // excute express
const Hash = require('./Hash');                         // import hashing function
app.listen(2005);                                       // listen and reply on port 2005

//==================== test the server =======================================
app.get('/test',(req,res)=>{res.send('connection is working')});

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
app.post('/courses/store', (req,res)=>{
    const saveQuery = "INSERT INTO courses SET ?";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/courses/index.html');
        }
    })
})

//==================== Edit course to Database ================================
app.post('/courses/update', (req,res)=>{
    const saveQuery = "UPDATE courses SET ? WHERE id='" + req.body.id + "'";
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/courses/index.html');
        }
    })
})

//==================== Edit course to Database ================================
app.post('/instructor/update', (req,res)=>{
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

//==================== ADD course to Database ================================
app.post('/instructor/store', (req,res)=>{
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
    const deleteCourseQuery = "DELETE FROM `courses` WHERE id ='" + req.query.id + "'"
    connection.query(deleteCourseQuery, (err)=>{
        if(!err) {
            res.redirect('/admin/pages/courses/index.html');
        }
    })
})

//==================== DELETE trainer from database ===========================
app.get('/instructor/destroy',(req,res)=>{
    const deleteinstructorQuery = "DELETE FROM instructors WHERE id ="+req.query.id
    connection.query(deleteinstructorQuery,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/instructors/index.html');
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


app.post('/achievements/store', (req,res)=>{
    const saveQuery = "INSERT INTO achievements SET ?";
    console.log(req.body)
    connection.query(saveQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/achievements/index.html');
        }
    })
})


app.post('/achievements/update', (req,res)=>{
    const updateQuery = "UPDATE achievements SET ? WHERE id=" + req.body.id;
    connection.query(updateQuery,req.body,(err)=>{
        if(!err) {
            res.redirect('/admin/pages/achievements/index.html');
        }
    })
})


app.get('/achievements',(req,res)=>{
    const getQuery = "SELECT * FROM achievements ";
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

app.get('/achievements/show',(req,res)=>{
    const getQuery = "SELECT * FROM achievements where id = " + req.query.id;
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})


app.get('/achievements/destroy',(req,res)=>{
    const deleteQuery = "DELETE FROM `achievements` WHERE id ='" + req.query.id + "'"
    connection.query(deleteQuery, (err)=>{
        if(!err) {
            res.redirect('/admin/pages/achievements/index.html');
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
    const deleteQuery = "DELETE FROM course_category WHERE id ="+req.query.id;
    connection.query(deleteQuery, (err)=>{
        if(!err) {
            res.redirect('/admin/pages/category/index.html');
        }
    })
})