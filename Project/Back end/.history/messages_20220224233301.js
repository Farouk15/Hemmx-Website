let message_space = document.getElementById('messsage-space')


// view te messages
let getUrl = 'http://localhost:2005/GETmessages'
fetch(getUrl).then((results) => {return results.json();}).then((results) => {
    message_space.innerHTML +=
    `
        
    `
})