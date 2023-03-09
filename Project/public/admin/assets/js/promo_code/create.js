let markterId = document.getElementById('markter_id');

fetch("http://localhost:2005/dashboard/markters").then((results)=>{return results.json();}).then((results)=>{
    for(var i=0; i<results.results.length; i++) {
        markterId.innerHTML += `
            <option value=${results.results[i].id}>${results.results[i].name}</option>
        `
    }
}) 