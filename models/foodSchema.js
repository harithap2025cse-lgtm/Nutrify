const mongoose = require('mongoose')

const foodSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Food name is required"],
        minlength:[3,"minimum 3 characters are needed in food name"]
    },
    category:{
        type:String,
        required:[true,"Category is required"],
        enum:["Fruit","Indian Dish","Grains"]
    },
    image:{
        type:String,
        required:[true,"Image is required"]
    },
    servingSize:{
        type:Number,
        required:[true,"Serving size is required"],
        default:"100"
    },
    servingUnit:{
        type:String,
        required:[true,"Serving unit is required"],
        default:"g"
    },
    calories:{
        type:String,
        required:[true,"Calories is required"]
    },
    protein:{
        type:String,
        required:[true,"Protein is required"]
    },
    carbs:{
        type:String,
        required:[true,"Carbs is required"] 
    },
    fat:{
        type:String,
        required:[true,"Fat is required"]
    },
    fiber:{
        type:String,
        required:[true,"Fiber is required"]
    },
    sugar:{
        type:String,
        required:[true,"Sugar is required"]
    },
    saturatedFat:{
        type:String,
        required:[true,"Saturated fat is required"]
    },
    cholesterol:{
        type:String,
        required:[true,"Cholesterol is required"]
    },
    sodium:{
        type:String,
        required:[true,"Sodium is required"]
    },
    potassium:{
        type:String,
        required:[true,"Potassium is required"]
    },
    vitaminC:{
        type:String,
        required:[true,"Vitamin C is required"]
    },
    calcium:{
        type:String,
        required:[true,"Calcium is required"]
    },
    iron:{
        type:String,
        required:[true,"Iron is required"]
    },
    foodType:{
        type:String,
        required:[true,"Food type is required"],
        enum:["Vegetarian","Non-Vegetarian"]
    }
},{timestamps:true})

let foodModel = mongoose.model("foods",foodSchema)

module.exports = foodModel