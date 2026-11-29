import { test, expect, vi, describe, beforeEach, afterEach } from "vitest"
import { render, screen, within, waitForElementToBeRemoved } from "@testing-library/react"
import userEvent from '@testing-library/user-event'
import { Provider } from "react-redux"
import { configureStore } from "@reduxjs/toolkit"
import App from "../App"
import store from "../store"
import blogReducer from "../reducers/blogSlice"
import blogInfoReducer from "../reducers/blogInfoSlice"
import loggedinUserReducer from "../reducers/loggedinUserSlice"
import usersReducer from "../reducers/usersSlice"
import tokenReducer from "../reducers/tokenSlice"
import { MemoryRouter } from "react-router"
import usersService from "../services/usersService"
import blogsService from "../services/blogsService.js"
import loginService from "../services/loginService.js"  
import commentsService from "../services/commentsService.js"    
import axios from "axios"
import { act } from "react-dom/test-utils";

const user = userEvent.setup()
const DC_DEV_ACCESS_PW = process.env.VITE_DC_DEV_ACCESS_PW

async function renderApp(initialPath, store, mockedBlogs = undefined, mockedUsers = undefined) {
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

function loggedInPrelude(){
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


describe("login page", () => {
    beforeEach(async() => {
        await renderApp("/login",store)
    })
    test("App on login renders login form and demo credentials", async () => {
        const loginForm = screen.getByTestId("login-form")
        expect(loginForm).toBeVisible()
        for (const el of ['username','password']){
            expect(screen.getByTestId(`${el}-label`)).toBeVisible()
            expect(screen.getByTestId(`${el}-input`)).toBeVisible()
        }
        expect(within(loginForm).getByTestId('login-button')).toBeVisible()
        expect(screen.getByTestId('demo-credentials')).toBeVisible()
    })

    test("demo credentials includes a test credential toggle with password",async () => {
        const demoCredentials = screen.getByTestId("demo-credentials")
        const dcToggleButton = within(demoCredentials).getByTestId("dc-dev-toggle")
        expect(dcToggleButton).toBeVisible()
        await user.click(dcToggleButton)
        expect(screen.queryByTestId("dc-dev-credentials")).not.toBeInTheDocument()
        const dcDevPwInput = within(demoCredentials).getByTestId("password-input")
        expect(dcDevPwInput).toBeVisible()
        expect(screen.getByTestId("check-button")).toBeVisible()
        await user.type(dcDevPwInput,DC_DEV_ACCESS_PW)
        await user.click(screen.getByTestId("check-button"))
        expect(
            within(screen.getByTestId("demo-credentials"))
                .getByTestId("dc-dev-credentials"))
            .toBeVisible()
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
        await user.type(screen.getByTestId("username-input"),'wrong')
        await user.type(screen.getByTestId("password-input"),'wrong')
        await user.click(screen.getByTestId("login-button"))
        const callout = screen.getByTestId("error-notification") 
        expect(callout).toHaveTextContent("Invalid username and password")
        await waitForElementToBeRemoved(callout,{ timeout: 5000 })
        expect(screen.queryByTestId("error-notification")).not.toBeInTheDocument()
        
    },10000)
})

describe("navigation",() => {
    describe("logged in", () => {
        beforeEach(async () => {
           
            const loggedInStore = loggedInPrelude()
            await renderApp("/login",loggedInStore)
        })

        afterEach(() => {
            localStorage.clear()
        })
        
        test('logged in displays home page', async () => {
            expect(await screen.findByRole("heading", { name: "Home" })).toBeVisible()
        })

        test("nav does not display current page", async () => {
            const nav = () => within(screen.getByTestId("nav"))

            expect(await screen.findByRole("heading",{ name: "Home" })).toBeVisible()
            expect(nav().queryByTestId("home")).not.toBeInTheDocument()
            expect(nav().getByTestId("blogs")).toBeVisible()
            expect(nav().getByTestId("users")).toBeVisible()
            await user.click(nav().getByTestId("blogs"))
            expect(await screen.findByRole("heading", { name: "Blogs" })).toBeVisible()
            expect(nav().queryByTestId("blogs")).not.toBeInTheDocument()
            expect(nav().getByTestId("home")).toBeVisible()
            expect(nav().getByTestId("users")).toBeVisible()
            await user.click(nav().getByTestId("users"))
            expect(await screen.findByRole("columnheader", { name: "Username" })).toBeVisible()
            expect(nav().queryByTestId("users")).not.toBeInTheDocument()
            expect(nav().getByTestId("blogs")).toBeVisible()
            expect(nav().getByTestId("home")).toBeVisible()

            await user.click(nav().getByTestId("home"))
            expect(await screen.findByRole("heading", { name: "Home" })).toBeVisible()
            expect(nav().queryByTestId("home")).not.toBeInTheDocument()
        })
    })
})



describe("blogs", () => {
    const mockBlog = {
            id: "blog-1",
            title: "Routing notes",
            author: "Ada",
            url: "https://example.com",
            likes: 0,
            user: "user-id",
    }

    const blogUser = {
        _id: "user-id",
        blogs: [mockBlog]
    }

    const loggedInStore = loggedInPrelude()

    vi.spyOn(commentsService, "getAllComments").mockResolvedValue([])

    describe("blog list", () => {

        beforeEach(async () => {
            await renderApp("/blogs",loggedInStore,mockBlog,blogUser)
        })

        test("blog list renders blogs", async () => {
            expect(await screen.findByRole("heading", { name: "Blogs" })).toBeVisible()
            expect(screen.getByTestId(mockBlog.id)).toBeVisible()
        })

        test("clicking on an individual blog link redirects to the blog page", async () => {
            const link = screen.getByTestId("blog-1-link")
            await user.click(link)
            expect(await screen.getByTestId("blog-1-blog-title")).toBeVisible()
        })

        test("in an individual blog, clicking on back arrow takes back to blog list", async () => {
            const link = screen.getByTestId("blog-1-link")
            await user.click(link)
        })

        test("clicking on add blog brings up a dialog", async () => {
            await user.click(screen.getByTestId("add-blog"))
            expect(screen.getByTestId("blog-form")).toBeVisible()
        })
        describe("blog list", () => {
            async function fillOutFormAndSubmit(){
                await user.click(screen.getByTestId("add-blog"))
                const form = screen.getByTestId("blog-form")
                await user.type(within(form).getByTestId("title"),"new blog")
                await user.type(within(form).getByTestId("author"),"new author")
                await user.type(within(form).getByTestId("url"),"http://newblog.com")
                await user.click(within(form).getByTestId("createBlogButton"))
            }

            test("adding a blog adds it to the display", async () => {
                vi.spyOn(blogsService,"createBlog").mockResolvedValue({
                    id: "blog-2",
                    title: "new blog",
                    author: "new author",
                    url: "http://newblog.com",
                    likes: 0,
                    user: "user-id"
                })
                await fillOutFormAndSubmit()
                expect(screen.queryByTestId("blog-form")).not.toBeInTheDocument()
                expect(screen.getByTestId("blog-2")).toHaveTextContent("new blog")
            })

            test.only("when adding blog throws error, is displayed in form", async () => {
                vi.spyOn(blogsService, "createBlog").mockRejectedValue(
                        new axios.AxiosError(
                            "Request failed with status code 400",
                            "ERR_BAD_REQUEST",
                            undefined,
                            undefined,
                            { status: 400, data: { error: "Something went wrong with submission" }},
                    )
                )
                await fillOutFormAndSubmit()
                expect(screen.getByTestId("blog-form")).toBeVisible()
                expect(screen.getByTestId("error-notification")).toBeVisible()
            })
        })
        

    })

    describe("individual blog", () => {
        beforeEach(async () => {
            await renderApp(`/blogs/${mockBlog.id}`,loggedInStore,mockBlog,blogUser)
            screen.debug(undefined,Infinity)
        })

        test("clicking on back icon navigates back to blogs", async () => {
            await user.click(screen.getByTestId("back-button")) 
            expect(screen.getByRole("heading", { name: "Blogs" })).toBeVisible()
        })

            })
})
