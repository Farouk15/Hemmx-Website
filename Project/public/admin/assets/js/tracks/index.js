// ========================== Initialization ===========================================================================================================================
let tbody = document.getElementById('tbody');                                           // Get the ID of the table section
let trackName = document.getElementById('track_name');                                  // Get the ID of track name text box in modal
let price = document.getElementById('price');                                           // Get the ID of price text box in modal
let description = document.getElementById('description');                               // Get the ID of description text box in modal
let duration = document.getElementById('duration');                                     // Get the ID of duration text box in modal
let topic = document.getElementById('topic');                                           // Get the ID of topic text box in modal
let Available_seats = document.getElementById('Available-seats');                       // Get the ID of Available seats text box in modal
let schedule = document.getElementById('schedule');                                     // Get the ID of schedule text box in modal
let image = document.getElementById('previewImage1');                                           // Get the ID of image text box in modal
let track_id = document.getElementById('track_id');                                     // Get the ID of track id text box in modal
let instructor_names = document.getElementById('instructor_names');                     // Get the ID of topic text box in modal
let courses_checkbox = document.getElementById('courses_checkbox');                     // Get the ID of courses checkbox section in modal
let included_courses = document.getElementById('included_courses');                     // Get the ID of included courses section in modal
let modals = document.getElementById('modals');

// ========================== Connect to local server and get data of the courses ======================================================================================
// 1. Preparing the Url
let geturl = 'http://localhost:2005/dashboard/tracks'
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : tracks , Array name : results )
fetch(geturl).then((tracks)=>{return tracks.json();}).then((tracks)=>{
    // 3.looping on all array indexes
    for (var i=0; i<tracks.results.length ; i++)
    {   
        // 4. Inserting data into the table
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${tracks.results[i].name}</td>
        <td id="track_${tracks.results[i].ID}"></td>
        <td>${tracks.results[i].price}</td>
        <td>${tracks.results[i].instructor_name}</td>
        <td>${tracks.results[i].description}</td>
        <td><img style="width:150px; height: 100px" src="../../../assets/img/tracks/${tracks.results[i].image}"/></td>
        <td>${tracks.results[i].schedule}</td>
        <td>${tracks.results[i].duration}</td>
        <td>
        <button type="button" onclick="getCourse(${tracks.results[i].ID})" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#exampleModal">
          Edit
        </button>

        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal${tracks.results[i].ID}">
          Delete
        </button>
    
        </td>

    </tr>
    `
    modals.innerHTML += `
    <div class="modal fade" id="deleteModal${tracks.results[i].ID}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Delete Course</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Do You Want To Delete This Track ?
                </div>
                <div class="modal-footer">
                    <a type="submit" class="btn btn-danger" href="http://localhost:2005/dashboard/tracks/destroy?id=${tracks.results[i].ID}">Delete</a>
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
                </div>
            </div>
        </div>
    `
    callcourse(tracks.results[i].ID);
}

    $(document).ready(function() {
        var table = $('#example2').DataTable( {
            lengthChange: false,
            responsive: true,
            buttons: [ 'copy', 'excel', 'pdf', 'print']
        } );
        
        table.buttons().container()
            .appendTo( '#example2_wrapper .col-md-6:eq(0)' );
    } );
})

// ========================== Build courses checkbox section in modal ==================================================================================================
// 1. Preparing the Url
let getCoursesUrl = "http://localhost:2005/dashboard/courses";
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : courses , Array name : results )
fetch(getCoursesUrl).then((courses)=>{return courses.json();}).then((courses)=>{
    // 3.looping on all array indexes
    for (var i=0; i<courses.results.length ; i++)
    {
        courses_checkbox.innerHTML +=
        `
        <div class="form-check form-check-inline" style="padding-right: 1.5em;">
            <input class="form-check-input require-two" name="C_ID" type="checkbox" id="${courses.results[i].id}" value="${courses.results[i].id}">
            <label class="form-check-label" name"C_name" for="${courses.results[i].id}">${courses.results[i].course_name}</label>
        </div>
        `
    }
});


function getCourse(id){
    fetch("http://localhost:2005/dashboard/tracks/show?ID="+id).then((selectedTrack)=>{return selectedTrack.json()}).then((selectedTrack)=>{
        // included courses list and whats messing
        track_id.value = selectedTrack.results[0].ID;
        trackName.value = selectedTrack.results[0].name;
        price.value = selectedTrack.results[0].price;
        Available_seats.value = selectedTrack.results[0].available_seats;
        schedule.value = selectedTrack.results[0].schedule;
        description.value = selectedTrack.results[0].description;
        duration.value = selectedTrack.results[0].duration;
        image.src = "../../../assets/img/tracks/"+selectedTrack.results[0].image;
        instructor_names.innerHTML = '';
        fetch("http://localhost:2005/dashboard/instructor").then((data)=>{return data.json();}).then((data)=>{
            for(var i=0; i<data.results.length; i++) {
                let selected = "";
                if(selectedTrack.results[0].instructor_id == data.results[i].id) {
                    selected = "selected";
                }
                instructor_names.innerHTML += `
                    <option ${selected} value=${data.results[i].id}>${data.results[i].name}</option>
                `
            }
        })
        // ======== Make included courses checkbox checked =============================
        let includedCoursesArr = selectedTrack.results[0].courses.map(elem=>{return elem.id});
        let checkboxItem = document.querySelectorAll('.courses_checkbox > div > input');
        let charr = Array.from(checkboxItem)
        charr.forEach(elem=>{
            includedCoursesArr.forEach(elem2=>{
                if(elem2 == elem.value){
                    elem.checked = 'true'
                }
            })
        })
  })
} 

function callcourse(T_ID) {   
    let getSelectedTrackCoursesUrl = 'http://localhost:2005/dashboard/tracks/courses/show?ID='+T_ID;
    // 2.Doing the fetch the takes the Url and return the data from Database ( object name : Track_courses , Array name : results , tab selector loop variable : tsloop , tabs body variable : tbloop )
    fetch(getSelectedTrackCoursesUrl).then((Track_courses)=>{return Track_courses.json();}).then((Track_courses)=>{
        let namesString = "";
        let td = document.getElementById(`track_${T_ID}`)
        Track_courses.results.forEach((elem,i)=>{
            if(i) namesString += `, ${elem.course_name}`
            else namesString += elem.course_name
        });
        td.innerHTML = namesString
    });
}