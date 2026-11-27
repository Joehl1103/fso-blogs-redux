import { test, expect, vi } from "vitest"
import { render, screen, within } from "@testing-library/react"
import { Provider } from "react-redux"
import App from "../App"
import store from "../store"
import { MemoryRouter } from "react-router"
import usersService from "../services/usersService"
import blogsService from "../services/blogsService.js"

test.only("App on login renders login form and demo credentials", async () => {
    vi.spyOn(usersService, "getUsers").mockResolvedValue([])
    vi.spyOn(blogsService, "getAll").mockResolvedValue([])

    render(
        <MemoryRouter initialEntries={['/login']}>
            <Provider store={store}>
                <App/>
            </Provider>
        </MemoryRouter>
    )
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
