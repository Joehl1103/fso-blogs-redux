import { test, expect, vi, describe, beforeEach } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import blogsService from "../services/blogsService.js"
import commentsService from "../services/commentsService.js"
import axios from "axios"
import { renderApp } from "./support/renderApp"
import { loggedInPrelude } from "./support/loggedInPrelude"
import { mockBlog, blogUser } from "./support/blogFixtures"
import { blogsHeading, blogRow, blogLink, addBlogButton } from "./screens/blogList"
import { blogForm, blogFormQuery, fillOutFormAndSubmit, formError } from "./screens/blogForm"
import { blogTitle, backButton, blogsHeading as blogPageBlogsHeading } from "./screens/blogPage"

const user = userEvent.setup()

describe("blogs", () => {
    const loggedInStore = loggedInPrelude()

    vi.spyOn(commentsService, "getAllComments").mockResolvedValue([])

    describe("blog list", () => {

        beforeEach(async () => {
            await renderApp("/blogs", loggedInStore, mockBlog, blogUser)
        })

        test("blog list renders blogs", async () => {
            expect(await blogsHeading()).toBeVisible()
            expect(blogRow(mockBlog.id)).toBeVisible()
        })

        test("clicking on an individual blog link redirects to the blog page", async () => {
            const link = blogLink("blog-1")
            await user.click(link)
            expect(await blogTitle("blog-1")).toBeVisible()
        })

        test("in an individual blog, clicking on back arrow takes back to blog list", async () => {
            const link = blogLink("blog-1")
            await user.click(link)
        })

        test("clicking on add blog brings up a dialog", async () => {
            await user.click(addBlogButton())
            expect(blogForm()).toBeVisible()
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
                expect(blogFormQuery()).not.toBeInTheDocument()
                expect(blogRow("blog-2")).toHaveTextContent("new blog")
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
                expect(blogForm()).toBeVisible()
                expect(formError()).toBeVisible()
            })

            test.only("adding a blog with missing fields displays fields in error", async () => {
                await user.click(screen.getByTestId("add-blog"))
                await user.click(screen.getByTestId("createBlogButton"))
                expect(blogForm()).toBeVisible()
                expect(formError()).toHaveTextContent("The following fields are missing from the form: title, author, url")
            })
        })


    })

    describe("individual blog", () => {
        beforeEach(async () => {
            await renderApp(`/blogs/${mockBlog.id}`, loggedInStore, mockBlog, blogUser)
            screen.debug(undefined, Infinity)
        })

        test("clicking on back icon navigates back to blogs", async () => {
            await user.click(backButton())
            expect(blogPageBlogsHeading()).toBeVisible()
        })

            })
})
