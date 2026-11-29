import { test, expect, vi, describe, beforeEach, afterEach } from "vitest"
import { render, screen, within, waitForElementToBeRemoved } from "@testing-library/react"
import userEvent from '@testing-library/user-event'
import { Provider } from "react-redux"
import App from "../App"
import store from "../store"
import { MemoryRouter } from "react-router"
import { useLocation } from "react-router-dom"
import usersService from "../services/usersService"
import blogsService from "../services/blogsService.js"
import loginService from "../services/loginService.js"  
import axios from "axios"

const user = userEvent.setup()
const DC_DEV_ACCESS_PW = process.env.VITE_DC_DEV_ACCESS_PW


function SOMETHING(){
    const { pathname } = useLocation()
    console.log('pathname',pathname)
}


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

describe.only("navigation",() => {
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

            render(
                <MemoryRouter initialEntries={['/']}>
                    <Provider store={store}>
                        <App/>
                        <SOMETHING/>
                    </Provider>
                </MemoryRouter>
            )
        })

        afterEach(() => {
            localStorage.clear()
        })
        
        test('logged in displays home page', async () => {
            expect(screen.getByRole("heading", { name: "Blogs"})).toBeVisible()
        })

        test("nav does not display current page", async () => {
            const thing = {
                blogs: {
                    nav: "Blogs",
                    route: "/blogs",
                    testId: "blogs"
                },
                users: {
                    nav: "Users",
                    route: "/users",
                    testId: "users"
                },
                home: {
                    nav: "Home",
                    route: "/home",
                    testId: "home"
                }
            }

            for(const el of Object.values(thing)){
                const navBefore = screen.getByTestId("nav")
                await user.click(within(navBefore).getByTestId(`${el.testId}`))
                expect(screen.getByTestId(`${el.testId}`)).not.toBeVisible()
            }
        })
    })
})

