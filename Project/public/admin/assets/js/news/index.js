let tbody = document.getElementById('tbody');
let id1 = document.getElementById('id');
let title = document.getElementById('title');
let description = document.getElementById('description');
let date = document.getElementById('date');
let expiration_date = document.getElementById('expiration_date');
let image = document.getElementById('previewImage1');
let modals = document.getElementById('modals');

let geturl = 'http://localhost:2005/dashboard/latest_news';

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${results.results[i].title}</td>
        <td>${results.results[i].description}</td>
        <td><img style="width:150px; height: 100px" src="../../../assets/img/news/${results.results[i].image}"/></td>
        <td>${stringDate(results.results[i].date)}</td>
        <td>${stringDate(results.results[i].expiration_date)}</td>

        <td>
        <button type="button" onclick="getnews(${results.results[i].id})" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#exampleModal">
          Edit
        </button>

        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal${results.results[i].id}">
          Delete
        </button>    
        </td>

    </tr>
    `
    modals.innerHTML += `
    <div class="modal fade" id="deleteModal${results.results[i].id}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Delete News</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                Do You Want To Delete This New ?
            </div>
            <div class="modal-footer">
                <a type="submit" class="btn btn-danger" href="http://localhost:2005/dashboard/latest_news/destroy?id=${results.results[i].id}">Delete</a>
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

function getnews(id){
    fetch("http://localhost:2005/dashboard/latest_news/show?id="+id).then((results)=>{return results.json()}).then((results)=>{
      id1.value = id;
      title.value = results.results[0].title;
      description.value = results.results[0].description;
      image.src = "../../../assets/img/news/"+results.results[0].image;
      date.value = stringDate(results.results[0].date)
      expiration_date.value = stringDate(results.results[0].expiration_date) 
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