const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')
const { validatePasswordMiddleware } = require('./middleware')

async function encryptPassword(password){
    const saltRounds = 10
    return await bcrypt.hash(password, saltRounds)
}

usersRouter.post('/', validatePasswordMiddleware,async (request, response) => {
    const { username, name, password } = request.body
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
