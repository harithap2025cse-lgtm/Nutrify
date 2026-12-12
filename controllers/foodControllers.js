const foodModel = require('../models/foodSchema')

const Foods = async (req, res) => {
    try {
        let data = await foodModel.find()
        res.send(data)
    }
    catch (err) {
        console.log(err)
    }
}

const Search = async (req, res) => {
    let userFood = req.params.name
    try {
        let data = await foodModel.find({ name: { $regex: userFood, $options: "i" } })//i stands for ignor case sensitive
        if (data) {
            res.status(200).send(data)
        }
        else {
            res.status(404).send({ "message": "Food Item not Found" })
        }
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
}

const AddNewFood = async (req, res) => {
    let userData = req.body
    try {
        let data = await foodModel.create(userData)
        res.status(201).send({ "message": "new food is added successfully" })
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
}

module.exports = { Foods, Search, AddNewFood }