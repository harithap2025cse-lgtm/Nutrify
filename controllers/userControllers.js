const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require('../models/userSchema')

const Register = (req, res) => {
    let userData = req.body
    try {
        bcrypt.hash(userData.password, 10, async (err, hashp) => {
            if (hashp) {
                userData.password = hashp
                let data = await userModel.create(userData)
                res.status(201).send({ "message": "User registered successfully" })
            }
        })
    }
    catch (err) {
        console.log(err)
    }

}

const Login = async (req, res) => {
    let userData = req.body;
    try {
        let user = await userModel.findOne({ email: userData.email })
        if (user) {
            bcrypt.compare(userData.password, user.password, (err, success) => {
                if (success) {
                    jwt.sign({ id: user._id, name: user.name, age: user.age, email: user.email, height: user.height, weight: user.weight, role: user.role }, process.env.secret_Key, (err, token) => {
                        if (token) {
                            res.send({
                                "message": "Login successful",
                                "token": token
                            })
                        }
                    })
                }
                else {
                    res.send({ "message": "Incorrect password" })
                }
            })
        }
        else {
            res.send({ "message": "User not found" })
        }
    }
    catch (err) {
        console.log(err)
    }
}

const Me = async (req, res) => {
    try {
        const id = req.user?.id || req.user?._id
        const user = await userModel.findById(id).select('-password')
        if (!user) return res.status(404).send({ message: "User not found" })
        res.status(200).send(user)
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server failed to load" })
    }
}


// const Users = async (req, res) => {
//     try {
//         let data = await userModel.find()
//         res.status(200).send(data)
//     }
//     catch (err) {
//         res.status(500).send({ "message": "Server Failed to Load" })
//         console.log(err)
//     }
// }

module.exports = { Login, Register, Me }