const mongoose = require("mongoose");
 const patientSchema = new mongoose.Schema(
    {
        name:{type:String,required:true,maxlength:50},
        dob:{type:Date,required:true},
        gender:{type:String,enum:['Male', 'Female', 'Other'],required:true},
        blood_group:{type:String,enum:['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],required:true},
        location:{type:String,required:true,maxlength:300},
        phone_number:{type:String,required:true,maxlength:10},
        email:{type:String,required:true,unique:true,maxlength:50},
        password:{type:String,required:true},
        account_status:{type:Boolean,enum:[true, false],default:true},
        otp:{type:String,required:true},



    }
);
    module.exports = mongoose.model("Patient",patientSchema);
 
     