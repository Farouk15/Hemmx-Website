$(document).ready(function () {
    $("#form").validate({
        rules:{
            title :{
                required : true, 
            },
            type:{
                required : true, 
            },
            // description:{
            //     required : true, 
            //     minlength : 30
            // },
            img:{
                required : true, 
            }
        },

        messages:{
            title:{
                required:"Please enter a valid title",
            },
            price:{
                required : "Please enter a valid price",
            },
            // description:{
            //     required :"Please enter a valid description",
            //     minlength: "Description must be a least 30 character"
            // },
            topic:{
                required : "Please enter a valid Category",
            },
            img:{
                required : "Please upload your image", 
            }
        }

    })
    $("#update_form").validate({
        rules:{
            title :{
                required : true, 
            },
            type:{
                required : true, 
            },
            // description:{
            //     required : true, 
            //     minlength : 30
            // },
            img:{
                required : false, 
            }
        },

        messages:{
            title:{
                required:"Please enter a valid title",
            },
            price:{
                required : "Please enter a valid price",
            },
            // description:{
            //     required :"Please enter a valid description",
            //     minlength: "Description must be a least 30 character"
            // },
            topic:{
                required : "Please enter a valid category",
            }
            // ,
            // img:{
            //     required : "Please upload your image", 
            // }
        }})
})