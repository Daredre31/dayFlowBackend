const user = require('../models/modeldb.js');

const alluser = async (req ,res) => {
     try {
        const users =await user.find();

        if(!users) {
         return   res.status(404).json({
                success:false,
                message:"no user found"
            })
        }

        res.status(200).json({
            success:true,
            message:"all user found successfully",
            data:users
        })
     } catch (error) {
         res.send(error) 
     }
}

const createNewUser = async(req ,res) => {
  try {
      const newUser =await user.create(req.body);

      if(!newUser) {
        return res.status(400).json({
            success:true,
            message:"user not created successfullly",
            
        })
        res.status(201).json({
            success:true,
            message:"user created successfully",
            data:newUser
        })
      }
  } catch (error) {
    res.send(error)
  }
}

const patchUpdate = async ( req , res) => {
    const {name} = req.params;

    try {
        const updateuser = await user.updateOne(
            {name},
        req.body
    );

    console.log(updateuser)

        if(updateuser.matchedCount === 0) {
            return res.status(404).json({
                message:"user doesnt exist"
            })
        }

        res.status(201).json({
            message:"updated successfully"
        })
    } catch (error) {
        res.status(403).json({
            message : error.message
        })
    }
}

const deleterUser = async (req , res) => {
    const {id} = req.params

    try {
        const deleteUser = await user.findByIdAndDelete({id});
        console.log(deleteUser)
           if(deleteUser.deletedCount === 0){

            return res.status(404).json({
                success:false,
                message:"user not found"
            });

        }

        res.status(200).json({
            success:true,
            message:"user deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message:error.message,
      
        })
    }
}

module.exports = {alluser ,createNewUser , patchUpdate , deleterUser}