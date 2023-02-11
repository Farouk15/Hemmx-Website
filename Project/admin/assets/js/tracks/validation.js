$(document).ready(function () {
    $('#form').validate({
        rules:{
            name:{
                required: true
            },
            price:{
                required: true
            },
            C_ID: {
                require_from_group: [2, '.require-two']
            },
            description:{
                required: true,
                minlength: 30
            },
            available_seats:{
                required: true
            },
            schedule:{
                required: true,
            },
            duration:{
                required: true,
            },
            image:{
                required : true, 
            }
        },

        messages:{
            track_name:{
                required: "Please enter a valid name"
            },
            price:{
                required: "Please enter a valid price"
            },
            C_ID:{
                require_from_group: "please select at least 2 courses"
            },
            description:{
                required: "Please enter a valid description",
                minlength: "Description must be at least 30 character"
            },
            available_seats:{
                required: "Please enter a valid availble seats number"
            },
            schedule:{
                required: "Please enter a valid schedule",
            },
            duration:{
                required: "Please enter a valid duration",
            },
            image:{
                required : "Please upload your image", 
            }
        }
    })
    
    $('#update_form').validate({
        rules:{
            name:{
                required: true
            },
            price:{
                required: true
            },
            C_ID: {
                require_from_group: [2, '.require-two']
            },
            description:{
                required: true,
                minlength: 30
            },
            available_seats:{
                required: true
            },
            schedule:{
                required: true
            },
            duration:{
                required: true
            }
        },

        messages:{
            name:{
                required: "Please enter a valid name"
            },
            price:{
                required: "Please enter a valid price"
            },
            C_ID:{
                require_from_group: "please select at least 2 courses"
            },
            description:{
                required: "Please enter a valid description",
                minlength: "Description must be at least 30 character"
            },
            available_seats:{
                required: "Please enter a valid availble seats number"
            },
            schedule:{
                required: "Please enter a valid schedule",
            },
            duration:{
                required: "Please enter a valid duration",
            }
        }
    })
})