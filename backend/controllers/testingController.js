const router = require('express').Router()
const User = require('../models/user')
const Blog = require('../models/blog')

router.get('/', (request, response) => {
    response.json({ message: 'Testing endpoint is working! Use POST /api/testing/reset to reset the database.' })
})

router.post('/reset', async (request, response) => {
    await User.deleteMany({})
    await Blog.deleteMany({})
    response.status(204).end()
})

module.exports = router
