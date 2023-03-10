let tbody = document.getElementById('tbody');
let promoId = document.getElementById('promo_id');
let promoCode = document.getElementById('promo_code');
let discount = document.getElementById('discount');
let markterId = document.getElementById('markter_id');
let date = document.getElementById('expiration_date');
let modals = document.getElementById('modals');

let geturl = 'http://localhost:2005/dashboard/promo_code'

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {
        tbody.innerHTML += 
        `
        <tr>
        <td>${i+1}</td>
        <td>${results.results[i].promo_code}</td>
        <td>${results.results[i].discount}</td>
        <td>${results.results[i].markter_id}</td>
        <td>${stringDate(results.results[i].expiration_date)}</td>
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
                <h5 class="modal-title" id="exampleModalLabel">Delete Promo Code</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                Do You Want To Delete This Promo Code ?
            </div>
            <div class="modal-footer">
                <a type="submit" class="btn btn-danger" href="http://localhost:2005/dashboard/promo_code/destroy?id=${results.results[i].id}">Delete</a>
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
    fetch("http://localhost:2005/dashboard/promo_code/show?id="+id).then((results)=>{return results.json()}).then((results)=>{
        promoId.value = results.results[0].id;
        promoCode.value = results.results[0].promo_code;
        discount.value = results.results[0].discount;
        markterId.value = results.results[0].markter_id;
        date.value = stringDate(results.results[0].expiration_date);
        markterId.innerHTML = '';
        fetch("http://localhost:2005/dashboard/markters").then((data)=>{return data.json();}).then((data)=>{
            for(var i=0; i<data.results.length; i++) {
                let selected = "";
                if(results.results[0].markter_id == data.results[i].id) {
                    selected = "selected";
                }
                markterId.innerHTML += `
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