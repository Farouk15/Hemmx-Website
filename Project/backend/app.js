const express = require('express');
const app = express();
const Hash = require('./Hash');
const cors = require('cors');
const Authorization = require('./middleware/Authorization');
app.listen(2005);
app.use(cors());

app.use(express.json());
app.use('/', express.static('../'));
app.use(express.urlencoded({extended:true}));

app.get('/test',(req,res)=>{res.send('connection is working')});

app.use((req, res, next)=>{
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Origin, Content-Type, Accept, token, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    next();
});

// Define Routes
const coursesRoutes = require('./routes/courses.route');
const instructorsRoutes = require('./routes/instructors.route');
const messagesRoutes = require('./routes/messages.route');
const achievementsRoutes = require('./routes/achievements.route');
const newsRoutes = require('./routes/latest_news.route');
const categoriesRoutes = require('./routes/categories.route');
const aboutusRoutes = require('./routes/aboutus.route');
const userRouter = require('./routes/user.route');
const markterRouter = require('./routes/markters.route');
const studentRouter = require('./routes/students.route');
const permissionRouter = require('./routes/permission.route');
const tracksRouter = require('./routes/tracks.route');
const promocodesRouter = require('./routes/promo_code.route');


app.use('/courses', coursesRoutes);
app.use('/instructor', instructorsRoutes);
app.use('/message', messagesRoutes);
app.use('/achievements', achievementsRoutes);
app.use('/latest_news', newsRoutes);
app.use('/category', categoriesRoutes);
app.use('/aboutus', aboutusRoutes);
app.use("/users", userRouter);
app.use("/markters", markterRouter);
app.use("/students", studentRouter);
app.use("/permissions", permissionRouter);
app.use("/tracks", tracksRouter);
app.use("/promo_code", promocodesRouter);