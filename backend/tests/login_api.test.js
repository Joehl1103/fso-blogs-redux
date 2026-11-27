const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')
const helper = require('./test_helper')
const api = supertest(app.app)

describe('testing login', () => {
    beforeEach(async () => {
        await User.deleteMany({})
        await helper.deleteAndCreateRootUser()
    })

    test('succeeds with status 200', async () => {
        const user = await User.findOne({ username: 'rootey' })
        const loginInfo = {
            username: user.username,
            password: process.env.TEST_USER_PASSWORD
        }

        const response = await api.post('/api/login').send(loginInfo).expect(200)

        assert.ok(response.body.token)
        assert.strictEqual(response.body.username, user.username)
        assert.strictEqual(response.body.name, user.name)
    })

    test('fails if password incorrect', async () => {
        const user = await User.findOne({ username: 'rootey' })
        const loginInfo = {
            username: user.username,
            password: 'bad password',
        }

        await api.post('/api/login').send(loginInfo).expect(401)
    })

    test.only('fails if no user', async () => {
        const loginInfo = {
            username: 'no user',
            password: process.env.TEST_USER_PASSWORD
        }

        await api.post('/api/login').send(loginInfo).expect(404)
    })
})

after(async () => {
    await mongoose.connection.close()
})
