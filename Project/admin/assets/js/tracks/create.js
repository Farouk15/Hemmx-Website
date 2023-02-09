let instructor_names = document.getElementById('instructor_names');
let category_names = document.getElementById('category_names');

fetch("http://localhost:2005/instructor").then((results)=>{return results.json();}).then((results)=>{
    for(var i=0; i<results.results.length; i++) {
        instructor_names.innerHTML += `
            <option value=${results.results[i].id}>${results.results[i].name}</option>
        `
    }
})

fetch("http://localhost:2005/category").then((results)=>{return results.json();}).then((results)=>{
    for(var i=0; i<results.results.length; i++) {
        category_names.innerHTML += `
            <option value=${results.results[i].id}>${results.results[i].name}</option>
        `
    }
})

// ========================== Build courses checkbox section in modal ==================================================================================================
// 1. Preparing the Url
let getCoursesUrl = "http://localhost:2005/courses";
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : courses , Array name : results )
fetch(getCoursesUrl).then((courses)=>{return courses.json();}).then((courses)=>{
    // 3.looping on all array indexes
    for (var i=0; i<courses.results.length ; i++)
    {
        courses_checkbox.innerHTML +=
        `
        <div class="form-check form-check-inline" style="padding-right: 1.5em;">
            <input class="form-check-input" name="C_ID" type="checkbox" id="course_${courses.results[i].id}" value="${courses.results[i].id}">
            <label class="form-check-label" for="course_${courses.results[i].id}">${courses.results[i].course_name}</label>
        </div>
        `
    }
});