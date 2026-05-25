require('dotenv').config();
const users = require('../models/usermodel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


const createUser = async (req, res) => {
    const {name , email , password} = req.body
    try {
        const checkExistence = await users.findOne({email}) 

        if(checkExistence){
            return res.status(400).json({
                success:false,
                message:'user already exist'
            })
        }

        const hashedPassword = await bcrypt.hash(password , 10);

        const createNewUser = await users.create({
          name , email , password:hashedPassword  
        })

        res.status(201).json({
            mesage:"user created successfully"
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

const findallUser = async (req, res) => {
    try {
        const knowUser = await users.find();

        if(knowUser.length === 0) {
           return res.status(404).json({
            message:"user not found"
           })
        }

        res.status(200).json({
            message:"users found",
            data :knowUser
        })
    } catch (error) {
      res.status(500) .json({
        message:error.message
      })
    }
};



const loginUser = async (req , res) => {
      const {email , password} = req.body;
      try {
      const  checkex = await users.findOne({email});
        if(!checkex) {
            return res.status(404).json({
                message:"user not found"
            })
        }

        const finduser =  await bcrypt.compare(password , checkex.password);

      if  (!finduser) {
            return res.status(403).json({
                message:"forbidden"
            })
        }

        const token = jwt.sign(
            {id:checkex._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )

        res.status(200).json({
            message:"jwt created",
            token:token,
            user : {
                name:checkex.name,
                email:checkex.email
            }
        })
        
      } catch (error) {
        res.status(500).json({
            message:error.message
        })
      }

}


module.exports = {createUser , findallUser , loginUser}