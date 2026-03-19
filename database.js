const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://ayon2026one:aaaa2026one@ayon2026one.aniobjw.mongodb.net/").then(()=>{
    console.log("connected");
}).catch(()=>{
    console.log("Failed");
});