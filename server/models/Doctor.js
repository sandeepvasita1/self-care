const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
    {
        name:{type:String,require:true,maxlength:50},
        dob:{type:Date,require:true},
        gender:{type:String,enum:['Male','Female','Other'],require:true},
        phone_number:{type:Number,require:true,maxlength:10},
        location:{type:String,require:true,maxlength:300},
        email:{type:String,require:true,maxlength:30},
        password:{type:String,require:true,maxlength:15},
        specialization:{type:String,require:true},
        qualification:{type:String,require:true},
        experience:{type:Number,require:true},
        consultation_fees:{type:Number,require:true},
        profile_image:{type:String,require:true},
        about:{type:String,require:true},
        document:{type:String,require:true},
        photo:{type:String,require:true},
        verification_status:{type:String,enum:['Pending','Approver','Rejected'],require:true},

    }
);
module.exports=mongoose.model('Doctor','doctorSchema');