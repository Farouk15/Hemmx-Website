// ========================== Initialization ===========================================================================================================================

let ID = document.getElementById('ID')
let t_name = document.getElementById('fullName')
let about = document.getElementById('about')
let Job = document.getElementById('Job')
let branche = document.getElementById('branche')
let Country = document.getElementById('Country')
let Address = document.getElementById('Address')
let Phone = document.getElementById('Phone')
let experience = document.getElementById('experience')
let Email = document.getElementById('Email')
let Twitter = document.getElementById('Twitter')
let Facebook = document.getElementById('Facebook')
let Instagram = document.getElementById('Instagram')
let Linkedin = document.getElementById('Linkedin')
let add_trainer_button = document.getElementById('add_trainer_button')
let instructor_edit = document.getElementById('instructors-edit-section')
let profile_overview = document.getElementById('profile-overview')
let instructor_card = document.getElementById('instructor-card')
let save_button = document.getElementById('save-button')
let Add_alert_section = document.getElementById('add-alert-section')
let Edit_alert_section = document.getElementById('Edit-alert-section')

setup_trainers();

add_trainer_button.onclick = ()=>{

    // 1. create object
    let saveDataToDatabase = { 'name' : t_name.value , 'image' : '../assets/img/Blank-Photo.jpg' , 'specialize' : Job.value , 'details' : about.value , 'experience' : experience.value , 'branche' : branche.value , 'country' : Country.value  , 'address' : Address.value , 'phone_number' : Phone.value , 'email' : Email.value , 'twitter' : Twitter.value , 'facebook' : Facebook.value , 'instagram' : Instagram.value , 'linkedIn' : Linkedin.value}
    // 2. create url
    let saveTrainerUrl = 'http://localhost:2005/ADDtrainer'; // address = API = URL = Hotline

    fetch(saveTrainerUrl,{
        method : 'POST',
        headers : {'content-Type':'application/json'},
        body : JSON.stringify(saveDataToDatabase)
    })

    Add_alert_section.innerHTML =
    `
      <div class="alert alert-success alert-dismissible fade show" role="alert" style="margin-top: 1em;">
          Trainer Added !!
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;

    setup_trainers();
    setup_trainers();
}

save_button.onclick = () => {
  let TID = document.getElementById('ID_get')
  let tt_name = document.getElementById('fullName_get')
  let tabout = document.getElementById('about_get')
  let tJob = document.getElementById('Job_get')
  let tbranche = document.getElementById('branche_get')
  let tCountry = document.getElementById('Country_get')
  let tAddress = document.getElementById('Address_get')
  let tPhone = document.getElementById('Phone_get')
  let texperience = document.getElementById('experience_get')
  let tEmail = document.getElementById('Email_get')
  let tTwitter = document.getElementById('Twitter_get')
  let tFacebook = document.getElementById('Facebook_get')
  let tInstagram = document.getElementById('Instagram_get')
  let tLinkedin = document.getElementById('Linkedin_get')
  let saveDataToDatabase = { 'name' : tt_name.value , 'image' : '../assets/img/Blank-Photo.jpg' , 'specialize' : tJob.value , 'details' : tabout.value , 'experience' : texperience.value , 'branche' : tbranche.value , 'country' : tCountry.value  , 'address' : tAddress.value , 'phone_number' : tPhone.value , 'email' : tEmail.value , 'twitter' : tTwitter.value , 'facebook' : tFacebook.value , 'instagram' : tInstagram.value , 'linkedIn' : tLinkedin.value}

  let saveUrl = 'http://localhost:2005/Savetrainer?ID=' + TID.value;
  fetch(saveUrl,{
    method : 'PUT',
    headers : {'content-Type':'application/json'},
    body : JSON.stringify(saveDataToDatabase)
  })

  Edit_alert_section.innerHTML =
    `
      <div class="alert alert-success alert-dismissible fade show" role="alert" style="margin-top: 1em;">
          Trainer Saved !!
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;

  setup_trainers();
  setup_trainers();


}

function delete_course(DID) {
  console.log('start')
  // 1. the key ( ID ) that will be used to delete the data.
  let deletDataFromDatabase = {'ID' : DID }
  console.log(deletDataFromDatabase)
  // 2. Preparing the Url
  let deleteUrl = 'http://localhost:2005/DELETEinstructor';

  // 3. The fetch that will delete the data
  fetch(deleteUrl,{
   method:'DELETE',
   headers : {'content-Type':'application/json'},
   body:JSON.stringify(deletDataFromDatabase)
   })

   setup_trainers();
   setup_trainers();
}

function setup_trainers() 
{
  let geturl = 'http://localhost:2005/GETtrainer'
  let trainer_build_up = document.getElementById('trainer_build_up')
  console.log(geturl)
  trainer_build_up.innerHTML = ``
  fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    trainer_build_up.innerHTML = ``
  for( i=0 ; i<results.results.length ; i++ )
  {
      trainer_build_up.innerHTML +=
      `
      <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
      <div class='member'>
      <img src=' ${results.results[i].image} ' class='img-fluid' alt=''>
      <div class='member-content'>
      <h4> ${results.results[i].name} </h4>
      <button type='button' onclick='callup(${results.results[i].ID})' class='btn btn-primary btn-callup' style='margin-right:0.25em;'><i class='bi bi-box-arrow-up-right'></i></button>
      <button type='button' onclick='delete_course(${results.results[i].ID})' class='btn btn-primary btn-callup' style='margin-left:0.25em;'><i class='bi bi-person-dash-fill'></i></button>
      </div>
      </div>
      </div>
      `
  }

})
}

function callup (x) {
    let callupUrl = "http://localhost:2005/CALLUPinstructors?ID="+x;
    fetch(callupUrl).then((results) => {return results.json();}).then((results) => {
      console.log(results)
        instructor_edit.innerHTML = 
        `
        
                        <div class="row mb-3">
                          <label for="profileImage" class="col-md-4 col-lg-3 col-form-label">Profile Image</label>
                          <div class="col-md-8 col-lg-9">
                            <img src="${results.results[0].image}" alt="Profile">
                            <div class="pt-2">
                              <a href="#" class="btn btn-primary btn-sm" title="Upload new profile image"><i class="bi bi-upload"></i></a>
                              <a href="#" class="btn btn-danger btn-sm" title="Remove my profile image"><i class="bi bi-trash"></i></a>
                            </div>
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="fullName" class="col-md-4 col-lg-3 col-form-label">ID</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="fullName" type="text" class="form-control" id="ID_get" value="${results.results[0].ID}">
                          </div>
                        </div>
                        
                        <div class="row mb-3">
                          <label for="fullName" class="col-md-4 col-lg-3 col-form-label">Full Name</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="fullName" type="text" class="form-control" id="fullName_get" value="${results.results[0].name}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="about" class="col-md-4 col-lg-3 col-form-label">About</label>
                          <div class="col-md-8 col-lg-9">
                            <textarea name="about" class="form-control" id="about_get" style="height: 100px">${results.results[0].details}.</textarea>
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Job" class="col-md-4 col-lg-3 col-form-label">Job</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="job" type="text" class="form-control" id="Job_get" value="${results.results[0].specialize}">
                          </div>
                        </div>

                        <div class="row mb-3">
                          <label for="Address" class="col-md-4 col-lg-3 col-form-label">Branche</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="address" type="text" class="form-control" id="branche_get" value="${results.results[0].branche}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Country" class="col-md-4 col-lg-3 col-form-label">Country</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="country" type="text" class="form-control" id="Country_get" value="${results.results[0].country}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Address" class="col-md-4 col-lg-3 col-form-label">Address</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="address" type="text" class="form-control" id="Address_get" value="${results.results[0].address}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Phone" class="col-md-4 col-lg-3 col-form-label">Phone</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="phone" type="text" class="form-control" id="Phone_get" value="${results.results[0].phone_number}">
                          </div>
                        </div>

                        <div class="row mb-3">
                          <label for="Phone" class="col-md-4 col-lg-3 col-form-label">experience</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="phone" type="text" class="form-control" id="experience_get" value="${results.results[0].experience}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Email" class="col-md-4 col-lg-3 col-form-label">Email</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="email" type="email" class="form-control" id="Email_get" value="${results.results[0].email}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Twitter" class="col-md-4 col-lg-3 col-form-label">Twitter Profile</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="twitter" type="text" class="form-control" id="Twitter_get" value="${results.results[0].twitter}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Facebook" class="col-md-4 col-lg-3 col-form-label">Facebook Profile</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="facebook" type="text" class="form-control" id="Facebook_get" value="${results.results[0].facebook}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Instagram" class="col-md-4 col-lg-3 col-form-label">Instagram Profile</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="instagram" type="text" class="form-control" id="Instagram_get" value="${results.results[0].instagram}">
                          </div>
                        </div>
    
                        <div class="row mb-3">
                          <label for="Linkedin" class="col-md-4 col-lg-3 col-form-label">Linkedin Profile</label>
                          <div class="col-md-8 col-lg-9">
                            <input name="linkedin" type="text" class="form-control" id="Linkedin_get" value="${results.results[0].linkedIn}">
                          </div>
                        </div>
    
        `
        profile_overview.innerHTML =
    `
    <div class="tab-pane fade show active profile-overview">
                      <h5 class="card-title">About</h5>
                      <p class="small fst-italic">${results.results[0].details}.</p>
    
                      <h5 class="card-title">Profile Details</h5>
    
                      <div class="row">
                        <div class="col-lg-3 col-md-4 label ">Full Name</div>
                        <div class="col-lg-9 col-md-8">${results.results[0].name}</div>
                      </div>
    
                      <div class="row">
                        <div class="col-lg-3 col-md-4 label">Job</div>
                        <div class="col-lg-9 col-md-8">${results.results[0].specialize}</div>
                      </div>
    
                      <div class="row">
                        <div class="col-lg-3 col-md-4 label">Country</div>
                        <div class="col-lg-9 col-md-8">${results.results[0].country}</div>
                      </div>
    
                      <div class="row">
                        <div class="col-lg-3 col-md-4 label">Address</div>
                        <div class="col-lg-9 col-md-8">${results.results[0].address}</div>
                      </div>
    
                      <div class="row">
                        <div class="col-lg-3 col-md-4 label">Phone</div>
                        <div class="col-lg-9 col-md-8">${results.results[0].phone_number}</div>
                      </div>
    
                      <div class="row">
                        <div class="col-lg-3 col-md-4 label">Email</div>
                        <div class="col-lg-9 col-md-8">${results.results[0].email}</div>
                      </div>
    
                    </div>
    `
    instructor_card.innerHTML = 
    `
        <img src="${results.results[0].image}" alt='Profile' class='rounded-circle'>
            <h2>${results.results[0].name}</h2>
            <h3>${results.results[0].specialize}</h3>
            <div class='social-links mt-2'>
                <a href='${results.results[0].twitter}' class='twitter'><i class='bi bi-twitter'></i></a>
                <a href='${results.results[0].facebook}' class='facebook'><i class='bi bi-facebook'></i></a>
                <a href='${results.results[0].instagram}' class='instagram'><i class='bi bi-instagram'></i></a>
                <a href='${results.results[0].linkedIn}' class='linkedin'><i class='bi bi-linkedin'></i></a>
    `
    })
}