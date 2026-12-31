const express = require("express");
const {connection} = require("./db");
const {todoRouter} = require("./routes/todo.routes");
const {authRouter} = require("./routes/auth.routes");
const {verifyToken} = require("./middlewares/verifyToken.middleware")
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
app.use("/todo", verifyToken, todoRouter);
app.use("/auth", authRouter);

app.listen(8080, async()=>{
    try{
        await connection;
        console.log("db connected");
        console.log("server is running at port 8080");
    }
    catch(err){
        console.log(err)
    }
});