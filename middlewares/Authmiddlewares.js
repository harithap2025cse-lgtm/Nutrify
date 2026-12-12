const jwt = require('jsonwebtoken')

const middleware = (req, res, next)=>{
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

const adminMiddleware = (req, res, next)=>{
    if (req.user.role != "admin") {
        res.status(401).send("Only Admins are Allowed")
    }
    else {
        next()
    }
}

module.exports = {middleware,adminMiddleware}