const mongoose = require('mongoose');

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connected successfully");
    }
    catch(error){
        console.error("Connecting backend is failure due to : ",error.message);
        process.exit(1);
    }
}

module.exports = connectDB;