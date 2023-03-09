// ========================== Initialization ===========================================================================================================================

let new_course_section = document.getElementById('new-course-section');                     // Get the ID of the script part New-course Section
let best_students_section = document.getElementById('best-students-section');               // Get the ID of the Best-students Section 
let NCS_disable = document.getElementById('NCS-disable-div');                               // Get the ID of the New-course Section "div" 
let BSS_disable = document.getElementById('BSS-disable-div');                               // Get the ID of the Best-students Section "div"
let goToTop = document.getElementById('goToTop');                                           // Scroll to top button
let reviewDiv = document.getElementById('reviewDiv');
let newinstractorsection = document.getElementById('new-instractor-section');
let latest_news = document.getElementById('latest-news');               // Get the ID of the Best-students Section 


/////////////////////////////////////////////////////
let GETNewinstractorUrl = 'http://localhost:2005/dashboard/instructor';


fetch('http://localhost:2005/dashboard/instructor').then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {  
        newinstractorsection.innerHTML += 
        `
          
        <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
        <div class='member'>
          <img style="width:100%; height:400px" src='/public/uploads/instructors/${results.results[i].image}' class='img-fluid' alt=''>
          <div class='container py-3 member-content'>
            <h4 style="text-align: center"><strong>${results.results[i].name}</strong></h4>
            <p class="text-center">${results.results[i].specialize}</p>
            <span>${results.results[i].details}</span>
          </div>
        </div>
      </div>
        `
    }})

// ========================== Connect to local server and get data of New courses ======================================================================================
// 1. Preparing the Url
let GETNewCoursesUrl = 'http://localhost:2005/dashboard/courses';
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : courses , Array name : results )
fetch(GETNewCoursesUrl).then((courses)=>{return courses.json();}).then((courses)=>{
    
    // 3.1. if condition to check if there is new courses
    if (courses.results.length>2)
    {
        // // 4. algorithm that prerare an array with only 3 opptions 
        var array_permition = false
        while ( array_permition == false )
        {
            array_permition = false
            var card_array = []
            for(i=0;i<3;i++)
            {
                x = Math.floor(Math.random() * (courses.results.length - 1 + 1) )
                card_array.push(x)
            }
            console.log(card_array)

            if (card_array[0] != card_array[1])
            {
                if(card_array[0] != card_array[2])
                {
                    if(card_array[1] != card_array[2])
                    {
                        array_permition = true
                    }
                    else
                    {
                        card_array = []
                    }
                }
                else
                {
                    card_array = []
                }
            }
            else
            {
                card_array = []
            }
        // array_permition = true
        }

        // 5. for loop to apply the 3 options
        for( i=0 ; i<3 ; i++ )
        {
            new_course_section.innerHTML +=
            `
            <div class='col-lg-4 col-md-6 d-flex align-items-stretch mt-4 mt-md-0'>
            <div class='course-item'>
            <img style="width:100%; height:400px" src='/public/uploads/courses/${courses.results[card_array[i]].image}' alt='...'>
            <div class='course-content'>
            <div class='d-flex justify-content-between align-items-center mb-3'>
            <h4>${courses.results[card_array[i]].category_name}</h4>
            <p class='price'> ${courses.results[card_array[i]].price} EGP</p>
            </div>
        
            <h3><a href='course-details.html'>${courses.results[card_array[i]].course_name}</a></h3>
            <p>${courses.results[card_array[i]].description}</p>
            <div class="d-flex justify-content-between">
                <p class="fw-bold">Sessions: ${courses.results[i].sessions}</p>
                <p class="fw-bold">Hours: ${courses.results[i].hours}</p>
            </div>
            <div class='trainer d-flex justify-content-between align-items-center'>
            <div class='trainer-profile d-flex align-items-center'>
            <span>${courses.results[card_array[i]].name}</span>
            </div>
            <div class='trainer-rank d-flex align-items-center'>
            <i class='bx bx-user'></i>&nbsp;<!--${courses.results[card_array[i]].users}-->
            &nbsp;&nbsp;
            <i class='bx bx-heart'></i>&nbsp;<!--${courses.results[card_array[i]].likes}--> 
            </div>
            </div>
            </div>
            </div>
            </div>
            `
        }
    }

    // 3.2. to disable the section if there is no options
    else
    {
        NCS_disable.innerHTML = ``
    }
})

// ========================== Connect to local server and get data of Best students ====================================================================================
// 1. Preparing the Url
let GetBestStudentsUrl = "http://localhost:2005/dashboard/students/best"
// 2. Doing the fetch the takes the Url and return the data from Database ( object name : bsOb , Array name : results )
fetch(GetBestStudentsUrl).then((bsOb)=>{return bsOb.json();}).then((bsOb)=>{

    // 3.1. if condition to check if the object isn't empty
    if(bsOb.results.length>0)
    {
        // 4. algorithm that prerare an array with only 3 opptions 
        var array_permition = false
        while ( array_permition == false )
        {
            array_permition = false
            var card_array = []
            for(i=0;i<3;i++)
            {
                x = Math.floor(Math.random() * (bsOb.results.length - 1 + 1) )
                card_array.push(x)
            }

            if (card_array[0] != card_array[1])
            {
                if(card_array[0] != card_array[2])
                {
                    if(card_array[1] != card_array[2])
                    {
                        array_permition = true
                    }
                    else
                    {
                        card_array = []
                    }
                }
                else
                {
                    card_array = []
                }
            }
            else
            {
                card_array = []
            }
        }

        // 5. for loop to apply the 3 options
        for( i=0 ; i<3 ; i++ )
        {
            best_students_section.innerHTML +=
            `
            <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
            <div class='member'>
            <img src='${bsOb.results[card_array[i]].image}' class='img-fluid' alt=''>
            <div class='member-content'>
            <h4>${bsOb.results[card_array[i]].name}</h4>
            <span>${bsOb.results[card_array[i]].perfect_role}</span>
            </div>
            </div>
            </div>
            `
        }
    }

    // 3.2. to disable the section if there is no options
    else
    {
        BSS_disable.innerHTML = ``
    }
})

// Scroll to top function
goToTop.onclick = () => {
    
    window.scrollTo(0, 0);
    // put transition time and reset the id

};



fetch('http://localhost:2005/dashboard/message/show').then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {  
        reviewDiv.innerHTML += 
        `
          
        <div class="col-sm-12 col-md-4">     
            <div class="card">                   
              <div class="card-info">
                <div class="name">
                  <p>${results.results[i].name}</p> 
                </div>               
                <hr>
                <div class="content">
                  <p>
                    <b>Review:</b> 
                    ${results.results[i].message}
                  </p>
                </div>
              </div>
            </div>    
          </div>

        
        `
    }})

let GetalllatsetNews = "http://localhost:2005/dashboard/latest_news";

fetch(GetalllatsetNews).then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    {  
        var nowDate = new Date(results.results[i].date); 
        var date =  nowDate.getDate(results.results[i].date)+'/'+(nowDate.getMonth(results.results[i].date)+1)+'/'+nowDate.getFullYear(results.results[i].date); 
        latest_news.innerHTML += 
        `
        <div class='col-lg-4 col-md-6 d-flex align-items-stretch'>
        <div class='member'>
          <img src='/public/uploads/news/${results.results[i].image}' class='img-fluid' alt=''>
          <div class='member-content'>
            <div style="padding-bottom:20px;" class="container">
            <h4 class="news_style"><strong>${results.results[i].title}</strong></h4> 

            <p class="disc_style">${results.results[i].description}</p>
            <span class="date">${date}</span>

            </div>
          </div>
        </div>
      </div>

        
        `
    }})
