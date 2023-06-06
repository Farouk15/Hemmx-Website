const Category = require('../../models/category.model');
const Course = require('../../models/course.model');

class CategoryController {

    static index(req, res) {
        Category.all().then(data=>{
            res.render('admin/pages/category', {records: data});
        });
    }

    static show(req, res) {
        Category.find(req.query.id).then(data=>{
            res.send({'results': data})
        });
    }

    static create(req, res) {
        res.render('admin/pages/category/create');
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
