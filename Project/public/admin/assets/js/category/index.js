let tbody = document.getElementById('tbody');
let category_id = document.getElementById('category_id');
let category_name = document.getElementById('category_name');
let modals = document.getElementById('modals');

let geturl = 'http://localhost:2005/dashboard/category'

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {
        console.log(results.results)
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${results.results[i].name}</td>
        <td>
        <button type="button" onclick="getCourse(${results.results[i].id})" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#exampleModal">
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
                <h5 class="modal-title" id="exampleModalLabel">Delete Category</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                Do You Want To Delete This Category ?
            </div>
            <div class="modal-footer">
                <a type="submit" class="btn btn-danger" href="http://localhost:2005/dashboard/category/destroy?id=${results.results[i].id}">Delete</a>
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

function getCourse(id){
    fetch("http://localhost:2005/dashboard/category/show?id="+id).then((results)=>{return results.json()}).then((results)=>{
        category_id.value = results.results[0].id;
        category_name.value = results.results[0].name;

  })
} 