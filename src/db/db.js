require("dotenv").config();
const mongoose = require("mongoose");

function connectDB(){
    mongoose.connect(process.env.MONGODB_KEY)
    .then(()=>{
        console.log("Connected to Data Base file upload");
    }).catch(err=>{
        console.log(err);
    })
};

module.exports = connectDB;