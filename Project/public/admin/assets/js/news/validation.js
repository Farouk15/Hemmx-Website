$(document).ready(function () {
    $("#form").validate({
        rules:{
            title :{
                required : true, 
            },
            description:{
                required : true, 
                minlength : 30
            },
            date:{
                required : true, 
            },
            expiration_date:{
                required : true, 
            },

            image:{
                required : true, 
            }
        },

        messages:{
            title:{
                required:"Please enter a valid title",
            },

            description:{
                required :"Please enter a valid description",
                minlength: "Description must be a least 30 character"
            },
            date:{
                required : "Please enter a valid date",
            },
            expiration_date:{
                required : "Please enter a valid expiration date",
            },
            image:{
                required : "Please upload your image", 
            }
        }
    })

    $("#update_form").validate({
        rules:{
            title :{
                required : true, 
            },

            description:{
                required : true, 
                minlength : 30
            },
            date:{
                required : true, 
            },
            expiration_date:{
                required : true, 
            },

            image:{
                required : false, 
            }
        },

        messages:{
            title:{
                required:"Please enter a valid title",
            },

            description:{
                required :"Please enter a valid description",
                minlength: "Description must be a least 30 character"
            },
            date:{
                required : "Please enter a valid date",
            },
            expiration_date:{
                required : "Please enter a valid expiration date",
            }
            // ,
            // image:{
            //     required : "Please upload your image", 
            // }
        }
    })
})