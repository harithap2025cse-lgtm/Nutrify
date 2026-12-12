const express = require('express')//setting up the express server
const mongoose = require('mongoose')//to connect the api and DB
const bcrypt = require('bcrypt')//to hash the password
const jwt = require('jsonwebtoken')//to generate the token and restrict the access to the api
const helmet = require('helmet')
const limiter = require('express-rate-limit')
const cors = require('cors')
const userModel = require('./Schema/userSchema')
const foodModel = require('./Schema/foodSchema')
const trackModel = require('./Schema/trackSchema')

require('dotenv').config()

//Creating a server
const app = express()

app.use(express.json())//to get the json data from the request body
app.use(helmet())
app.use(cors())

const rateLimit = limiter.rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 5,
    message: "Please Try After 5 min"
})

//// Middleware
function middleware(req, res, next) {
    let auth = req.headers.authorization
    let token = auth.split(" ")[1]
    if (!token) {
        res.status(401).send({ "message": "Unauthorize user" })
    }
    else {
        jwt.verify(token, process.env.secret_Key, (err, success) => {
            if (success) {
                req.user = success
                next()
            }
            else {
                res.status(401).send({ "message": "Invalid token" })
            }
        })
    }
}

// Auth Maiddleware
function AuthMiddleware(req, res, next) {
    if (req.user.role != "admin") {
        res.status(401).send("Only Admins are Allowed")
    }
    else {
        next()
    }
}

app.get("/users", middleware,AuthMiddleware, async (req, res) => {
    try {
        let data = await userModel.find()
        res.status(200).send(data)
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
})

//Register endpoint

app.post('/register', (req, res) => {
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

})

// app.post('/register', async (req, res) => {
//     let userData = req.body
//     try{
//         let user = await userModel.create(userData)
//         res.status(201).send({"message":"User registered successfully"})   
//     }
//     catch(err){
//         console.log(err)
//     }
// })

app.post('/login', async (req, res) => {
    let userData = req.body;
    try {
        let user = await userModel.findOne({ email: userData.email })
        if (user) {
            bcrypt.compare(userData.password, user.password, (err, success) => {
                if (success) {
                    jwt.sign({ id: user._id, role: user.role, email: user.email }, process.env.secret_Key, (err, token) => {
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
})

app.get('/foods', middleware, async (req, res) => {
    try {
        let data = await foodModel.find()
        res.send(data)
    }
    catch (err) {
        console.log(err)
    }
})

app.get('/foods/:name', middleware, async (req, res) => {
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
})

app.post('/addfoodtrack', middleware, async (req, res) => {
    let userData = req.body
    try {
        let data = await trackModel.create(userData)
        res.status(201).send({ "message": "Food Item Added to your Track" })
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
})

//Tracking all my food i have Eaten
app.get('/mytrack/:id', middleware, async (req, res) => {
    let id = req.params.id
    try {
        let data = await trackModel.find({ userId: id})
        res.status(200).send(data)
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
})

app.get('/mytrack/:id/:date', middleware, async (req, res) => {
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
})

app.post('/addnewfood',middleware,AuthMiddleware,async (req,res)=>{
    let userData=req.body
    try{
        let data = await foodModel.create(userData)
        res.status(201).send({"message":"new food is added successfully"})
    }
    catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" })
        console.log(err)
    }
})



//Assigning the port number to the server
app.listen(process.env.port, () => {    /// 3000 is the common professional way to assign a port number
    console.log('Server is running on port 3000');
})