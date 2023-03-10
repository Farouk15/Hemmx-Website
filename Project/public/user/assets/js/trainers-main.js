let trainer_build_up_main = document.getElementById("trainer_build_up_main")

let geturl = 'http://localhost:2005/dashboard/GETtrainer?'
fetch(geturl).then((results)=>{return results.json();}).then((results)=>{

    for(var i=0 ; i<results.results.length ; i++ )
    {
        trainer_build_up_main.innerHTML +=
        `
    <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
    <div class='member'>
    <img src='${results.results[i].image}' class='img-fluid' alt=''>
    <div class='member-content'>
      <h4>${results.results[i].name}</h4>
      <span>${results.results[i].specialize}</span>
      <p>${results.results[i].details}</p>
    <h6>${results.results[i].experience} years of experience</h6>
    </div>
    </div>
    </div>
        `
    }

})
let newinstractorsection = document.getElementById('new-instractor-section');
fetch('http://localhost:2005/dashboard/instructor').then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {  
        newinstractorsection.innerHTML += 
        `
          
        <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
        <div class='member'>
          <img style="width:100%; height:400px" src='assets/img/instructors/${results.results[i].image}' class='img-fluid' alt=''>
          <div class='container py-3 member-content'>
            <h4 style="text-align: center"><strong>${results.results[i].name}</strong></h4>
            <p class="text-center">${results.results[i].specialize}</p>
            <span>${results.results[i].details}</span>
          </div>
        </div>
      </div>


      
        
        `
    }})

