$(document).ready(function () {
    $("#form").validate({
        rules:{
            name :{
                required : true, 
                minlength : 10
            },
            email:{
                required : true,
                email: true,
            },
            subject:{
                required : true, 
                minlength : 5
            },
            message:{
                required : true, 
                minlength : 30
            }
        },
        messages:{
            name:{
                required:"Please enter a valid name",
                minlength: "Name must be a least 10 character"
            },
            email:{
                required : "Please enter a valid email",
                email: "Please enter a valid email"
            },
            subject:{
                required :"Please enter a valid message",
                minlength: "Subject must be a least 5 character"
            },
            message:{
                required : "Please enter a valid Category",
                minlength: "Message must be a least 30 character"
            }
        }

    })
})