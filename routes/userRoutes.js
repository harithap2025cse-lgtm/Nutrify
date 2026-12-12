const express = require('express')
const router = express.Router()

const { Login, Register, Me } = require('../controllers/userControllers')

const rateLimit = require('../middlewares/rateLimiter')
const {middleware,adminMiddleware} = require('../middlewares/Authmiddlewares')

router.post("/login",rateLimit,Login)
router.post("/register",rateLimit,Register)
router.get('/me', middleware, Me)
// router.get("/users",middleware,adminMiddleware,users)

module.exports = router