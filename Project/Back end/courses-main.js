// ========================== Initialization ===========================================================================================================================
let card_build_up_main = document.getElementById("card_build_up_main")                  // Get the ID of the courses section
let track_build_up_main = document.getElementById("track_build_up_main")                // Get the ID of the Tracks section

// ========================== Connect to local server and get data of the courses ======================================================================================
// 1. Preparing the Url
let geturl = 'http://localhost:2005/courses?'
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : results , Array name : results )
fetch(geturl).then((results)=>{return results.json();}).then((results)=>{

    // 3.looping on all array indexes
    for (var i=0; i<results.results.length ; i++)
    {
        // 4. printing every rray index
        card_build_up_main.innerHTML += 
        `
        <div class='col-lg-4 col-md-6 d-flex align-items-stretch mt-4' style='margin-top: 5em;'>
        <div class='course-item' style="border-radius: 10px;">
        <img src='assets/img/courses/${results.results[i].image} ' class='img-fluid' alt='...'>
        <div class='course-content'>
        <div class='d-flex justify-content-between align-items-center mb-3'>
        <h4> ${results.results[i].category_name} </h4>
        <p class='price'> ${results.results[i].price} EGP</p>
        </div>
    
        <h3><a href='#'> ${results.results[i].course_name} </a></h3>
        <p class="dis-Overflow"> ${results.results[i].description} </p>
        <div class="d-flex justify-content-between">
          <p class="fw-bold">Sessions: ${results.results[i].sessions}</p>
          <p class="fw-bold">Hours: ${results.results[i].hours}</p>
        </div>
        <div class='d-flex justify-content-between align-items-center trainer trainer2'>
        <div class='trainer-profile d-flex align-items-center'>
        <img src='  ' class='img-fluid' alt=''>
        <span>Instructor: ${results.results[i].name} </span>
        </div>
        <div class='trainer-rank d-flex align-items-center'>
        <i class='bx bx-user'></i>&nbsp; <!--${results.results[i].users}--> 
        &nbsp;&nbsp;
        <i class='bx bx-heart'></i>&nbsp; <!--${results.results[i].likes}--> 
        </div>
        </div>
        </div>
        </div>
        </div>
        `
    }

})


// ========================== Connect to local server and get data of the Tracks =======================================================================================
// 1.Preparing the Url
let getTracksUrl = 'http://localhost:2005/Tracks?';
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
                <div class='d-flex'>
                  <h4 class="trackTopic" style="display: flex; margin-left: 63%; margin-top: -51%; margin-bottom: 50%;"> ${tracks.results[tloop].topic} </h4>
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
    }
});
fetch(getTracksUrl).then((tracks)=>{return tracks.json();}).then((tracks)=>{
    // 3.looping on all array indexes
    
    for (var tloop=0; tloop<tracks.results.length ; tloop++)
    {
        let included_courses = document.getElementById("included-courses-"+tracks.results[tloop].ID);        // Get the ID of included courses section
        console.log(tracks.results[tloop].C_name)
        let narr = tracks.results[tloop].C_name.split(",");
        // console.log(narr.length);
        for(var icloop=0 ; icloop<narr.length ; icloop++)
        {
            // console.log(tracks.results[tloop].C_name.length)
            included_courses.innerHTML +=
            `
            <li><i class="bi bi-check-circle"></i>${narr[icloop]}</li>
            `
        }
    }
});

// 
// ALTER TABLE `ggg` CHANGE `email` `email` SET('1','2','3','4','5') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL;