const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) =>{
    try{
        const authToken = req.headers.authorization;
        if(!authToken) throw new Error("Missing token !");

        const parts = authToken.split(" ");
        if(parts.length!==2 || parts[0]!== "Bearer") throw new Error("Invalid token formate");

        const token = parts[1];

        const decode = jwt.verify(token, "bruce");

        if(decode) next();
    }
    catch(err){
        res.send(err.message)
    }
}

module.exports = { verifyToken }