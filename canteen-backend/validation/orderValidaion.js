const joi = require("joi");

const placeOrderValidaion=(req,res,next)=>{

    const Schema = joi.object({
      items: joi.array().items(
        joi.object({
          id: joi.number().integer().required(),
          food_name: joi.string().required(),
           description: joi.string().required(),
           is_available: joi.required(),
           created_at:joi.required(),
           updated_at:joi.required(),
           is_active:joi.required(),
           image_url:joi.required(),
          quantity: joi.number().integer().min(1).required(),
          price: joi.number().positive().required()
        })
      ).min(1).required() 
    });

  
    const result = Schema.validate(req.body);

    if (result.error) {

       let msg= result.error.details[0].message;

      return res.status(400).json({
        success: false,
        message: msg
      });
    }

    next();
}

const stateUpdateValidation = (req,res,next)=>{

    const schema=joi.object({
        status:joi.required()
    })

    const result = schema.validate(req.body);

    if(result.error){

       let msg= result.error.details[0].message;

        return res.status(400).json({
            success: false,
            message: msg
        })
    }

    next();
}

module.exports = {
    placeOrderValidaion,
    stateUpdateValidation
}