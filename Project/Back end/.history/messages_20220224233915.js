let message_space = document.getElementById('messsage-space')


// view te messages
let getUrl = 'http://localhost:2005/GETmessages'
fetch(getUrl).then((results) => {return results.json();}).then((results) => {
    message_space.innerHTML +=
    `
        <a href="callup(${results.results[i].getElementById})" class="list-group-item list-group-item-action active py-3 lh-tight active-custom" aria-current="true">
        <div class="d-flex w-100 align-items-center justify-content-between">
            <strong class="mb-1">${results.results[i].subject}</strong>
            <small>${results.results[i].date}</small>
        </div>
        <div class="col-10 mb-1 small">${results.results[i].message}</div>
        </a>
    `
})