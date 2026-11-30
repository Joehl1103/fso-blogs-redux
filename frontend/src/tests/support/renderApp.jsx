import { vi } from "vitest"
import { render } from "@testing-library/react"
import { Provider } from "react-redux"
import { MemoryRouter } from "react-router"
import { act } from "react-dom/test-utils"
import App from "../../App"
import usersService from "../../services/usersService"
import blogsService from "../../services/blogsService.js"
import { configureStore } from "@reduxjs/toolkit"
import blogReducer from "../../reducers/blogSlice"
import blogInfoReducer from "../../reducers/blogInfoSlice"
import loggedinUserReducer from "../../reducers/loggedinUserSlice"
import usersReducer from "../../reducers/usersSlice"
import tokenReducer from "../../reducers/tokenSlice"

export async function renderApp(initialPath, store, mockedBlogs = undefined, mockedUsers = undefined) {
    console.log('mockedUsers',mockedUsers)
    console.log('mockedBlogs',mockedBlogs)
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

    console.log("store",store.getState())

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

export function loggedInPrelude(){
     const loggedInUser = {
                token: "test-token",
                username: "testuser",
                name: "Test User",
                id: "user-id",
            }

     localStorage.setItem("loggedinUser", JSON.stringify(loggedInUser))

     return configureStore({
        reducer: {
            blogs: blogReducer,
            blogInfo: blogInfoReducer,
            loggedinUser: loggedinUserReducer,
            users: usersReducer,
            token: tokenReducer,
        },
        preloadedState: {
            loggedinUser: loggedInUser,
            token: `Bearer ${loggedInUser.token}`,
        },
    })
}
