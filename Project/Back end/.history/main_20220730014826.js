let new_course_section = document.getElementById('new-course-section')
let best_students_section = document.getElementById('best-students-section')
let NCS_disable = document.getElementById('NCS-disable-div')
let BSS_disable = document.getElementById('BSS-disable-div')

let GETNewCoursesUrl = 'http://localhost:2005/GETNewCourses'
fetch(GETNewCoursesUrl).then((courses)=>{return courses.json();}).then((courses)=>{
    // for(best_check = 0 ; best_check<courses.results.length ; best_check++)
    // {
    //     var d = courses.results[best_check].date 
    //     console.log(d + '     tt')
    // }
    if (courses.results.length>0)
    {
        console.log("array preparation started")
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


        for( i=0 ; i<3 ; i++ )
        {
            new_course_section.innerHTML +=
            `
            <div class='col-lg-4 col-md-6 d-flex align-items-stretch mt-4 mt-md-0'>
            <div class='course-item'>
            <img src='${courses.results[card_array[i]].image}' class='img-fluid' alt='...'>
            <div class='course-content'>
            <div class='d-flex justify-content-between align-items-center mb-3'>
            <h4>${courses.results[card_array[i]].topic}</h4>
            <p class='price'> ${courses.results[card_array[i]].price}</p>
            </div>
        
            <h3><a href='course-details.html'>${courses.results[card_array[i]].course_name}</a></h3>
            <p>${courses.results[card_array[i]].description}</p>
            <div class='trainer d-flex justify-content-between align-items-center'>
            <div class='trainer-profile d-flex align-items-center'>
            <img src='${courses.results[card_array[i]].trainer_image}' class='img-fluid' alt=''>
            <span>${courses.results[card_array[i]].trainer_name}</span>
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
    else
    {
        NCS_disable.innerHTML = ``
    }
})

// SELECT * FROM `courses` WHERE MONTH(CURRENT_DATE) - MONTH(date) < 3 AND MONTH(CURRENT_DATE) - MONTH(date) > -1;
// SELECT * FROM `courses` WHERE IF( YEAR(CURRENT_DATE) - YEAR(date) = 0 ,    MONTH(CURRENT_DATE) - MONTH(date) < 3 AND MONTH(CURRENT_DATE) - MONTH(date) > -1 , "NO");
// SELECT * FROM `courses` WHERE IF( YEAR(CURRENT_DATE) - YEAR(date) = 0 ,    MONTH(CURRENT_DATE) - MONTH(date) < 3 AND MONTH(CURRENT_DATE) - MONTH(date) > -1 , IF(YEAR(CURRENT_DATE) - YEAR(date) = 1 , MONTH(CURRENT_DATE) - MONTH(date) < 12 AND MONTH(CURRENT_DATE) - MONTH(date) > 8,"NO"));
// query to get courses three months back

let GetBestStudentsUrl = "http://localhost:2005/GETBestStudents"
fetch(GetBestStudentsUrl).then((bsOb)=>{return bsOb.json();}).then((bsOb)=>{
    console.log("array preparation started")
    console.log(bsOb)
    if(bsOb.results.length>0)
    {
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
            console.log("Array prepared :")
            console.log(card_array)

            if (card_array[0] != card_array[1])
            {
                if(card_array[0] != card_array[2])
                {
                    if(card_array[1] != card_array[2])
                    {
                        array_permition = true
                        console.log("array accepted")
                        console.log(card_array)
                    }
                    else
                    {
                        card_array = []
                        console.log("Array Rejected !!")
                    }
                }
                else
                {
                    card_array = []
                    console.log("Array Rejected !!")
                }
            }
            else
            {
                card_array = []
                console.log("Array Rejected !!")
            }
        }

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
    else
    {
        BSS_disable.innerHTML = ``
    }
})