let card_build_up_main = document.getElementById("card_build_up_main")

let geturl = 'http://localhost:2005/GETcourses?'

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{

    for (var i=0; i<results.results.length ; i++)
    {
        card_build_up_main.innerHTML += 
        `
        <div class='col-lg-4 col-md-6 d-flex align-items-stretch mt-4' style='margin-top: 5em;'>
        <div class='course-item'>
        <img src=' ../assets/img/Blank-Photo.jpg ' class='img-fluid' alt='...'>
        <div class='course-content'>
        <div class='d-flex justify-content-between align-items-center mb-3'>
        <h4> ${results.results[i].topic} </h4>
        <p class='price'> ${results.results[i].price} $</p>../assets/img/Blank-Photo.jpg
        </div>
    
        <h3><a href='../course-details/course-details.html'> ${results.results[i].course_name} </a></h3>
        <p> ${results.results[i].description} </p>
        <div class='trainer d-flex justify-content-between align-items-center'>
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