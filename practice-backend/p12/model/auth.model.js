const mongoose = require("mongoose");

const authSchem = mongoose.Schema({
    email:{type:String, required:true},
    password:{type:String, required:true}
},{versionKey:false});

const AuthModel = mongoose.model("auth", authSchem);

module.exports = {AuthModel};