const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app =express();
app.use(cors);
app.use(express.json());

const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");
const startServer = async ()=>{
    await connectDB()
    app.listen(PORT,() => {
        console.log(`Server is running on port ${PORT}`);
    })

}
startServer();