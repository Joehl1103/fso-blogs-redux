const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')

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

async function encryptPassword(password){
    const saltRounds = 10
    return await bcrypt.hash(password, saltRounds)
}

usersRouter.post('/', async (request, response) => {
    const { username, name, password } = request.body
    // password validation
    const passwordErrorArray = validatePassword(password)
    if(passwordErrorArray.length > 0){
        return response
            .status(400)
            .json({
                error: passwordErrorArray.join(' ')
            })
    }

    const passwordHash = await encryptPassword(password)

    const user = new User({
        username,
        name,
        passwordHash,
    })
    const savedUser = await user.save()
    return response.status(201).json(savedUser)
})

usersRouter.get('/', async (request, response) => {
    const blogs = await User.find({}).populate('blogs', { title: 1, author: 1 })
    response.status(200).json(blogs)
})

usersRouter.delete('/:id', async (request, response) => {
    console.log(request.params.id)
    const id = request.params.id
    await User.deleteOne({ _id: id })
    return response.status(204).send('user successfully deleted')
})

// usersRouter.put("/:id", (req,res) => {
//     const id = req.params.id
//     const { user,password } = req.body
//     // const user = User.findById(id)
// })


module.exports = usersRouter
