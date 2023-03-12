let tbody = document.getElementById('tbody');
let id1 = document.getElementById('achievements_id');
let title = document.getElementById('achievements_title');
let description = document.getElementById('description');
let type = document.getElementById('type');
let image = document.getElementById('imagePreview');

function getAchievements(id){
    fetch("http://localhost:2005/dashboard/achievements/show?id="+id).then((results)=>{return results.json()}).then((results)=>{
        id1.value = id;
        title.value = results.results[0].title;
        description.innerHTML = results.results[0].description;
        type.value = results.results[0].type;
        image.innerHTML = '';
        results.results[0].img.data.forEach(elem => {
            image.innerHTML +=`
                <div id="${elem}" class="a-images-div col-md-3 col-6 p-2"><img class="a-images" src="/public/uploads/achievements/${elem}" >
                    <a href="javascript:deleteImg(${id},'${elem}')" class="del-btn"><i class='bx bx-x-circle'></i></a>
                </div>`
        });
  })
}

function deleteImg(id,name){
    let imgDiv = document.getElementById(name);
    let deleteAPI = `http://localhost:2005/dashboard/achievements/destroyImg?id=${id}&img=${name}`
    fetch(deleteAPI).then((results)=>{return results.json()}).then((results)=>{
        if(results.results=='done'){
            imgDiv.parentNode.removeChild(imgDiv);
        }
    })
}