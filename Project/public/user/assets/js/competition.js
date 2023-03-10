let compDiv = document.getElementById('comp');

fetch('http://localhost:2005/dashboard/achievements/comp').then((results)=>{return results.json();}).then((results)=>{
    for (var i=0; i<results.results.length ; i++)
    { 
        compDiv.innerHTML += 
        `
        <h1 class="competition-header" style="text-align: center;">${results.results[i].title}</h1>
        <h4 style="text-align: center;">${results.results[i].description}</h4>
        <div id="myCarousel${results.results[i].id}" style="margin-bottom: 5rem" class="carousel slide" data-ride="carousel">
          <!-- Indicators -->
          <ol class="carousel-indicators" id="ind_${results.results[i].id}">

          </ol>

          <div class="carousel-inner" id="tab_${results.results[i].id}">

          </div>

          <a class="left carousel-control" href="#myCarousel${results.results[i].id}" data-slide="prev">
            <span class="glyphicon glyphicon-chevron-left"></span>
            <span class="sr-only">Previous</span>
          </a>
          <a class="right carousel-control" href="#myCarousel${results.results[i].id}" data-slide="next">
            <span class="glyphicon glyphicon-chevron-right"></span>
            <span class="sr-only">Next</span>
          </a>
        </div> 
        <div style="margin-bottom: 20px;">
        </div>
        `
        let tab = document.getElementById(`tab_${results.results[i].id}`)
        let ind = document.getElementById(`ind_${results.results[i].id}`)
        for (var j=0; j<results.results[i].img.data.length ; j++)
        {
            let active = '';
            if (j==0) {
                active = ' active';
            } 

            tab.innerHTML +=
            `
            <div class="item${active}">
              <img class="w-100" src="assets/img/achievements/${results.results[i].img.data[j]}">
            </div>
            `
            ind.innerHTML +=
            `
            <li data-target="#myCarousel${results.results[i].id}" data-slide-to="${j}" class="${active}"></li>

            `
        }
    }
})

