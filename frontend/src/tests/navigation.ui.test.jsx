import { test, expect, describe, beforeEach, afterEach } from "vitest"
import userEvent from "@testing-library/user-event"
import { screen, within } from "@testing-library/react"
import { renderApp, loggedInPrelude } from "./support/renderApp"
import { nav, blogsHeading, usersHeading } from "./screens/nav"
import { getLogoutScreen } from "./screens/logout"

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
                await getLogoutScreen()
                const logoutScreen = screen.getByTestId("logout-screen")
                expect(logoutScreen).toBeVisible()
                expect(logoutScreen).toHaveTextContent(/logout/i)
                expect(screen.getByTestId("confirm-button")).toBeVisible()
                expect(screen.getByTestId("cancel-button")).toBeVisible()
            })

             test('clicking on cancel removes logout screen', async () => {
                await getLogoutScreen()
                const logoutScreen = screen.getByTestId("logout-screen")
                await user.click(within(logoutScreen).getByTestId("cancel-button"))
                expect(screen.queryByTestId("logout-screen")).not.toBeInTheDocument()
            })

            test('clicking on confirm logs in', async () => {
                await getLogoutScreen()
                const logoutScreen = screen.getByTestId("logout-screen")
                await user.click(within(logoutScreen).getByTestId("confirm-button"))
                expect(screen.queryByTestId("logged-in-as")).not.toBeInTheDocument()
            })
        })
    })
})
