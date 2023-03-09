$(document).ready(function () {
    $("#form").validate({
        rules:{
            promo_code :{
                required : true, 
            },
            discount:{
                required : true,
                number: true
            },
            // markter_id:{
            //     required : true,
            // },
            expiration_date:{
                required : true, 
            }
        },

        messages:{
            promo_code:{
                required:"Please enter a valid name for promo code",
            },
            discount:{
                required : "Please enter a valid discount",
                number: "Please enter a valid number"
            },
            // markter_id:{
            //     required :"Please enter a valid markter",
            // },
            expiration_date:{
                required : "Please enter a valid date",
            }
        }
    })

    $("#update_form").validate({
        rules:{
            promo_code :{
                required : true, 
            },
            discount:{
                required : true,
                number: true
            },
            // markter_id:{
            //     required : true,
            // },
            expiration_date:{
                required : true, 
            }
        },

        messages:{
            promo_code:{
                required:"Please enter a valid name for promo code",
            },
            discount:{
                required : "Please enter a valid discount",
                number: "Please enter a valid number"
            },
            // markter_id:{
            //     required :"Please enter a valid markter",
            // },
            expiration_date:{
                required : "Please enter a valid date",
            }
        }
    })
})