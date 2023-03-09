// ========================== Initialization ===========================================================================================================================
let track_ID = window.location.search.replace("?","");                          // Get the ID of the track
let track_name = document.getElementById('track-name');                         // Get the ID of the name section
let track_image = document.getElementById('track-image');                       // Get the ID of the image section
let track_description = document.getElementById('track-description');           // Get the ID of the description section
let track_Trainer = document.getElementById('track-Trainer');                   // Get the ID of the trainer section
let track_price = document.getElementById('track-price');                       // Get the ID of the price section
let track_Available_Seats = document.getElementById('track-Available-Seats');   // Get the ID of the Available Seats section
let track_Schedule = document.getElementById('track-Schedule');                 // Get the ID of the Schedule section
let track_Duration = document.getElementById('track-Duration');                 // Get the ID of the Duration section
let tab_selector_section = document.getElementById('tab-selector-section');     // Get the ID of the tab selector section
let tab_content = document.getElementById('tab-content');                       // Get the ID of the tabs body section


// ========================== Get selected track from data base and inserted into page  ================================================================================
// 1.Preparing the Url
let getSelectedTrackUrl = 'http://localhost:2005/dashboard/tracks/show?ID='+track_ID;
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : selectedTrack , Array name : results )
fetch(getSelectedTrackUrl).then((selectedTrack)=>{return selectedTrack.json();}).then((selectedTrack)=>{
    // insert the name of the track
    track_name.innerHTML = selectedTrack.results[0].name + ` Track`;

    // insert the description of the track
    track_description.innerHTML = selectedTrack.results[0].description ; 

    // insert the price of the track
    track_price.innerHTML = selectedTrack.results[0].price +` EGP`; 

    // insert the Schedule of the track
    track_Schedule.innerHTML = selectedTrack.results[0].schedule ; 

    // insert the description of the track
    track_Duration.innerHTML = selectedTrack.results[0].duration ; 

    // insert the Available Seats of the track
    track_Available_Seats.innerHTML = selectedTrack.results[0].available_seats ; 

    // insert the image of the track
    track_image.src = 'assets/img/'+selectedTrack.results[0].image ; 

    // insert the trainer name of the track
    // track_Trainer.innerHTML = selectedTrack.results[0].instructor ; 

    // prepare tabs
    prepareTabs(track_ID);
});

// ========================== function responsible for building tabs ===================================================================================================
function prepareTabs (C_ID)
{
    // 1.Preparing the Url
    let getSelectedTrackCoursesUrl = 'http://localhost:2005/dashboard/tracks/courses/show?ID='+C_ID;
    // 2.Doing the fetch the takes the Url and return the data from Database ( object name : Track_courses , Array name : results , tab selector loop variable : tsloop , tabs body variable : tbloop )
    fetch(getSelectedTrackCoursesUrl).then((Track_courses)=>{return Track_courses.json();}).then((Track_courses)=>{
        console.log(Track_courses)
        // ===== prepare tab selector ====================================
        for(var tsloop = 0 ; tsloop<Track_courses.results.length ; tsloop++ )
        {
            if( tsloop == 0 )
            {
                tab_selector_section.innerHTML += 
                `
                <li class="nav-item">
                    <a class="nav-link active show" data-toggle="tab" data-tab="${Track_courses.results[tsloop].course_name}" id="${Track_courses.results[tsloop].course_name}-tab">${Track_courses.results[tsloop].course_name}</a>
                </li>
                `
            }else
            {
                tab_selector_section.innerHTML += 
                `
                <li class="nav-item">
                    <a class="nav-link" data-toggle="tab" data-tab="${Track_courses.results[tsloop].course_name}" id="${Track_courses.results[tsloop].course_name}-tab">${Track_courses.results[tsloop].course_name}</a>
                </li>
                `
            }
        }
        
        // ===== prepare tabs ============================================
        for(var tbloop = 0 ; tbloop<Track_courses.results.length ; tbloop++)
        {
            if( tbloop == 0 )
            {
                tab_content.innerHTML += 
                `
                <div class="tab-pane active show" id="${Track_courses.results[tbloop].course_name}">
                    <div class="row">
                     <div class="col-lg-8 details order-2 order-lg-1">
                       <h3>${Track_courses.results[tbloop].course_name}</h3>
                       <p>${Track_courses.results[tbloop].description}</p>
                     </div>
                     <div class="col-lg-4 text-center order-1 order-lg-2">
                       <img src="assets/img/courses/${Track_courses.results[tbloop].image}" alt="" class="img-fluid">
                     </div>
                    </div>
                </div>
                `
            }
            else
            {
                tab_content.innerHTML +=
                `
                <div class="tab-pane" id="${Track_courses.results[tbloop].course_name}">
                    <div class="row">
                      <div class="col-lg-8 details order-2 order-lg-1">
                        <h3>${Track_courses.results[tbloop].course_name}</h3>
                        <p>${Track_courses.results[tbloop].description}</p>
                      </div>
                      <div class="col-lg-4 text-center order-1 order-lg-2">
                        <img src="assets/img/courses/${Track_courses.results[tbloop].image}" alt="" class="img-fluid">
                      </div>
                    </div>
                </div>
                `
            }
        }

        changeTabs()
    });
}


// ========================== Transpot between tabs ====================================================================================================================
function changeTabs()
{ 
    let tabs = document.querySelectorAll('.tabs a');                                // Get all hyperlinks that belongs to the tab selector
    let tabsArray = Array.from(tabs);                                               // Build an array from the hyperlinks
    let divs = document.querySelectorAll('.tab-content > div');                     // Get all the divs that belong to the tabs
    let divsArray = Array.from(divs);                                               // Build an array from the tab's divs

    tabsArray.forEach((hl)=>{
        hl.addEventListener("click",function(shl){
            tabsArray.forEach((hl)=>{
                hl.classList.remove("active");
                hl.classList.remove("show");
            });
            shl.currentTarget.classList.add("active");
            shl.currentTarget.classList.add("show");
            divsArray.forEach((div)=>{
                div.style.display = 'none';
            });
            document.getElementById(shl.currentTarget.dataset.tab).style.display = 'block';  
        });
    });
};

