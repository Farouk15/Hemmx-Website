let track_build_up_main = document.getElementById("track_build_up_main")                // Get the ID of the Tracks section

// ========================== Connect to local server and get data of the Tracks =======================================================================================
// 1.Preparing the Url
let getTracksUrl = 'http://localhost:2005/dashboard/tracks';
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : tracks , Array name : results , main loop variable : tloop , included courses loop variable : icloop)
fetch(getTracksUrl).then((tracks)=>{return tracks.json();}).then((tracks)=>{
    // 3.looping on all array indexes
    for (var tloop=0; tloop<tracks.results.length ; tloop++)
    {
        track_build_up_main.innerHTML += 
        `
        <div class='col-lg-6 col-md-12 col-sm-12 d-flex align-items-stretch mt-4 track-card' style='margin-top: 5em;'>
            <div class='course-item'>
              <img src='assets/img/${tracks.results[tloop].image}' class='img-fluid' style="display: block;" alt='Track photo'>
              <div class='course-content'>
                <div class='d-flex justify-content-end'>
                  <p class='price' style="display: flex; margin-left: 10%; margin-top: -51%; margin-bottom: 50%;">${tracks.results[tloop].price} EGP</p>
                </div>
                <div class="included-courses">
                  <ul>
                    <h4>Included courses :</h3>
                    <div id="included-courses-${tracks.results[tloop].ID}">

                    </div>
                  </ul>
                </div>
              </div>

              <div class="course-content" style="display: block;margin-top: -3%;">
                <h3 ><a href='Track details.html?${tracks.results[tloop].ID}'> ${tracks.results[tloop].name} </a></h3>
                <p class="dis-Overflow">${tracks.results[tloop].description}</p>
                <div class='d-flex justify-content-between align-items-center trainer trainer2 bottom-section'>
                  <div class='trainer-profile d-flex align-items-center'>
                    <img src='  ' class='img-fluid' alt=''>
                    <span> Brought by HEMMX </span>
                  </div>
                  <div class='trainer-rank d-flex align-items-center'>
                    <i class='bx bx-user'></i>&nbsp; 
                    &nbsp;&nbsp;
                    <i class='bx bx-heart'></i>&nbsp; 
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        `                        
        callcourse(tracks.results[tloop].ID)
    }
});
function callcourse(T_ID) {   
  let getSelectedTrackCoursesUrl = 'http://localhost:2005/dashboard/tracks/courses/show?ID='+T_ID;
  // 2.Doing the fetch the takes the Url and return the data from Database ( object name : Track_courses , Array name : results , tab selector loop variable : tsloop , tabs body variable : tbloop )
  fetch(getSelectedTrackCoursesUrl).then((Track_courses)=>{return Track_courses.json();}).then((Track_courses)=>{
      let namesString = "";
      let included_courses = document.getElementById("included-courses-"+T_ID);        // Get the ID of included courses section
      Track_courses.results.forEach((elem,i)=>{
          namesString += `<li><i class="bi bi-check-circle"></i>${elem.course_name}</li>`
      });
      included_courses.innerHTML = namesString
  });
}