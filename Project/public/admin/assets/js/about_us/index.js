let textEditor = document.getElementById('mytextarea'); 
let image = document.getElementById('previewImage1');

let geturl = 'http://localhost:2005/dashboard/aboutus/show' 

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    textEditor.innerHTML = results.results[0].description
    image.src = "../../../assets/img/"+results.results[0].image;
}) 

