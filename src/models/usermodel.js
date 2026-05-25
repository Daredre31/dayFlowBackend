const mongoose = require('mongoose');

const userSchema =  new mongoose.Schema({
    name : {
        type:String,
        required:true,
        trim:true,
        minlength:3,
        maxlength:20,
    },

    email : {
        type:String,
        match:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        unique:true,
        required:true,

    },

    password: {
        type:String,
        minlength:6,
        required:true,


    },

    UserId : {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
})

const guest = mongoose.model('guest' , userSchema);
module.exports = guest