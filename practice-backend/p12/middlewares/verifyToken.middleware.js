const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) =>{
    try{
        const authToken = req.headers.authorization;
        if(!authToken) throw new Error("Missing token !");

        const parts = authToken.split(" ");
        if(parts.length!==2 || parts[0]!== "Bearer") throw new Error("Invalid token formate !");

        const token = parts[1];
        const decode = jwt.verify(token, "bruce");
        if(!decode) throw new Error("Expired token !");
        
        next();
    }
    catch(err){
        res.status(500).send({message:err.message});
    }
};

module.exports = {verifyToken};