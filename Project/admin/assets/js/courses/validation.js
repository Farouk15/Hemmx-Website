$(document).ready(function () {
    $("#form").validate({
        rules:{
            course_name :{
                required : true, 
            },
            price:{
                required : true, 
            },
            description:{
                required : true, 
                minlength : 30
            },
            date:{
                required : true, 
            },
            topic:{
                required : true, 
            },
            image:{
                required : true, 
            }
        },

        messages:{
            course_name:{
                required:"Please enter a valid name",
            },
            price:{
                required : "Please enter a valid price",
            },
            description:{
                required :"Please enter a valid description",
                minlength: "Description must be a least 30 character"
            },
            date:{
                required : "Please enter a valid date",
            },
            topic:{
                required : "Please enter a valid category",
            },
            image:{
                required : "Please upload your image", 
            }
        }
    })

    $("#update_form").validate({
        rules:{
            course_name :{
                required : true, 
            },
            price:{
                required : true, 
            },
            description:{
                required : true, 
                minlength : 30
            },
            date:{
                required : true, 
            },
            topic:{
                required : true, 
            },
            image:{
                required : true, 
            }
        },

        messages:{
            course_name:{
                required:"Please enter a valid name",
            },
            price:{
                required : "Please enter a valid price",
            },
            description:{
                required :"Please enter a valid description",
                minlength: "Description must be a least 30 character"
            },
            date:{
                required : "Please enter a valid date",
            },
            topic:{
                required : "Please enter a valid category",
            },
            image:{
                required : "Please upload your image", 
            }
        }
    })
})