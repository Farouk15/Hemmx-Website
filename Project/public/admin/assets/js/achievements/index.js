let tbody = document.getElementById('tbody');
let id1 = document.getElementById('achievements_id');
let title = document.getElementById('achievements_title');
let description = document.getElementById('description');
let type = document.getElementById('type');
let image = document.getElementById('previewImage1');
let modals = document.getElementById('modals');

let geturl = 'http://localhost:2005/dashboard/achievements' 

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${results.results[i].title}</td>
        <td>${results.results[i].description}</td>
        <td id="td_${results.results[i].id}">
        
        <td>${results.results[i].type}</td>
        <td>
        <button type="button" onclick="getAchievements(${results.results[i].id})" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#exampleModal">
          Edit
        </button>

        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal${results.results[i].id}">
          Delete
        </button>
        </td>

    </tr>
    `
    let td = document.getElementById(`td_${results.results[i].id}`)
    for(var x=0; x<results.results[i].img.data.length; x++) {
        td.innerHTML += `
        <img style="width:50px; height: 50px" src="../../../assets/img/achievements/${results.results[i].img.data[x]}"/>
        `
    }

    modals.innerHTML += `
    <div class="modal fade" id="deleteModal${results.results[i].id}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Delete Achievement</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                Do You Want To Delete This Achievement ?
            </div>
            <div class="modal-footer">
                <a type="submit" class="btn btn-danger" href="http://localhost:2005/dashboard/achievements/destroy?id=${results.results[i].id}">Delete</a>
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
            </div>
        </div>
    </div>
    `
        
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

function getAchievements(id){
    fetch("http://localhost:2005/dashboard/achievements/show?id="+id).then((results)=>{return results.json()}).then((results)=>{
        id1.value = id;
        title.value = results.results[0].title;
        description.value = results.results[0].description;
        type.value = results.results[0].type;
        image.innerHTML = '';
        results.results[0].img.data.forEach(elem => {
            image.innerHTML +=`
                <div id="${elem}" class="a-images-div col-md-3 col-6 p-2"><img class="a-images" src="../../../assets/img/achievements/${elem}" >
                    <a href="javascript:deleteImg(${id},'${elem}')" class="del-btn"><i class='bx bx-x-circle'></i></a>
                </div>`
        });
  })
}


function deleteImg(id,name){
    let imgDiv = document.getElementById(name);
    let deleteAPI = `http://localhost:2005/dashboard/achievements/destroyImg?id=${id}&img=${name}`
    fetch(deleteAPI).then((results)=>{return results.json()}).then((results)=>{
        if(results.results=='done'){
            imgDiv.parentNode.removeChild(imgDiv);
        }
    })
}