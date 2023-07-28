const Authorization = require('../../middleware/Authorization');
const Category = require('../../models/category.model');
const Course = require('../../models/course.model');

class CategoryController {

    static index(req, res) {
        Category.all().then(data=>{
            if(res.locals.isLoggedIn) {
                if(res.locals.type == "admin") {
                    Authorization.checkAdmin(req, res).then(admin => {
                        res.render('admin/pages/category', {records: data, admin: admin});
                    })
                } else {
                    res.redirect('/login')
                }
            } else {
                res.redirect('/dashboard/login')
            }
        });
    }

    static show(req, res) {
        Category.find(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static create(req, res) {
        if(res.locals.isLoggedIn) {
            if(res.locals.type == "admin") {
                Authorization.checkAdmin(req, res).then(admin => {
                    res.render('admin/pages/category/create', {admin: admin});
                })
            } else {
                res.redirect('/login')
            }
        } else {
            res.redirect('/dashboard/login')
        }
    }

    static store(req, res) {
        Category.create(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/category');
        });
    }

    static destroy(req, res) {
        Course.destroyCategory(req.query.id).then(data=>{
            Category.destroy(req.query.id).then(data=>{
                res.redirect('http://localhost:2005/dashboard/category');
            });
        });
    }

    static update(req, res) {
        Category.update(req.body).then(data=>{
            res.redirect('http://localhost:2005/dashboard/category');
        });
    }

    static chart(req, res) {
        Category.chartData().then(data=>{
            let category_names = [];
            let course_count = [];
            for(let i =0; i<data.length; i++) {
                category_names.push(data[i].name);
                course_count.push(data[i].course_count)
            }
            res.render({"names": category_names, "count": course_count});
        });
    }
}

module.exports = CategoryController;
