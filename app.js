const express = require('express')
const helmet = require('helmet')
const cors = require('cors')

const userRoute = require('./routes/userRoutes')
const foodRoutes = require('./routes/foodRoutes')
const trackRoutes= require('./routes/trackRoutes')

const app = express()

app.use(express.json())
app.use(helmet())
app.use(cors())

app.use("/api/users",userRoute)
app.use("/api/foods",foodRoutes)
app.use("/api",trackRoutes)

module.exports = app