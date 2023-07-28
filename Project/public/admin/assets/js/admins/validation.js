$(document).ready(function () {
    $('#form').validate({
        rules:{
            name:{
                required: true
            },
            email:{
                required: true
            },
            password:{
                required: true
            }
        },

        messages:{
            name:{
                required: "Please enter a valid name"
            },
            email:{
                required: "Please enter a valid email"
            },
            password:{
                required: "Please enter a valid password"
            }
        }
    })
    
    $('#update_form').validate({
        rules:{
            name:{
                required: true
            },
            email:{
                required: true
            },
            password:{
                required: true
            }
        },

        messages:{
            name:{
                required: "Please enter a valid name"
            },
            email:{
                required: "Please enter a valid email"
            },
            password:{
                required: "Please enter a valid password"
            }
        }
    })
})