const {AuthModel} = require("../model/auth.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class AuthController {
    async getUser(req, res){
        try{
            const users = await AuthModel.find(req.query);
            res.status(200).send({message:"success", data:users});
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    };

    async signUp(req, res){
        try{
            const {email, password} = req.body;
            const hashed = await bcrypt.hash(password, 3);
            if(!hashed) throw new Error("something went wrong !");
            const data = new AuthModel({email, password:hashed});
            await data.save();
            res.status(201).send({message:"user regestered successfully !", data});
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    };

    async logIn(req, res){
        try{
            const {email, password} = req.body;
            const user = await AuthModel.findOne({email});

            if(!user) throw new Error("user not found !");

            const compare = await bcrypt.compare(password, user.password);
            if(!compare) throw new Error("wrong credentials !");

            const token = jwt.sign({name:"batman"}, "bruce");
            res.status(200).send({message:"login successfull", email, token, userId:user._id})
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    };
}

module.exports = new AuthController();