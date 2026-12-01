const mongoose = require('mongoose')
const { describe, test, beforeEach, after } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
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

    test('creation succeeds with a fresh username and validation requirements', async () => {
        let usersAtStart = await helper.usersInDb()

        const newUser = {
            username: 'jaloomis',
            name: 'Joe Loomis',
            password: CORRECT_PASSWORD
        }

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
        async function updatePassword(user,id){
            return await api
                .put(`/api/users/${id}`)
                .send(user)
        }
        let user,userWithUpdatedPassword
        beforeEach(async () => {
            user = await helper.deleteAndCreateRootUser()
            userWithUpdatedPassword = {
                username: user.username,
                password: ANOTHER_PASSWORD
            }
        })

        test('updating password succeeds with 200 and returns new user', async () => {
            const res = await updatePassword(userWithUpdatedPassword,user._id)
            assert.equal(res.status,200)
            const samePassword = await bcrypt.compare(userWithUpdatedPassword.password,res.body.passwordHash)
            assert.notEqual(user.passwordHash,res.body.passwordHash)
            assert.equal(samePassword,true)
        })
        test('user can login with updated password',async () => {
            await updatePassword(userWithUpdatedPassword,user._id)
            const res = await api
                .post('/api/login')
                .send(userWithUpdatedPassword)
            assert.equal(res.status,200)

        })
    })
})


