let sender_name = document.getElementById('sender-name')
let sender_email = document.getElementById('sender-email')
let massage_subject = document.getElementById('message-subject')
let massage = document.getElementById('message')
let submit_message = document.getElementById('submit-message')

submit_message.onclick = () => {
    let saveDataToDatabase = { 'name' : sender_name.value , 'email' : sender_email.value , 'subject' : ma}
}