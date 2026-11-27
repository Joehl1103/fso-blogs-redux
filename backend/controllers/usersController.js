const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')
const { validatePasswordMiddleware } = require('../utils/middleware')

async function encryptPassword(password){
    return await bcrypt.hash(password, Number(process.env.SALT))
}

usersRouter.post('/', validatePasswordMiddleware,async (request, response) => {
    const { username, name, password } = request.body
    const user = new User({
        username,
        name,
        password: encryptPassword(password)
    })
    const savedUser = await user.save()
    return response.status(201).json(savedUser)
})

usersRouter.get('/', async (request, response) => {
    const blogs = await User.find({}).populate('blogs', { title: 1, author: 1 })
    response.status(200).json(blogs)
})

usersRouter.delete('/:id', async (request, response) => {
    const id = request.params.id
    await User.deleteOne({ _id: id })
    return response.status(204).send('user successfully deleted')
})

usersRouter.put('/:id',validatePasswordMiddleware, async (req,res) => {
    const id = req.params.id
    const userWithHashedPassword = {
        ...req.body,
        passwordHash: await encryptPassword(req.body.password)
    }
    const userWithUpdatedPassword = await User.findByIdAndUpdate(id, userWithHashedPassword, { returnDocument: 'after' })
    return res.status(200).json(userWithUpdatedPassword)
})


module.exports = usersRouter
