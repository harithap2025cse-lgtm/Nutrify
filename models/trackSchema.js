const mongoose = require('mongoose')

const trackSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:[true,'UserId is man']
    },
    foodId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'foods',
        required:[true,'FoodId is Man']
    },
    date:{
        type:String,
        default:new Date().toLocaleDateString()
    },
    quantity:{
        type:Number,
        required:[true,'Please enter Quantity']
    }
},{timestamps:true})

let trackModel = mongoose.model('tracks',trackSchema)

module.exports = trackModel