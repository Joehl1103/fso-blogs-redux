import { test, expect, describe, beforeEach, afterEach } from "vitest"
import userEvent from "@testing-library/user-event"
import { renderApp } from "./support/renderApp"
import { loggedInPrelude } from "./support/loggedInPrelude"
import { nav, homeHeading, blogsHeading, usersHeading } from "./screens/nav"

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

        test("logged in displays home page", async () => {
            expect(await homeHeading()).toBeVisible()
        })

        test("nav does not display current page", async () => {
            expect(await homeHeading()).toBeVisible()
            expect(nav().queryByTestId("home")).not.toBeInTheDocument()
            expect(nav().getByTestId("blogs")).toBeVisible()
            expect(nav().getByTestId("users")).toBeVisible()
            await user.click(nav().getByTestId("blogs"))
            expect(await blogsHeading()).toBeVisible()
            expect(nav().queryByTestId("blogs")).not.toBeInTheDocument()
            expect(nav().getByTestId("home")).toBeVisible()
            expect(nav().getByTestId("users")).toBeVisible()
            await user.click(nav().getByTestId("users"))
            expect(await usersHeading()).toBeVisible()
            expect(nav().queryByTestId("users")).not.toBeInTheDocument()
            expect(nav().getByTestId("blogs")).toBeVisible()
            expect(nav().getByTestId("home")).toBeVisible()

            await user.click(nav().getByTestId("home"))
            expect(await homeHeading()).toBeVisible()
            expect(nav().queryByTestId("home")).not.toBeInTheDocument()
        })
    })
})
