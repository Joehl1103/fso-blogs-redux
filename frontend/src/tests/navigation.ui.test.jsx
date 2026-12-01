import { test, expect, describe, beforeEach, afterEach } from "vitest"
import userEvent from "@testing-library/user-event"
import { within } from "@testing-library/react"
import { renderApp, loggedInPrelude } from "./support/renderApp"
import { nav, blogsHeading, usersHeading } from "./screens/nav"

const user = userEvent.setup()

describe("navigation", () => {
    describe("logged in", () => {
        beforeEach(async () => {
            const loggedInStore = loggedInPrelude()
            await renderApp("/login", loggedInStore)
        })

        afterEach(() => {
            localStorage.clear()
        })
        test("nav does not display current page", async () => {
            expect(within(nav()).getByTestId("blogs")).toBeVisible()
            expect(within(nav()).getByTestId("users")).toBeVisible()
            await user.click(within(nav()).getByTestId("blogs"))
            expect(await blogsHeading()).toBeVisible()
            expect(within(nav()).queryByTestId("blogs")).not.toBeInTheDocument()
            expect(within(nav()).getByTestId("users")).toBeVisible()
            await user.click(within(nav()).getByTestId("users"))
            expect(await usersHeading()).toBeVisible()
            expect(within(nav()).queryByTestId("users")).not.toBeInTheDocument()
            expect(within(nav()).getByTestId("blogs")).toBeVisible()

            await user.click(within(nav()).getByTestId("home"))
        })

        describe("logout", () => {
            test('clicking on logout button brings up logout alert dialog', async () => {
                const logout = within(nav()).getByTestId("logout-button")
                await user.click(logout)
                
            })
        })
    })
})
