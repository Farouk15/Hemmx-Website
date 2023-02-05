// ========================== Initialization ===========================================================================================================================

let course_ID = document.getElementById('course_ID');                           // Get the ID of the course
let course_name = document.getElementById('course_name');                       // Get the name of the course
let about_course = document.getElementById('about_course');                     // Get the details of the course
let course_topic = document.getElementById('course_topic');                     // Get the topic of the course
let course_price = document.getElementById('course_price');                     // Get the price of the course
let course_trainer_name = document.getElementById('course_trainer_name');       // Get the trainer name of the course
let course_AS = document.getElementById('course_AS');                           // Get the available seats of the course
let course_Schedule = document.getElementById('course_Schedule');               // Get the schedule of the course 
let add_course_button = document.getElementById('add_course_button');           // the add-course button
let card_build_up = document.getElementById('courses_object');                  // the space that we will build the card in
let Delete = document.getElementById('delete_button');                          // the delete-course button
let callup_course = document.getElementById('callup_course');                   // the callup-course button
let Edit_course_form = document.getElementById('Edit-course-form');             // edit space
let profile_overview = document.getElementById('profile-overview');             // main view space
let course_card = document.getElementById('course-card');                       // Course card section
let course_alert_section = document.getElementById('course-alert-section');     // Add alert section
let save_button = document.getElementById('save-button')                        // Save button
let edit_course_alert = document.getElementById('edit-course-alert')            // Save alert section
let CID = document.getElementById('CID')                                        // ID

setup_courses();

// ================== Connect to local server and insert into database =======================================
add_course_button.onclick = ()=>{

    let saveDataToDatabase = {'image' : 'assets/img/Blank-Photo.jpg' , 'topic' : course_topic.value , 'price' : course_price.value , 'course_name' : course_name.value  , 'description' : about_course.value , 'price' : course_price.value , 'trainer_name' : course_trainer_name.value , 'available_seats' : course_AS.value , 'schedule' : course_Schedule.value }
    let saveUrl = 'http://localhost:2005/ADDcourse'; // address = API = URL = Hotline
    console.log(saveUrl);

    fetch(saveUrl,{
        method : 'POST',
        headers : {'content-Type':'application/json'},
        body : JSON.stringify(saveDataToDatabase)
    })

    course_alert_section.innerHTML =
    `
      <div class="alert alert-success alert-dismissible fade show" role="alert" style="margin-top: 1em;">
          Course Added !!
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;

    setup_courses();
    setup_courses();
}

save_button.onclick = () => {

  let ccourse_name = document.getElementById('ccourse_name');                     // Get the name of the course
  let cabout_course = document.getElementById('cabout_course');                   // Get the details of the course
  let ccourse_topic = document.getElementById('ccourse_topic');                   // Get the topic of the course
  let ccourse_price = document.getElementById('ccourse_price');                   // Get the price of the course
  let ccourse_trainer_name = document.getElementById('ccourse_trainer_name');     // Get the trainer name of the course
  let ccourse_AS = document.getElementById('ccourse_AS');                         // Get the available seats of the course
  let ccourse_Schedule = document.getElementById('ccourse_Schedule');             // Get the schedule of the course 

  let saveDataToDatabase = {'image' : 'assets/img/Blank-Photo.jpg' , 'topic' : ccourse_topic.value , 'price' : ccourse_price.value , 'course_name' : ccourse_name.value  , 'description' : cabout_course.value , 'price' : ccourse_price.value , 'trainer_name' : ccourse_trainer_name.value , 'available_seats' : ccourse_AS.value , 'schedule' : ccourse_Schedule.value }
  console.log(saveDataToDatabase)
  let CID = document.getElementById('CID')
  let saveUrl = 'http://localhost:2005/Savecourse?ID=' + CID.value;
  fetch(saveUrl,{
    method : 'PUT',
    headers : {'content-Type':'application/json'},
    body : JSON.stringify(saveDataToDatabase)
  })

  edit_course_alert.innerHTML =
    `
      <div class="alert alert-success alert-dismissible fade show" role="alert" style="margin-top: 1em;">
          Course Saved !!
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;

  setup_courses();
  setup_courses();
}

function setup_courses()
{
  let getUrl = "http://localhost:2005/GETcourses?";

  fetch(getUrl).then((results)=>{return results.json();}).then((results)=>{
    card_build_up.innerHTML = ``
    for( i=0 ; i<results.results.length ; i++ )
    {
      card_build_up.innerHTML += 
      `
          <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
          <div class='member'>
          <img src=' assets/img/Blank-Photo.jpg ' class='img-fluid' alt=''>
          <div class='member-content'>
          <h4> ${results.results[i].course_name} </h4>
          <button type='button' onclick='callup(${results.results[i].ID})'  class='btn btn-primary btn-callup' style='margin-right:0.25em;'><i class='bi bi-box-arrow-up-right'></i></button>
          <button type='button' onclick='delete_course(${results.results[i].ID})' class='btn btn-primary btn-callup' style='margin-left:0.25em;'><i class='bi bi-trash-fill'></i></button>
          </div>
          </div>
          </div>

      `
    }
  })
}

function delete_course(DID) {
  console.log('start')
  // 1. the key ( ID ) that will be used to delete the data.
  let deletDataFromDatabase = {'ID' : DID }
  console.log(deletDataFromDatabase)
  // 2. Preparing the Url
  let deleteUrl = 'http://localhost:2005/DELETEcourse';

  // 3. The fetch that will delete the data
  fetch(deleteUrl,{
   method:'DELETE',
   headers : {'content-Type':'application/json'},
   body:JSON.stringify(deletDataFromDatabase)
   })

   setup_courses();
   setup_courses();
}


  
function callup(x) {
      let callupUrl = "http://localhost:2005/CALLUPcourses?ID="+x;
      fetch(callupUrl).then((results)=>{return results.json();}).then((results)=>{
        console.log(results)
          Edit_course_form.innerHTML = `
          
            <div class="row mb-3">
              <label for="profileImage" class="col-md-4 col-lg-3 col-form-label">Course Image</label>
              <div class="col-md-8 col-lg-9">
                <img src="${results.results[0].image}" alt="Profile">
                <div class="pt-2">
                  <a href="#" class="btn btn-primary btn-sm" title="Upload new profile image"><i class="bi bi-upload"></i></a>
                  <a href="#" class="btn btn-danger btn-sm" title="Remove my profile image"><i class="bi bi-trash"></i></a>
                </div>
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="fullName" class="col-md-4 col-lg-3 col-form-label">course ID</label>
              <div class="col-md-8 col-lg-9">
                <input name="fullName" type="text" class="form-control" id="CID" value="${results.results[0].ID}">
              </div>
            </div>

            <div class="row mb-3">
              <label for="fullName" class="col-md-4 col-lg-3 col-form-label">course name</label>
              <div class="col-md-8 col-lg-9">
                <input name="fullName" type="text" class="form-control" id="ccourse_name" value="${results.results[0].course_name}">
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="about" class="col-md-4 col-lg-3 col-form-label">About</label>
              <div class="col-md-8 col-lg-9">
                <textarea name="about" class="form-control" id="cabout_course" style="height: 100px">${results.results[0].description}.</textarea>
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="Job" class="col-md-4 col-lg-3 col-form-label">Topic</label>
              <div class="col-md-8 col-lg-9">
                <input name="job" type="text" class="form-control" id="ccourse_topic" value="${results.results[0].topic}">
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="Country" class="col-md-4 col-lg-3 col-form-label">Price</label>
              <div class="col-md-8 col-lg-9">
                <input name="country" type="text" class="form-control" id="ccourse_price" value="${results.results[0].price}">
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="Address" class="col-md-4 col-lg-3 col-form-label">Trainer Name</label>
              <div class="col-md-8 col-lg-9">
                <input name="address" type="text" class="form-control" id="ccourse_trainer_name" value="${results.results[0].trainer_name}">
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="Phone" class="col-md-4 col-lg-3 col-form-label">Available Seats</label>
              <div class="col-md-8 col-lg-9">
                <input name="phone" type="text" class="form-control" id="ccourse_AS" value="${results.results[0].available_seats}">
              </div>
            </div>
    
            <div class="row mb-3">
              <label for="Email" class="col-md-4 col-lg-3 col-form-label">Schedule</label>
              <div class="col-md-8 col-lg-9">
                <input name="email" type="text" class="form-control" id="ccourse_Schedule" value="${results.results[0].schedule}">
              </div>
            </div>
    
          `

          profile_overview.innerHTML = `
          
            <h5 class="card-title">About</h5>
            <p class="small fst-italic">${results.results[0].description}.</p>

            <h5 class="card-title">Profile Details</h5>

            <div class="row">
              <div class="col-lg-3 col-md-4 label ">course Name</div>
              <div class="col-lg-9 col-md-8">${results.results[0].course_name}</div>
            </div>

            <div class="row">
              <div class="col-lg-3 col-md-4 label">Topic</div>
              <div class="col-lg-9 col-md-8">${results.results[0].topic}</div>
            </div>

            <div class="row">
              <div class="col-lg-3 col-md-4 label">Price</div>
              <div class="col-lg-9 col-md-8">${results.results[0].price}</div>
            </div>

            <div class="row">
              <div class="col-lg-3 col-md-4 label">Trainer name</div>
              <div class="col-lg-9 col-md-8">${results.results[0].trainer_name}</div>
            </div>

            <div class="row">
              <div class="col-lg-3 col-md-4 label">Available Seats</div>
              <div class="col-lg-9 col-md-8">${results.results[0].available_seats}</div>
            </div>

            <div class="row">
              <div class="col-lg-3 col-md-4 label">Schedule</div>
              <div class="col-lg-9 col-md-8">${results.results[0].schedule}</div>
            </div>

          `

          course_card.innerHTML =
          `
          <img src="${results.results[0].schedule}" alt='Profile' class='rounded-circle'>
                    <h2>${results.results[0].course_name}</h2>
                    <h3>${results.results[0].topic}</h3>
                    <div class='social-links mt-2'>
          `
      })
}

  // function delete_course (z) {

  //   let deletDataFromDatabase = {'ID' : course_ID.value , 'image' : 'assets/img/Blank-Photo.jpg' , 'topic' : course_topic.value , 'price' : course_price.value , 'course_name' : course_name.value  , 'description' : about_course.value , 'price' : course_price.value , 'trainer_name' : course_trainer_name.value , 'available_seats' : course_AS.value , 'schedule' : course_Schedule.value }
  //   let deleteUrl = "http://localhost:2005/DELETEcourse?id="+z;
  //   fetch(deleteUrl,{
  //     method : 'DELETE',
  //     headers : {'content-Type':'application/json'},
  //     body : JSON.stringify(deletDataFromDatabase)
  //   })

  // }


