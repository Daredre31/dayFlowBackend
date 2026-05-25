const mongoose = require('mongoose');


const taskSchema = new mongoose.Schema({
    title :{
        type:String,
        required:true,
        minlength :3
    },
    category: {
        type:String,
        required:true,

    },
    priority : {
        type:String,
        required:true
    },
    note:{
        type:String ,
    },
    dueDate : {
        type:String,
        required:true
    },
    dueTime:{
        type:String,
    },
    createAT: {
        type:String,
    },
    completedAt:{
        type:Date
    },
    completed:{
        type:Boolean,

    },
    userId : {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
});

const taskModel = mongoose.model('taskModel' , taskSchema);
module.exports = taskModel;