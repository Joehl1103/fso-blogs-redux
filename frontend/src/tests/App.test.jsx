import { test, expect, vi, describe, beforeEach, afterEach } from "vitest"
import { render, screen, within, waitForElementToBeRemoved } from "@testing-library/react"
import userEvent from '@testing-library/user-event'
import { Provider } from "react-redux"
import { configureStore } from "@reduxjs/toolkit"
import App from "../App"
import store from "../store"
import blogReducer from "../reducers/blogSlice"
import blogInfoReducer from "../reducers/blogInfoSlice"
import loggedinUserReducer from "../reducers/loggedinUserSlice"
import usersReducer from "../reducers/usersSlice"
import tokenReducer from "../reducers/tokenSlice"
import { MemoryRouter } from "react-router"
import usersService from "../services/usersService"
import blogsService from "../services/blogsService.js"
import loginService from "../services/loginService.js"  
import axios from "axios"

const user = userEvent.setup()
const DC_DEV_ACCESS_PW = process.env.VITE_DC_DEV_ACCESS_PW


describe("login page", () => {
    beforeEach(async() => {
        vi.spyOn(usersService, "getUsers").mockResolvedValue([])
        vi.spyOn(blogsService, "getAll").mockResolvedValue([])
        
        render(
            <MemoryRouter initialEntries={['/login']}>
                <Provider store={store}>
                    <App/>
                </Provider>
            </MemoryRouter>
        )
    })
    test("App on login renders login form and demo credentials", async () => {
        const loginForm = screen.getByTestId("login-form")
        expect(loginForm).toBeVisible()
        for (const el of ['username','password']){
            expect(screen.getByTestId(`${el}-label`)).toBeVisible()
            expect(screen.getByTestId(`${el}-input`)).toBeVisible()
        }
        expect(within(loginForm).getByTestId('login-button')).toBeVisible()
        expect(screen.getByTestId('demo-credentials')).toBeVisible()
    })

    test("demo credentials includes a test credential toggle with password",async () => {
        const demoCredentials = screen.getByTestId("demo-credentials")
        const dcToggleButton = within(demoCredentials).getByTestId("dc-dev-toggle")
        expect(dcToggleButton).toBeVisible()
        await user.click(dcToggleButton)
        expect(screen.queryByTestId("dc-dev-credentials")).not.toBeInTheDocument()
        const dcDevPwInput = within(demoCredentials).getByTestId("password-input")
        expect(dcDevPwInput).toBeVisible()
        expect(screen.getByTestId("check-button")).toBeVisible()
        await user.type(dcDevPwInput,DC_DEV_ACCESS_PW)
        await user.click(screen.getByTestId("check-button"))
        expect(
            within(screen.getByTestId("demo-credentials"))
                .getByTestId("dc-dev-credentials"))
            .toBeVisible()
    })

    test("incorrect login display callout", async () => {
        vi.spyOn(loginService, "login").mockRejectedValue(
                new axios.AxiosError(
                    "Request failed with status code 404",
                    "ERR_BAD_REQUEST",
                    undefined,
                    undefined,
                    { status: 404, data: { error: "invalid username and password" }},
            )
        )

        await user.type(screen.getByTestId("username-input"),'wrong')
        await user.type(screen.getByTestId("password-input"),'wrong')
        await user.click(screen.getByTestId("login-button"))
        const callout = screen.getByTestId("error-notification") 
        expect(callout).toHaveTextContent("Invalid username and password")
        await waitForElementToBeRemoved(callout,{ timeout: 5000 })
        expect(screen.queryByTestId("error-notification")).not.toBeInTheDocument()
        
    },10000)
})

describe("navigation",() => {
    describe("logged in", () => {
        beforeEach(async () => {
            const loggedInUser = {
                token: "test-token",
                username: "testuser",
                name: "Test User",
                id: "user-id",
            }

            localStorage.setItem("loggedinUser", JSON.stringify(loggedInUser))
            vi.spyOn(usersService, "getUsers").mockResolvedValue([])
            vi.spyOn(blogsService, "getAll").mockResolvedValue([])

            const loggedInStore = configureStore({
                reducer: {
                    blogs: blogReducer,
                    blogInfo: blogInfoReducer,
                    loggedinUser: loggedinUserReducer,
                    users: usersReducer,
                    token: tokenReducer,
                },
                preloadedState: {
                    loggedinUser: loggedInUser,
                    token: `Bearer ${loggedInUser.token}`,
                },
            })

            render(
                <MemoryRouter initialEntries={['/home']}>
                    <Provider store={loggedInStore}>
                        <App/>
                    </Provider>
                </MemoryRouter>
            )
        })

        afterEach(() => {
            localStorage.clear()
        })
        
        test('logged in displays home page', async () => {
            expect(await screen.findByText("Home", { selector: "div" })).toBeVisible()
        })

        test("nav does not display current page", async () => {
            const nav = () => within(screen.getByTestId("nav"))

            expect(await screen.findByText("Home", { selector: "div" })).toBeVisible()
            expect(nav().queryByTestId("home")).not.toBeInTheDocument()
            expect(nav().getByTestId("blogs")).toBeVisible()
            expect(nav().getByTestId("users")).toBeVisible()

            await user.click(nav().getByTestId("blogs"))
            expect(await screen.findByRole("heading", { name: "Blogs" })).toBeVisible()
            expect(nav().queryByTestId("blogs")).not.toBeInTheDocument()
            expect(nav().getByTestId("home")).toBeVisible()
            expect(nav().getByTestId("users")).toBeVisible()

            await user.click(nav().getByTestId("users"))
            expect(await screen.findByRole("columnheader", { name: "Username" })).toBeVisible()
            expect(nav().queryByTestId("users")).not.toBeInTheDocument()
            expect(nav().getByTestId("blogs")).toBeVisible()
            expect(nav().getByTestId("home")).toBeVisible()

            await user.click(nav().getByTestId("home"))
            expect(await screen.findByText("Home", { selector: "div" })).toBeVisible()
            expect(nav().queryByTestId("home")).not.toBeInTheDocument()
        })
    })
})

