const express = require("express");
const app = express();
const { connectDB } = require("./db");
const cors = require("cors");
const { authRoute } = require("./routes/auth.routes");
const {todoRouter} = require("./routes/todo.routes");
const {verifyToken} = require("./middlewares/veifyToken.middleware");

app.use(express.json());
app.use(cors());
app.use("/auth", authRoute);
app.use("/todo", verifyToken, todoRouter);

app.listen(8080, async () => {
    try {
        await connectDB;
        console.log("connected to DB");
        console.log("server started at port 8080");
    }
    catch(error) {
        console.log(error);
    }
});