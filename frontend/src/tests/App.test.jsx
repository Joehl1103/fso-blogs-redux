import { test, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { Provider } from "react-redux"
import App from "../App"
import store from "../store"
import { MemoryRouter } from "react-router"
import usersService from "../services/usersService"
import blogsService from "../services/blogsService.js"

import * as RR from "react-router"
import * as RRD from "react-router-dom"

console.log(RR === RRD)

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
})
