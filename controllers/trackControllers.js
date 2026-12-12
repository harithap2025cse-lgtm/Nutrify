const { model } = require('mongoose')
const trackModel = require('../models/trackSchema')

const myTrack = async (req, res) => {
    let id = req.params.id
    try {
        let data = await trackModel.find({ userId: id })
        res.status(200).send(data)
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
}

const myTrackDate = async (req, res) => {
    let id = req.params.id
    let d = new Date(req.params.date).toLocaleDateString()
    try {
        let data = await trackModel.find({ userId: id, date: d }).populate('foodId')
        res.status(200).send(data)
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
}

const addFoodTrack = async (req, res) => {
    let userData = req.body
    try {
        let data = await trackModel.create(userData)
        res.status(201).send({ "message": "Food Item Added to your Track" })
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
}

module.exports = { addFoodTrack, myTrack, myTrackDate }