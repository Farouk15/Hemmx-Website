let sender_name = document.getElementById('sender-name')
let sender_email = document.getElementById('sender-email')
let message_subject = document.getElementById('message-subject')
let message = document.getElementById('message')
let submit_message = document.getElementById('submit-message')

submit_message.onclick = () => {
    let saveDataToDatabase = { 'name' : sender_name.value , 'email' : sender_email.value , 'subject' : message_subject.value , 'message' : message.value}
    let saveUrl = 'http://localhost:2005/SENDmassage'
    fetch(saveUrl,() => {
        method : 'POST',
        headers : {'content-Type':'application/json'},
        body : JSON.stringify(saveDataToDatabase)
    })
}