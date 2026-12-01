const jwt = require('jsonwebtoken')
const User = require('../models/user')

const tokenExtractor = (request, response, next) => {
    const authorization = request.get('authorization')

    if (authorization && authorization.startsWith('Bearer')) {
        let token = authorization.replace('Bearer ', '')
        request.token = token
    }
    next()
}

const userExtractor = async (request, response, next) => {
    if (!request.token) {
        return response.status(401).json({ error: 'no token' })
    }
    const decodedToken = jwt.verify(request.token, process.env.SECRET)
    const user = await User.findById(decodedToken.id)
    request.user = user
    next()
}

const errorHandler = (error, request, response, next) => {
    if (!error) {
        return next()
    }
    if (error.name === 'ValidationError') {
        return response.status(400).json({ error: error.message })
    } else if (
        error.name === 'MongoServerError' &&
            error.message.includes('E11000 duplicate key erro')
    ) {
        return response
            .status(400)
            .json({ error: 'expected `username` to be unique' })
    } else if (error.name === 'JsonWebTokenError') {
        return response.status(401).json({ error: 'token invalid' })
    } else if (error.name === 'TokenExpiredError') {
        return response.status(401).json({ error: 'token expired' })
    } else if (error.name === 'TypeError') {
        return response.status(401).json({ error: 'type error' })
    } else if (error.name === 'MongoPoolClosedError') {
        return response.status(401).json({ error: `${error.messsage}` })
    }

    return response.status(401).json({ error: `${error.message}` })
}

function validatePassword(password) {
    let errors = []
    if(password.length < 3){
        errors.push('Password must be at least 3 characters long.')
    }
    const hasValidChars = /^(?=.*[A-Z])(?=.*[\d])(?=.*[!*@#$%&]).*$/.test(password)
    if(!hasValidChars){
        errors.push('Password must contain at least 1 upper case letter, 1 lower case, and 1 symbol: !@#$%&*.')
    }
    return errors
}

function validatePasswordMiddleware(req,res,next){
    const password = req.body.password
    const passwordErrorArray = validatePassword(password)
    if(passwordErrorArray.length > 0){
        return res
            .status(400)
            .json({
                error: passwordErrorArray.join(' ')
            })
    }
    next()
}

module.exports = { errorHandler, tokenExtractor, userExtractor, validatePasswordMiddleware }
