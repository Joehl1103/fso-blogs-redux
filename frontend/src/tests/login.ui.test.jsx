import { test, expect, vi, describe, beforeEach } from "vitest"
import { waitForElementToBeRemoved, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import store from "../store"
import loginService from "../services/loginService.js"
import axios from "axios"
import { renderApp } from "./support/renderApp"
import { openLogin, loginForm, loginField, loginButton, submitLogin, loginError, loginErrorQuery } from "./screens/login"
import { demoCredentials } from "./screens/demoCredentials"

const user = userEvent.setup()
const DC_DEV_ACCESS_PW = process.env.VITE_DC_DEV_ACCESS_PW

describe("login page", () => {
    beforeEach(async() => {
        await renderApp("/login", store)
    })
    test("App on login click renders login form and demo credentials", async () => {
        // await openLogin()
        const form = loginForm()
        expect(form).toBeVisible()
        for (const el of ["username", "password"]){
            const field = loginField(el)
            expect(field.label).toBeVisible()
            expect(field.input).toBeVisible()
        }
        expect(loginButton(form)).toBeVisible()
        expect(demoCredentials().root()).toBeVisible()
    })

    test("demo credentials includes a test credential toggle with password", async () => {
        // await openLogin()
        const demo = demoCredentials()
        const dcToggleButton = demo.toggle()
        expect(dcToggleButton).toBeVisible()
        await user.click(dcToggleButton)
        expect(demo.credentialsQuery()).not.toBeInTheDocument()
        const dcDevPwInput = demo.password()
        expect(dcDevPwInput).toBeVisible()
        expect(demo.check()).toBeVisible()
        await user.type(dcDevPwInput, DC_DEV_ACCESS_PW)
        await user.click(demo.check())
        expect(demo.credentials()).toBeVisible()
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

        // await openLogin()
        await submitLogin(user, "wrong", "wrong")
        const callout = loginError()
        expect(callout).toHaveTextContent("Invalid username and password")
        await waitForElementToBeRemoved(callout, { timeout: 5000 })
        expect(loginErrorQuery()).not.toBeInTheDocument()

    }, 10000)
})
