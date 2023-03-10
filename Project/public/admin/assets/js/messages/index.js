let tbody = document.getElementById('tbody');
let modals = document.getElementById('modals');
let geturl = 'http://localhost:2005/dashboard/message' 

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {
        var checked = '';
        if (results.results[i].approved) {
            checked = 'checked';
        }
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${results.results[i].name}</td>
        <td>${results.results[i].email}</td>
        <td>${results.results[i].message}</td>
        <td>${results.results[i].date}</td>
        <td>

        <div class="form-check form-switch">
        <input ${checked} class="form-check-input" onchange="updateMessage(this)" type="checkbox" name="checkbox" id="${results.results[i].id}" value='${results.results[i].approved}'>
        </td>
        <td>
        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal${results.results[i].id}">
          Delete
        </button>
        </div>
        

            
        </td>

    </tr>
    `
    modals.innerHTML += `
    <div class="modal fade" id="deleteModal${results.results[i].id}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Delete Message</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                Do You Want To Delete This Message ?
            </div>
            <div class="modal-footer">
                <a type="submit" class="btn btn-danger" href="http://localhost:2005/dashboard/message/destroy?id=${results.results[i].id}">Delete</a>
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



function updateMessage(checkbox) {
    if (checkbox.checked==true) {
        Toastify({
            text: "Changes saved successfully",
            duration: 1000,
            newWindow: true,
            close: true,
            gravity: "top",
            position: "center",
            stopOnFocus: true,
            style: {
                background: "#008CFF",
            },
          }).showToast();
        fetch("http://localhost:2005/dashboard/message/update?id="+checkbox.id+"&checked=1").then((results)=>{return results.json()}).then((results)=>{
        })
    } else {
        Toastify({
            text: "Changes saved successfully",
            duration: 1000,
            newWindow: true,
            close: true,
            gravity: "top",
            position: "center",
            stopOnFocus: true,
            style: {
              background: "#008CFF",
            },
          }).showToast();
        fetch("http://localhost:2005/dashboard/message/update?id="+checkbox.id+"&checked=0").then((results)=>{return results.json()}).then((results)=>{
        })
    }
}