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

module.exports = { validatePasswordMiddleware }
