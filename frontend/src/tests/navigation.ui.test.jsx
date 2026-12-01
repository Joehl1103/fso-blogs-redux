import { test, expect, describe, beforeEach, afterEach } from "vitest"
import userEvent from "@testing-library/user-event"
import { screen, within } from "@testing-library/react"
import { renderApp, loggedInPrelude } from "./support/renderApp"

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
            expect(within(screen.getByTestId("nav")).getByTestId("blogs")).toBeVisible()
            expect(within(screen.getByTestId("nav")).getByTestId("users")).toBeVisible()
            await user.click(within(screen.getByTestId("nav")).getByTestId("blogs"))
            expect(await screen.findByRole("heading", { name: "Blogs" })).toBeVisible()
            expect(within(screen.getByTestId("nav")).queryByTestId("blogs")).not.toBeInTheDocument()
            expect(within(screen.getByTestId("nav")).getByTestId("users")).toBeVisible()
            await user.click(within(screen.getByTestId("nav")).getByTestId("users"))
            expect(await screen.findByRole("columnheader", { name: "Username" })).toBeVisible()
            expect(within(screen.getByTestId("nav")).queryByTestId("users")).not.toBeInTheDocument()
            expect(within(screen.getByTestId("nav")).getByTestId("blogs")).toBeVisible()

            await user.click(within(screen.getByTestId("nav")).getByTestId("home"))
        })

        describe("logout", () => {
            test('clicking on logout button brings up logout alert dialog', async () => {
                await user.click(within(screen.getByTestId("nav")).getByTestId("logout-button"))
                const logoutScreen = screen.getByTestId("logout-screen")
                expect(logoutScreen).toBeVisible()
                expect(logoutScreen).toHaveTextContent(/logout/i)
                expect(screen.getByTestId("confirm-button")).toBeVisible()
                expect(screen.getByTestId("cancel-button")).toBeVisible()
            })

             test('clicking on cancel removes logout screen', async () => {
                await user.click(within(screen.getByTestId("nav")).getByTestId("logout-button"))
                const logoutScreen = screen.getByTestId("logout-screen")
                await user.click(within(logoutScreen).getByTestId("cancel-button"))
                expect(screen.queryByTestId("logout-screen")).not.toBeInTheDocument()
            })

            test('clicking on confirm logs in', async () => {
                await user.click(within(screen.getByTestId("nav")).getByTestId("logout-button"))
                const logoutScreen = screen.getByTestId("logout-screen")
                await user.click(within(logoutScreen).getByTestId("confirm-button"))
                expect(screen.queryByTestId("logged-in-as")).not.toBeInTheDocument()
            })
        })
    })
})
