let card_build_up_main = document.getElementById("card_build_up_main")

let geturl = 'http://localhost:2005/GETcourses?'

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{

    for (var i=0; i<results.results.length ; i++)
    {
        card_build_up_main.innerHTML += 
        `
        <div class='col-lg-4 col-md-6 d-flex align-items-stretch mt-4' style='margin-top: 5em;'>
        <div class='course-item'>
        <img src=' ${results.results[i].image} ' class='img-fluid' alt='...'>
        <div class='course-content'>
        <div class='d-flex justify-content-between align-items-center mb-3'>
        <h4> ${results.results[i].topic} </h4>
        <p class='price'> ${results.results[i].price} $</p>
        </div>
    
        <h3><a href='#'> ${results.results[i].course_name} </a></h3>  <!--../course-details/course-details.html-->
        <p> ${results.results[i].description} </p>
        <div class='d-flex justify-content-between align-items-center trainer trainer2'>
        <div class='trainer-profile d-flex align-items-center'>
        <img src=' ${results.results[i].trainer_image} ' class='img-fluid' alt=''>
        <span> ${results.results[i].trainer_name} </span>
        </div>
        <div class='trainer-rank d-flex align-items-center'>
        <i class='bx bx-user'></i>&nbsp; <!--${results.results[i].users}--> 
        &nbsp;&nbsp;
        <i class='bx bx-heart'></i>&nbsp; <!--${results.results[i].likes}--> 
        </div>
        </div>
        </div>
        </div>
        </div>
        `
    }

})
// d-flex justify-content-between align-items-center