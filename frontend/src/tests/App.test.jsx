import { test, expect, vi, describe, beforeEach } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from '@testing-library/user-event'
import { Provider } from "react-redux"
import App from "../App"
import store from "../store"
import { MemoryRouter } from "react-router"
import usersService from "../services/usersService"
import blogsService from "../services/blogsService.js"

const user = userEvent.setup()
const DC_DEV_PW = process.env.DC_DEV_PW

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
        const loginForm = await screen.getByTestId("login-form")
        expect(loginForm).toBeVisible()
        for (const el of ['username','password']){
            const div = await within(loginForm).getByTestId(el)
            expect(div).toBeVisible()
            expect(within(div).getByTestId(`${el}-label`)).toBeVisible()
            expect(within(div).getByTestId(`${el}-input`)).toBeVisible()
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
        await user.type(dcDevPwInput,import.meta.env.VITE_DC_DEV_ACCESS_PW)
        await user.click(screen.getByTestId("check-button"))
        expect(
            within(screen.getByTestId("demo-credentials"))
                .getByTestId("dc-dev-credentials"))
            .toBeVisible()
    })

    test.only("incorrect login display callout", async () => {
        await user.type(screen.getByTestId("username-input"),'wrong')
        await user.type(screen.getByTestId("password-input"),'wrong')
        expect(screen.getByTestId("error-notification")).toBeVisible()
    })
})

