const mongoose = require('mongoose')
const { describe, test, beforeEach, after } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
const User = require('../models/user')
const helper = require('./test_helper')
const app = require('../app')
const supertest = require('supertest')

const api = supertest(app.app)
const CORRECT_PASSWORD = process.env.TEST_USER_PASSWORD
const ANOTHER_PASSWORD = process.env.ANOTHER_PASSWORD

after(async () => {
    await mongoose.connection.close()
})

describe('when there is initially one user in the database', () => {
    beforeEach(async () => {
        await helper.deleteAndCreateRootUser()
    })

    test.only('creation succeeds with a fresh username and validation requirements', async () => {
        let usersAtStart = await helper.usersInDb()

        const newUser = {
            username: 'jaloomis',
            name: 'Joe Loomis',
            password: CORRECT_PASSWORD
        }

        console.log('newUser',newUser)

        await api
            .post('/api/users')
            .send(newUser)
            .expect(201)
            .expect('Content-Type', /application\/json/)

        const usersAtEnd = await helper.usersInDb()
        assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

        const usernames = usersAtEnd.map((u) => u.username)
        assert(usernames.includes(newUser.username))
    })

    test('creation fails with a fresh username and short username', async () => {
        const newUser = {
            username: 'ja',
            name: 'Joe Loomis',
            password: CORRECT_PASSWORD,
        }

        const response = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        assert.ok(
            response.error.text.includes(
                'Username must be at least 3 characters long',
            ),
        )
    })

    test('creation fails with a fresh username and username with space', async () => {
        const newUser = {
            username: 'joe loomis',
            name: 'Joe Loomis',
            password: CORRECT_PASSWORD,
        }

        const response = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        assert.ok(
            response.error.text.includes('username cannot contain whitespaces'),
        )
    })

    test('creation fails with a fresh username and incorrect password validation requirements', async () => {
        const newUser = {
            username: 'jaloomis',
            name: 'Joe Loomis',
            password: 'invalidpassword',
        }

        const response = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        assert.ok(
            response.error.text.includes(
                'Password must contain at least 1 upper case letter, 1 lower case, and 1 symbol: !@#$%&*',
            ),
        )
    })

    test('creation fails with proper statuscode and message if username already exists', async () => {
        const usersAtStart = await helper.usersInDb()

        const newUser = {
            username: 'rootey',
            name: 'superuser',
            password: CORRECT_PASSWORD,
        }

        const result = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        const usersAtEnd = await helper.usersInDb()
        assert(result.body.error.includes('expected `username` to be unique'))
        assert.strictEqual(usersAtEnd.length, usersAtStart.length)
    })
})

describe('PUT', () => {
    describe('updating password', () => {
        let token, user
        beforeEach(async () => {
            user = await helper.deleteAndCreateRootUser()
            token = helper.generateToken()

        })

        test('updating password succeeds with 200', async () => {
            const userWithUpdatedPassword = {
                username: user.username,
                password: ANOTHER_PASSWORD
            }

            const res = await api
                .put(`/api/users/${user._id}`)
                .send(userWithUpdatedPassword)
                .set('Authentication',`Bearer: ${token}`)

            assert.equal(res.status,200)
        })
    })
})


