const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Name should be at least 3 characters long"]
    },
    age:{
        type:Number,
        required:[true,"Age is required"],
        min:[16,"Age should be at least 16"],
    },
    email:{
        type:String,
        required:[true,"Please enter your email"],
        unique:[true,"Email already registered"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Min 8 char are required"],
    },
    height:{
        type:Number,
        required:[true,"Height field is mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight field is mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role field is mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema)


module.exports = userModel