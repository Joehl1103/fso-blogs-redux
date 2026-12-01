const { test, before, after } = require('node:test')
const assert = require('node:assert')
const supertest = require('supertest')
const app = require('../app')
const {
    genericUser,
    genericBlog,
    checkAndCreateUser,
    checkAndCreateBlog,
} = require('./testing_api.helper')
const mongoose = require('mongoose')

const api = supertest(app.app)

before(async () => {
    await app.dbConnect
})

after(async () => {
    await mongoose.connection.close()
})

test('that deleting all users and blogs yields 0 users and 0 blogs', async () => {
    await checkAndCreateBlog(genericBlog)
    await checkAndCreateUser(genericUser)

    await api.post('/api/testing/reset')

    const userResponse = await api.get('/api/users')

    assert.strictEqual(userResponse.body.length, 0)

    const blogResponse = await api.get('/api/blogs')
    console.log('here')
    assert.strictEqual(blogResponse.body.length, 0)
})
