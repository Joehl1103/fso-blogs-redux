import { test, expect, vi, describe, beforeEach, afterEach } from "vitest"
import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import blogsService from "../services/blogsService.js"
import { setAllThreeToBlank } from "../reducers/blogInfoSlice.js"
import axios from "axios"
import { renderApp, loggedInPrelude } from "./support/renderApp"
import { mockBlog, blogUser } from "./support/blogFixtures"

const user = userEvent.setup()

async function fillOutFormAndSubmit(user, blog) {
    await user.click(screen.getByTestId("add-blog"))
    const form = screen.getByTestId("blog-form")
    await user.type(within(form).getByTestId("title"), blog.title)
    await user.type(within(form).getByTestId("author"), blog.author)
    await user.type(within(form).getByTestId("url"), blog.url)
    await user.click(within(form).getByTestId("createBlogButton"))
}

afterEach(() => {
    blogsService.createBlog.mockRestore?.()
})

describe("blogs", () => {
    const loggedInStore = loggedInPrelude()

    describe("blog list", () => {

        beforeEach(async () => {
            await loggedInStore.dispatch(setAllThreeToBlank())
            await renderApp("/blogs", loggedInStore, [mockBlog], [blogUser])
        })

        test("blog list renders blogs", async () => {
            expect(await screen.findByRole("heading", { name: "Blogs" })).toBeVisible()
            expect(screen.getByTestId(mockBlog.id)).toBeVisible()
        })

        test("clicking on add blog brings up a dialog", async () => {
            await user.click(screen.getByTestId("add-blog"))
            expect(screen.getByTestId("blog-form")).toBeVisible()
        })
        describe("blog list", () => {
            test("adding a blog adds it to the display", async () => {
                const newBlog = {
                    id: "blog-2",
                    title: "new blog",
                    author: "new author",
                    url: "http://newblog.com",
                    likes: 0,
                    user: "user-id"
                }
                vi.spyOn(blogsService, "createBlog").mockResolvedValue(newBlog)
                await fillOutFormAndSubmit(user, newBlog)
                expect(screen.queryByTestId("blog-form")).not.toBeInTheDocument()
                expect(screen.getByTestId("blog-2")).toHaveTextContent("new blog")
            })

            test("when adding blog throws error, is displayed in form", async () => {
                vi.spyOn(blogsService, "createBlog").mockRejectedValue(
                        new axios.AxiosError(
                            "Request failed with status code 400",
                            "ERR_BAD_REQUEST",
                            undefined,
                            undefined,
                            { status: 400, data: { error: "Something went wrong with submission" }},
                    )
                )
                await fillOutFormAndSubmit(user, {
                    title: "new blog",
                    author: "new author",
                    url: "http://newblog.com",
                })
                expect(screen.getByTestId("blog-form")).toBeVisible()
                expect(screen.getByTestId("error-notification")).toBeVisible()
            })

            test("adding a blog with missing fields displays fields in error", async () => {
                await user.click(screen.getByTestId("add-blog"))
                await user.click(screen.getByTestId("createBlogButton"))
                expect(screen.getByTestId("blog-form")).toBeVisible()
                expect(screen.getByTestId("error-notification")).toHaveTextContent("The following fields are missing from the form: title, author, url")
            })
        })


    })

})
