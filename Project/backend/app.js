const express = require('express');
const app = express();
const Hash = require('./Hash');
const path = require('path');
const cors = require('cors');
const Authorization = require('./middleware/Authorization');
const cookieParser = require('cookie-parser')
// const Authorization = require('./middleware/Authorization');
app.listen(2005);

app.set('views', path.join(__dirname, '../views'));
app.use("/public",express.static('../public'));

app.set('view engine', 'ejs');
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({extended:true}));

app.use(cookieParser())

app.use('/', Authorization.isLoggedIn);
app.use('/dashboard', Authorization.isLoggedIn);

app.get('/test',(req,res)=>{res.send('connection is working')});

app.use((req, res, next)=>{
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Origin, Content-Type, Accept, token, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    next();
});

// Define Admin Routes
const indexRoutes = require('./routes/admin/index.route');
const coursesRoutes = require('./routes/admin/courses.route');
const instructorsRoutes = require('./routes/admin/instructors.route');
const messagesRoutes = require('./routes/admin/messages.route');
const achievementsRoutes = require('./routes/admin/achievements.route');
const newsRoutes = require('./routes/admin/latest_news.route');
const categoriesRoutes = require('./routes/admin/categories.route');
const aboutusRoutes = require('./routes/admin/aboutus.route');
const userRouter = require('./routes/admin/user.route');
const markterRouter = require('./routes/admin/markters.route');
const studentRouter = require('./routes/admin/students.route');
const permissionRouter = require('./routes/admin/permission.route');
const tracksRouter = require('./routes/admin/tracks.route');
const promocodesRouter = require('./routes/admin/promo_code.route');
const applicationsRouter = require('./routes/admin/applications.route');


// Define User Routes
const userViewsRouter = require('./routes/user/userViews.route');
const usersRouter = require('./routes/user/user.route');
const empformrouter = require('./routes/user/empform.route');

app.use('/dashboard', indexRoutes);
app.use('/dashboard/courses', coursesRoutes);
app.use('/dashboard/instructor', instructorsRoutes);
app.use('/dashboard/message', messagesRoutes);
app.use('/dashboard/achievements', achievementsRoutes);
app.use('/dashboard/latest_news', newsRoutes);
app.use('/dashboard/category', categoriesRoutes);
app.use('/dashboard/aboutus', aboutusRoutes);
app.use('/dashboard/users', userRouter);
app.use('/dashboard/markters', markterRouter);
app.use('/dashboard/students', studentRouter);
app.use('/dashboard/permissions', permissionRouter);
app.use('/dashboard/tracks', tracksRouter);
app.use('/dashboard/promo_code', promocodesRouter);
app.use('/dashboard/applications', applicationsRouter);



app.use('/', userViewsRouter);
app.use('/user', usersRouter);
app.use('/empform', empformrouter);