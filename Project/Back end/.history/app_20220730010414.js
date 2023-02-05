// // // // // // // require express modules // // // // // // // // // // // / 
const express = require('express'); // use module named express 
const app = express(); // excute express
app.listen(2005); // listen and reply on port 2005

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

//==================== ADD course to Database ================================
// app.post('/ADDcourse', (req,res)=>{
//     const saveQuery = "INSERT INTO courses SET ?";
//     connection.query(saveQuery,req.body,(err,data)=>{
//     console.log(err);
//     console.log('course added !!')
//     })
// })

//==================== Edit course to Database ================================
// app.put('/Savecourse', (req,res)=>{
//     const saveQuery = "UPDATE courses SET ? WHERE ID='" + req.query.ID + "'";
//     connection.query(saveQuery,req.body,(err)=>{res.send(err);})
// })

//==================== Edit course to Database ================================
// app.put('/Savetrainer', (req,res)=>{
//     const saveQuery = "UPDATE instructors SET ? WHERE ID='" + req.query.ID + "'";
//     connection.query(saveQuery,req.body,(err)=>{res.send(err);})
// })

//==================== ADD course to Database ================================
// app.post('/ADDtrainer', (req,res)=>{
//     const addTrainerQuery = "INSERT INTO instructors SET ?";
//     connection.query(addTrainerQuery,req.body,(err,data)=>{
//     console.log(err);
//     console.log('trainer added !!')
//     })
// })

//==================== GET course from Database ==============================
// app.get('/GETcourses',(req,res)=>{
//     const getQuery = "SELECT * FROM courses ";
//     console.log(getQuery);
//     connection.query(getQuery,(err,data)=>{
//         console.log(err);
//         res.send({'results':data})
//     })
// })

//==================== GET messages from Database ==============================
// app.get('/GETmessages',(req,res)=>{
//     const getQuery = "SELECT * FROM message ";
//     console.log(getQuery);
//     connection.query(getQuery,(err,data)=>{
//         console.log(err);
//         res.send({'mArr':data})
//     })
// })

// //==================== GET messages from Database ==============================
// app.get('/GetSelectedMessages',(req,res)=>{
//     const getQuery = "SELECT * FROM message WHERE ID='"+ req.query.ID +"'";
//     console.log(getQuery);
//     connection.query(getQuery,(err,data)=>{
//         console.log(err);
//         res.send({'smArr':data})
//     })
// })

// //==================== GET trainers from Database ============================
// app.get('/GETtrainer',(req,res)=>{
//     const getTrainerQuery = "SELECT * FROM instructors"
//     console.log(getTrainerQuery)
//     connection.query(getTrainerQuery,(err,data)=>{
//         console.log(err)
//         res.send({'results':data})
//     })
// })

// //==================== GET Messages from Database ============================
// app.get('/GETmessages',(req,res) => {
//     const getMessagesQuery = "SELECT * FROM messages"
//     connection.query(getMessagesQuery,(err,data) => {
//         res.send({'results':data})
//     })
// })

// //==================== DELETE course from database ===========================
// app.delete('/DELETEcourse',(req,res)=>{
//     const deleteCourseQuery = "DELETE FROM `courses` WHERE ID ='" + req.body.ID + "'"
//     console.log(deleteCourseQuery)
//     connection.query(deleteCourseQuery,req.body,(err)=>{res.send(err);})
// })

// //==================== DELETE trainer from database ===========================
// app.delete('/DELETEinstructor',(req,res)=>{
//     const deleteCourseQuery = "DELETE FROM `instructors` WHERE ID ='" + req.body.ID + "'"
//     console.log(deleteCourseQuery)
//     connection.query(deleteCourseQuery,req.body,(err)=>{res.send(err);})
// })

// // app.delete('/deleteUrl', (req,res)=>{
// //     const deleteQuery = "DELETE FROM nasa WHERE reporterName ='"+req.body.reporterName+"'"
// //     connection.query(deleteQuery,req.body,(err,data)=>{
// //     console.log(err);
// //     })
// // })

// //==================== call-up course from database ==========================
// app.get('/CALLUPcourses',(req,res)=>{
//     const getQuery = "SELECT * FROM courses WHERE ID = '" + req.query.ID + "'";
//     console.log(getQuery);
//     connection.query(getQuery,(err,data)=>{
//         console.log(err);
//         res.send({'results':data})
//     })
// })

// //==================== call-up instructor from database ======================
// app.get('/CALLUPinstructors',(req,res)=>{
//     const getQuery = "SELECT * FROM instructors WHERE ID = '" + req.query.ID + "'";
//     console.log(getQuery);
//     connection.query(getQuery,(err,data)=>{
//         console.log(err);
//         res.send({'results':data})
//     })
// })

// //==================== send massage to database ==============================
// app.post('/SENDmassage',(req,res) => {
//     const sendMassage = "INSERT INTO message SET ?"
//     console.log(sendMassage)
//     connection.query(sendMassage,req.body,(err,data) => {
//         console.log(err)
//     })
// })

//==================== GET New course from Database ==========================
app.get('/GETNewCourses',(req,res)=>{
    const getQuery = " SELECT * FROM `courses` WHERE IF( YEAR(CURRENT_DATE) - YEAR(date) = 0 ,    MONTH(CURRENT_DATE) - MONTH(date) < 3 AND MONTH(CURRENT_DATE) - MONTH(date) > -1 , IF(YEAR(CURRENT_DATE) - YEAR(date) = 1 , MONTH(CURRENT_DATE) - MONTH(date) < 12 AND MONTH(CURRENT_DATE) - MONTH(date) > 8,'NO'));";
    
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})

//==================== GET Best Students from Database =======================
app.get('/GETBestStudents',(req,res)=>{
    const getQuery = " SELECT * FROM `students` WHERE degree = 'excellent' ";
    console.log(getQuery);
    connection.query(getQuery,(err,data)=>{
        console.log(err);
        res.send({'results':data})
    })
})