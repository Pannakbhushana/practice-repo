const { AuthModel } = require("../model/auth.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class AuthController {
    async getUser(req, res) {
        try {
            const users = await AuthModel.find(req.query);
            res.status(200).send({ status: 200, message: "success", data: users });
        }
        catch (err) {
            res.status(500).send({ status: 500, message: err.message });
        }
    };

    async signUp(req, res) {
        try {
            const { email, password } = req.body;

            const hashed = await bcrypt.hash(password, 3);
            const result = new AuthModel({ email, password: hashed });
            await result.save();

            res.status(200).send({ status: 200, message: "user added successfully !" })

        }
        catch (err) {
            res.status(500).send({ status: 500, message: err.message });
        }
    };

    async logIn(req, res) {
        try {
            const { email, password } = req.body;
            const user = await AuthModel.findOne({ email });
            if (!user) throw new Error("user not found ! sign up first");

            const result = await bcrypt.compare(password, user.password);
            if (!result) throw new Error("password doesn't match")

            const token = jwt.sign({ name: "batman" }, "bruce");
            res.status(201).send({ status: 200, message: "success", data: { userId:user._id, email, token } });

        }
        catch (err) {
            res.status(500).send({ status: 500, message: err.message });
        }
    };

}

module.exports = new AuthController()