$(document).ready(function () { 
    $("#form").validate({
        rules:{
            name :{
                required : true,
                minlength : 10 
            },
            image:{
                required : true, 
            },
            specialize:{
                required : true,
                minlength : 10
            },
            details:{
                required : true, 
                minlength : 20
            }  
        },

        messages:{
            name:{
                required:"Please enter a valid name",
                minlength: "Name must be a least 10 character"
            },
            image:{
                required : "Please upload your image", 
            },
            specialize:{
                required : "Please enter a valid specialize",
                minlength: "Specialize must be a least 10 character"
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
            minlength : 10 
        },
        image:{
            required : true, 
        },
        specialize:{
            required : true,
            minlength : 10
        },
        details:{
            required : true, 
            minlength : 20
        }
    },

    messages:{
        name:{
            required:"Please enter a valid name",
            minlength: "Name must be a least 10 character"
        },
        image:{
            required : "Please upload your image", 
        },
        specialize:{
            required : "Please enter a valid specialize",
            minlength: "Specialize must be a least 10 character"
        },
        details:{
            required :"Please enter a valid details",
            minlength: "Details must be a least 20 character"
        }
    }})
})