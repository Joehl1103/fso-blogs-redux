import { test, expect, vi, describe, beforeEach } from "vitest"
import { screen, waitForElementToBeRemoved, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import store from "../store"
import loginService from "../services/loginService.js"
import axios from "axios"
import { renderApp } from "./support/renderApp"

const user = userEvent.setup()
const DC_DEV_ACCESS_PW = process.env.VITE_DC_DEV_ACCESS_PW

describe("login page", () => {
    beforeEach(async() => {
        await renderApp("/login", store)
    })
    test("App on login click renders login form and demo credentials", async () => {
        await user.click(within(screen.getByTestId("nav")).getByTestId("login-button"))
        const form = screen.getByTestId("login-form")
        expect(form).toBeVisible()
        for (const el of ["username", "password"]){
            expect(screen.getByTestId(`${el}-label`)).toBeVisible()
            expect(screen.getByTestId(`${el}-input`)).toBeVisible()
        }
        expect(within(form).getByTestId("confirm-button")).toBeVisible()
        expect(screen.getByTestId("demo-credentials")).toBeVisible()
    })

    test("demo credentials includes a test credential toggle with password", async () => {
        await user.click(within(screen.getByTestId("nav")).getByTestId("login-button"))
        const dcToggleButton = within(screen.getByTestId("demo-credentials")).getByTestId("dc-dev-toggle")
        expect(dcToggleButton).toBeVisible()
        await user.click(dcToggleButton)
        expect(screen.queryByTestId("dc-dev-credentials")).not.toBeInTheDocument()
        const dcDevPwInput = within(screen.getByTestId("demo-credentials")).getByTestId("password-input")
        expect(dcDevPwInput).toBeVisible()
        expect(screen.getByTestId("check-button")).toBeVisible()
        await user.type(dcDevPwInput, DC_DEV_ACCESS_PW)
        await user.click(screen.getByTestId("check-button"))
        expect(within(screen.getByTestId("demo-credentials")).getByTestId("dc-dev-credentials")).toBeVisible()
    })

    describe("incorrect login display callout", () => {
        test("invalid username / pw combo displays invalid username / pw", async () => {
                vi.spyOn(loginService, "login").mockRejectedValue(
                    new axios.AxiosError(
                        "Request failed with status code 400",
                        "ERR_BAD_REQUEST",
                        undefined,
                        undefined,
                        { status: 400, data: { error: "Please provide login credentials." }},
                    )
                )

                await user.click(within(screen.getByTestId("nav")).getByTestId("login-button"))
                await user.click(screen.getByTestId("confirm-button"))
                const callout = screen.getByTestId("error-notification")
                expect(callout).toHaveTextContent("Please provide login credentials.")
                await waitForElementToBeRemoved(callout, { timeout: 5000 })
                expect(screen.queryByTestId("error-notification")).not.toBeInTheDocument()

        }, 10000)

        test("invalid username / pw combo displays invalid username / pw", async () => {
            vi.spyOn(loginService, "login").mockRejectedValue(
                new axios.AxiosError(
                    "Request failed with status code 404",
                    "ERR_BAD_REQUEST",
                    undefined,
                    undefined,
                    { status: 404, data: { error: "invalid username and password" }},
                )
            )

            await user.click(within(screen.getByTestId("nav")).getByTestId("login-button"))
            await user.type(screen.getByTestId("username-input"), "wrong")
            await user.type(screen.getByTestId("password-input"), "wrong")
            await user.click(screen.getByTestId("confirm-button"))
            const callout = screen.getByTestId("error-notification")
            expect(callout).toHaveTextContent("Invalid username and password")
            })
        })
})
