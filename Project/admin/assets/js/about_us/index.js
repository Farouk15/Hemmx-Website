let textEditor = document.getElementById('mytextarea');


let geturl = 'http://localhost:2005/aboutus/show' 

fetch(geturl).then((results)=>{return results.json();}).then((results)=>{
    textEditor.innerHTML = results.results[0].description
})

