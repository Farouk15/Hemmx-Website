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
            type:{
                required : true
                
            },
            img:{
                required : true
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
            type:{
                required :"Please enter a valid type"
            },

            img:{
                required : "Please upload your image"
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
            description:{
                required : true, 
                minlength : 30
            },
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
            
            description:{
                required :"Please enter a valid description",
                minlength: "Description must be a least 30 character"
            },
            topic:{
                required : "Please enter a valid category",
            }
            ,
            img:{
                required : "Please upload your image", 
            }
        }})
})