const mongoose = require('mongoose');

const newSchema = new mongoose.Schema(
   {
    name : {
     type:String,
     minlength:3,
     required :true,
     trim:true,
     
     
     
   },

   age : {
    type:Number,
    required:true,
    min:18,
    max:120

   },

   sex : {
    type:String,
     required:true,
     immutable:true,
     
   },

   email : {
    type:String,
      match:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      required : true,
      trim:true


   },

   password : {
    type:String,
    minlength:5,
    required:true
   }
}
)


const user =mongoose.model ('user' , newSchema);

module.exports = user