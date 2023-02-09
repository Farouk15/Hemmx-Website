// ========================== Initialization ===========================================================================================================================
let tbody = document.getElementById('tbody');                                           // Get the ID of the table section
let trackName = document.getElementById('track_name');                                  // Get the ID of track name text box in modal
let price = document.getElementById('price');                                           // Get the ID of price text box in modal
let description = document.getElementById('description');                               // Get the ID of description text box in modal
let duration = document.getElementById('duration');                                     // Get the ID of duration text box in modal
let topic = document.getElementById('topic');                                           // Get the ID of topic text box in modal
let Available_seats = document.getElementById('Available-seats');                       // Get the ID of Available seats text box in modal
let schedule = document.getElementById('schedule');                                     // Get the ID of schedule text box in modal
let image = document.getElementById('image');                                           // Get the ID of image text box in modal
let track_id = document.getElementById('track_id');                                     // Get the ID of track id text box in modal
let instructor_names = document.getElementById('instructor_names');                     // Get the ID of topic text box in modal
let courses_checkbox = document.getElementById('courses_checkbox');                     // Get the ID of courses checkbox section in modal
let included_courses = document.getElementById('included_courses');                     // Get the ID of included courses section in modal
// let category_names = document.getElementById('category_names');                         // Get the ID of topic text box in modal


// ========================== Connect to local server and get data of the courses ======================================================================================
// 1. Preparing the Url
let geturl = 'http://localhost:2005/tracks'
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : tracks , Array name : results )
fetch(geturl).then((tracks)=>{return tracks.json();}).then((tracks)=>{
    var namesString
    // 3.looping on all array indexes
    for (var i=0; i<tracks.results.length ; i++)
    {
        // 4. Inserting data into the table
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${tracks.results[i].name}</td>
        <td>${tracks.results[i].instructor}</td>
        <td>${tracks.results[i].price}</td>
        <td>${tracks.results[i].description}</td>
        <td id="C_name${tracks.results[i].ID}"></td>
        <td><img style="width:150px; height: 100px" src="../../../assets/img/${tracks.results[i].image}"/></td>
        <td>${tracks.results[i].schedule}</td>
        <td>${tracks.results[i].duration}</td>
        <td>${tracks.results[i].topic}</td>
        <td>
        <button type="button" onclick="getCourse(${tracks.results[i].ID})" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#exampleModal">
          Edit
        </button>

        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal${tracks.results[i].ID}">
          Delete
        </button>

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
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <a type="submit" class="btn btn-danger" href="http://localhost:2005/Tracks/destroy?id=${tracks.results[i].ID}">Delete</a>
                </div>
                </div>
            </div>
            </div>

            
        </td>

    </tr>
    `
    callcourse(tracks.results[i].C_ID , tracks.results[i].ID);
    
    // 1.Preparing the Url
    let getSelectedTrackCoursesUrl = 'http://localhost:2005/Tracks/courses/show?ID='+tracks.results[i].C_ID;
    // 2.Doing the fetch the takes the Url and return the data from Database ( object name : Track_courses , Array name : results , tab selector loop variable : tsloop , tabs body variable : tbloop )
    fetch(getSelectedTrackCoursesUrl).then((Track_courses)=>{return Track_courses.json();}).then((Track_courses)=>{
        console.log(Track_courses);
        namesString = "";
        let C_name = document.getElementById(`C_name${tracks.results[i].ID}`);
        console.log(C_name)
        for(var h = 0 ; h<Track_courses.results.length ; h++)
        {
           if(h==0)
           {
                namesString = namesString.concat(Track_courses.results[h].course_name);
           }else
           {
                namesString = namesString.concat(" , "+Track_courses.results[h].course_name);
           } 
        }
        console.log(namesString)
        C_name.innerHTML = namesString
    });
    

    }
    $(document).ready(function() {
        var table = $('#example2').DataTable( {
            lengthChange: false,
            buttons: [ 'copy', 'excel', 'pdf', 'print']
        } );
        
        table.buttons().container()
            .appendTo( '#example2_wrapper .col-md-6:eq(0)' );
    } );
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
            <input class="form-check-input" name="C_ID" type="checkbox" id="${courses.results[i].id}" value="${courses.results[i].id}">
            <label class="form-check-label" name"C_name" for="${courses.results[i].id}">${courses.results[i].course_name}</label>
        </div>
        `
    }
});


function getCourse(id){
    fetch("http://localhost:2005/Tracks/show?ID="+id).then((selectedTrack)=>{return selectedTrack.json()}).then((selectedTrack)=>{
        // included courses list and whats messing
        track_id.value = selectedTrack.results[0].ID;
        trackName.value = selectedTrack.results[0].name;
        price.value = selectedTrack.results[0].price;
        Available_seats.value = selectedTrack.results[0].available_seats;
        schedule.value = selectedTrack.results[0].schedule;
        description.value = selectedTrack.results[0].description;
        duration.value = selectedTrack.results[0].duration;
        image.src = "../../../assets/img/"+selectedTrack.results[0].image;
        topic.innerHTML = '';
        fetch("http://localhost:2005/category").then((data)=>{return data.json();}).then((data)=>{
            for(var i=0; i<data.results.length; i++) {
                let selected = "";
                if(selectedTrack.results[0].topic_ID == data.results[i].id) {
                    selected = "selected";
                }
                topic.innerHTML += `
                    <option ${selected} id="ins${data.results[i].id}" value=${data.results[i].id}>${data.results[i].name}</option>
                `
            }
        })
        instructor_names.innerHTML = '';
        fetch("http://localhost:2005/instructor").then((data)=>{return data.json();}).then((data)=>{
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
        var includedCoursesArr = selectedTrack.results[0].C_ID.split(",");
        var checkboxItem = document.querySelectorAll('.courses_checkbox > div > input');
        var charr = Array.from(checkboxItem)
        for(var i=0 ; i<charr.length ; i++ )
        {
            for(var ii=0 ; ii<includedCoursesArr.length ; ii++)
            {
                if (includedCoursesArr[ii] == charr[i].id)
                {
                    charr[i].checked = 'true'
                }
            }
        } 
  })
} 

function updateTrack()
{
    let saveDataToDatabase = { 'ID' : track_id.value , 'name' : trackName.value}
    let saveUrl = 'http://localhost:2005/Tracks/update?ID='+f; // address = API = URL = Hotline

    fetch(saveUrl,{
        method : 'PUT',
        headers : {'content-Type':'application/json'},
        body : JSON.stringify(saveDataToDatabase)
      })

}

function callcourse(C_ID,T_ID)
{
    let getSelectedTrackCoursesUrl = 'http://localhost:2005/Tracks/courses/show?ID='+C_ID;
    // 2.Doing the fetch the takes the Url and return the data from Database ( object name : Track_courses , Array name : results , tab selector loop variable : tsloop , tabs body variable : tbloop )
    fetch(getSelectedTrackCoursesUrl).then((Track_courses)=>{return Track_courses.json();}).then((Track_courses)=>{
        namesString = "";
        let C_name = document.getElementById(`C_name${T_ID}`);
        for(var h = 0 ; h<Track_courses.results.length ; h++)
        {
           if(h==0)
           {
                namesString = namesString.concat(Track_courses.results[h].course_name);
           }else
           {
                namesString = namesString.concat(" , "+Track_courses.results[h].course_name);
           } 
        }
        C_name.innerHTML = namesString
    });
}//tracks.results[i].C_name