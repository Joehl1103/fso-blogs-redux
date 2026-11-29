import { vi } from "vitest"
import { render } from "@testing-library/react"
import { Provider } from "react-redux"
import { MemoryRouter } from "react-router"
import { act } from "react-dom/test-utils"
import App from "../../App"
import usersService from "../../services/usersService"
import blogsService from "../../services/blogsService.js"

export async function renderApp(initialPath, store, mockedBlogs = undefined, mockedUsers = undefined) {
    if(!mockedUsers){
        vi.spyOn(usersService, "getUsers").mockResolvedValue([])
    } else {
        vi.spyOn(usersService, "getUsers").mockResolvedValue([mockedUsers])
    }
    if(!mockedBlogs){
        vi.spyOn(blogsService, "getAll").mockResolvedValue([])
    } else {
        vi.spyOn(blogsService, "getAll").mockResolvedValue([mockedBlogs])
    }
    await act(async () => {
        render(
            <MemoryRouter initialEntries={[initialPath]}>
                <Provider store={store}>
                    <App/>
                </Provider>
            </MemoryRouter>
        )
    })
}
