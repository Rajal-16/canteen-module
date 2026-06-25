const joi = require("joi");

const addUpdateFoodValidation = (req,rs,next)=>{

    const schema=joi.object({
        food_name:joi.string().min(3).max(25).required(),
        description:joi.string().min(5).max(50).required(),
        price:joi.number().required(),
        image_url:joi.required()
    })

    const result = schema.validate(req.body);

    if(result.error){

         let msg= result.error?.details[0].message;

        return res.status(400).json({
             status:false,
             message:msg
        }
        );
    }

    next();
}

module.exports={
    addUpdateFoodValidation
}