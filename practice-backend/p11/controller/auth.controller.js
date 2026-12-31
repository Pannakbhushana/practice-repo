const { AuthModel } = require("../model/auth.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class AuthController {
    async getUser(req, res) {
        try {
            const data = await AuthModel.find(req.query);
            res.status(200).send({ data })
        }
        catch (err) {
            res.status(500).send(err);
        }
    };

    async signUp(req, res) {
        try {
            const {email, password} = req.body;
            const hashed = await bcrypt.hash(password, 3);
            
            const todo = new AuthModel({email, password:hashed});
            await todo.save();
            res.status(201).send({ msg: "new user added" })
        }
        catch (err) {
            res.status(500).send(err);
        }
    };

    async logIn(req, res) {
        try {
            const {email, password} = req.body;
            const user = await AuthModel.findOne({email});
            if(!user) throw new Error("user not found !");

            const compare = await bcrypt.compare(password, user.password);
            if(!compare) throw new Error("incorect password !");
            
            const token = jwt.sign({name:"batman"}, "bruce");

            res.status(200).send({email:user.email, token})
        }
        catch (err) {
            res.status(500).send(err);
        }
    }
};

module.exports = new AuthController();