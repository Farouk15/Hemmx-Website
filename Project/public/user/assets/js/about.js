let aboutus = document.getElementById('aboutus');
let image = document.getElementById('image');

let geturl = 'http://localhost:2005/dashboard/aboutus/show' 

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    aboutus.innerHTML = results.results[0].description
    image.src = "/public/uploads/aboutus/"+results.results[0].image;
})