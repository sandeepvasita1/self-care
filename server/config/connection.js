const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/Self_care_db")
.then(()=>console.log("db connected"))
.catch((e)=>console.log("err",e))