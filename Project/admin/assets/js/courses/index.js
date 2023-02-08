let tbody = document.getElementById('tbody');
let courseName = document.getElementById('course_name');
let price = document.getElementById('price');
let description = document.getElementById('description');
let date = document.getElementById('date');
let topic = document.getElementById('topic');
let image = document.getElementById('image');
let course_id = document.getElementById('course_id');
let instructor_names = document.getElementById('instructor_names');
let category_names = document.getElementById('category_names');
let sessions = document.getElementById('sessions');
let hours = document.getElementById('hours');

let geturl = 'http://localhost:2005/courses'

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${results.results[i].course_name}</td>
        <td>${results.results[i].name}</td>
        <td>${results.results[i].price}</td>
        <td>${results.results[i].sessions}</td>
        <td>${results.results[i].hours}</td>

        <td>${results.results[i].description}</td>
        <td><img style="width:150px; object-fit:cover; height: 100px" src="../../../assets/img/courses/${results.results[i].image}"/></td>
        <td>${stringDate(results.results[i].date)}</td>
        <td>${results.results[i].category_name}</td>
        <td>
        <button type="button" onclick="getCourse(${results.results[i].id})" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#exampleModal">
          Edit
        </button>

        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal${results.results[i].id}">
          Delete
        </button>

        <div class="modal fade" id="deleteModal${results.results[i].id}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Delete Course</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Do You Want To Delete This Course ?
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <a type="submit" class="btn btn-danger" href="http://localhost:2005/courses/destroy?id=${results.results[i].id}">Delete</a>
                </div>
                </div>
            </div>
            </div>

            
        </td>

    </tr>
    `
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

function getCourse(id){
    fetch("http://localhost:2005/courses/show?id="+id).then((results)=>{return results.json()}).then((results)=>{
        course_id.value = results.results[0].id;
        courseName.value = results.results[0].course_name;
        price.value = results.results[0].price;
        description.value = results.results[0].description;
        date.value = stringDate(results.results[0].date);
        sessions.value = results.results[0].sessions;
        hours.value = results.results[0].hours;
        image.src = "../../../assets/img/courses/"+results.results[0].image;
        category_names.innerHTML = '';
        fetch("http://localhost:2005/category").then((data)=>{return data.json();}).then((data)=>{
            for(var i=0; i<data.results.length; i++) {
                let selected = "";
                if(results.results[0].category_id == data.results[i].id) {
                    selected = "selected";
                }
                category_names.innerHTML += `
                    <option ${selected} value=${data.results[i].id}>${data.results[i].name}</option>
                `
            }
        })
        instructor_names.innerHTML = '';
        fetch("http://localhost:2005/instructor").then((data)=>{return data.json();}).then((data)=>{
            for(var i=0; i<data.results.length; i++) {
                let selected = "";
                if(results.results[0].instructor_id == data.results[i].id) {
                    selected = "selected";
                }
                instructor_names.innerHTML += `
                    <option ${selected} value=${data.results[i].id}>${data.results[i].name}</option>
                `
            }
        })
  })
} 

function stringDate(date){
    let js_date = new Date(Date.parse(date.replace(/[-]/g,'/').replace("T"," ")))
    let str_date = js_date.toLocaleString().split(",")[0]
    let date_array = str_date.split("/")
    if(parseInt(date_array[0])<10){date_array[0]='0'+date_array[0]}
    if(parseInt(date_array[1])<10){date_array[1]='0'+date_array[1]}
    return date_array[2]+"-"+date_array[0]+"-"+date_array[1]
}