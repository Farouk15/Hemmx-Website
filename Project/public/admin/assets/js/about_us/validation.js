$(document).ready(function () {
    $("#form").validate({
        rules:{
            description:{
                required : true, 
                minlength : 50
            },
            image:{
                required : false, 
            }
        },
        messages:{
            description:{
                required :"Please enter a valid description",
                minlength: "Description must be a least 30 character"
            }
            // ,
            // image:{
            //     required : "Please upload your image", 
            // }
        }

    })
})