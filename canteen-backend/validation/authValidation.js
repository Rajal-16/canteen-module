const joi = require('joi');

const registerValidation=(req,res,next)=>{

    const schema=joi.object({
        full_name:joi.string().min(3).max(10).required(),
        email:joi.string().email().required(),
        password:joi.string().min(4).required(),
        role:joi.required()
    })

    const result = schema.validate(req.body);

    

    if(result.error){

        let msg= result.error.details[0].message;

        return res.status(400).json({
             status:false,
             message:msg
        }
        )
    }

    next();

}


const loginValidation = (req,res,next)=>{

     const schema=joi.object({
        email:joi.string().email().required(),
        password:joi.string().min(4).required(),
    })

    const result = schema.validate(req.body);


    if(result.error){

         let msg= result.error.details[0].message;
    
        return res.status(400).json({
             status:false,
             message:msg
        }
        )
    }

    next();

}

module.exports={
    registerValidation,
    loginValidation
}