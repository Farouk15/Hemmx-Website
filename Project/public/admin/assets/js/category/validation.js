$(document).ready(function () {
    $("#form").validate({
        rules:{
            name :{
                required : true, 
            },
        },

        messages:{
            name:{
                required:"Please enter a valid name",
            },
        }
    })

    $("#update_form").validate({
        rules:{
            name :{
                required : true, 
            },
        },

        messages:{
            name:{
                required:"Please enter a valid name",
            },
        }
    })
})