const mongoose = require("mongoose");

const todoSchema = mongoose.Schema({
    title:{type:String, required:true},
    description:{type:String, required:false},
    isComplete:{type:Boolean, required:true, default:false}
},{versionKey:false});

const TodoModel = mongoose.model("todo", todoSchema);

module.exports = {TodoModel};

