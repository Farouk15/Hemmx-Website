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
            message:{
                required : "Please enter a valid message",
                minlength: "Message must be a least 30 character"
            }
        }

    })
})