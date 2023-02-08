$(document).ready(function () { 
    $("#form").validate({
        rules:{
            name :{
                required : true,
                minlength : 5 
            },
            image:{
                required : true, 
            },
            specialize:{
                required : true,
            },
            details:{
                required : true, 
                minlength : 20
            }  
        },

        messages:{
            name:{
                required:"Please enter a valid name",
                minlength: "Name must be a least 5 character"
            },
            image:{
                required : "Please upload your image", 
            },
            specialize:{
                required : "Please enter a valid specialize",
            },
            details:{
                required :"Please enter a valid details",
                minlength: "Details must be a least 20 character"
            }  
        }

})

$("#update_form").validate({
    rules:{
        name :{
            required : true,
            minlength : 5 
        },
        image:{
            required : false, 
        },
        specialize:{
            required : true,
        },
        details:{
            required : true, 
            minlength : 20
        }
    },

    messages:{
        name:{
            required:"Please enter a valid name",
            minlength: "Name must be a least 5 character"
        },
        // image:{
        //     required : "Please upload your image", 
        // },
        specialize:{
            required : "Please enter a valid specialize",
        },
        details:{
            required :"Please enter a valid details",
            minlength: "Details must be a least 20 character"
        }
    }})
})