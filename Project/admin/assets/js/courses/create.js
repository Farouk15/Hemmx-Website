let instructor_names = document.getElementById('instructor_names');

fetch("http://localhost:2005/instructor").then((results)=>{return results.json();}).then((results)=>{
    for(var i=0; i<results.results.length; i++) {
        instructor_names.innerHTML += `
            <option value=${results.results[i].id}>${results.results[i].name}</option>
        `
    }
})