const user = require('../models/modeldb.js');

const checkExistence = async (req , res , next) => {
    const {email} = req.body

    try {
        const existBefore =await user.findOne({email});

        if(existBefore){
            return res.status(401).json({
                success:false,
                message:"user already exist"
            })
        }
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }

    next();
}

module.exports ={checkExistence}