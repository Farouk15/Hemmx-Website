let course_ID = document.getElementById('course_ID'); // Get the ID of the course
let course_name = document.getElementById('course_name'); // Get the name of the course
let about_course = document.getElementById('about_course'); // Get the details of the course
let course_topic = document.getElementById('course_topic'); // Get the topic of the course
let course_price = document.getElementById('course_price'); // Get the price of the course
let course_trainer_name = document.getElementById('course_trainer_name'); // Get the trainer name of the course
let course_AS = document.getElementById('course_AS'); // Get the available seats of the course
let course_Schedule = document.getElementById('course_Schedule'); // Get the schedule of the course add-course-button
let add_course_button = document.getElementById('add_course_button'); // Get the schedule of the course add-course-button
let card_build_up = document.getElementById('courses_object')


/////////Connect to local server and insert into database////////////////////////////
add_course_button.onclick = ()=>{

    // 1. create object
    let saveDataToDatabase = {'ID' : course_ID.value , 'image' : '../assets/img/Blank-Photo.jpg' , 'topic' : course_topic.value , 'price' : course_price.value , 'course_name' : course_name.value  , 'description' : about_course.value , 'price' : course_price.value , 'trainer_name' : course_trainer_name.value , 'available_seats' : course_AS.value , 'schedule' : course_Schedule.value }
    // 2. create url
    let saveUrl = 'http://localhost:2005/saveUrl'; // address = API = URL = Hotline
   // 3.
   console.log(saveUrl);

    fetch(saveUrl,{
        method : 'POST',
        headers : {'content-Type':'application/json'},
        body : JSON.stringify(saveDataToDatabase)
    })

    // let getUrl = http://localhost:2005/getUrl;
    // console.log(getUrl)
    // fetch(getUrl).then((results)=>{return results.json();}).then((results)=>{
    //     console.log(results)
    // })
}

  
let getUrl = "http://localhost:2005/getUrl?";
console.log(getUrl)
fetch(getUrl).then((results)=>{return results.json();}).then((results)=>{
    console.log(results)
    let card_build_up = document.getElementById('courses_object')
    for( i=0 ; i<results.length ; i++ )
{
    card_build_up.innerHTML += 
    ``$(results[i].image)`

    <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
    <div class='member'>
    <img src=' `$(results[i].image)` ' class='img-fluid' alt=''>
    <div class='member-content'>
    <h4> + results[i].course_name + </h4>
    <button type='submit' class='btn btn-primary btn-callup' style='margin-right:0.25em;'><i class='bi bi-box-arrow-up-right'></i></button>
    <button type='submit' class='btn btn-primary btn-callup' style='margin-left:0.25em;'><i class='bi bi-trash-fill'></i></button>
    </div>
    </div>
    </div>
    `
}
    
})
//  function test(){console.log(test)}
// module.exports =  test;
