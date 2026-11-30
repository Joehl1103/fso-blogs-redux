import { test, expect, vi, describe, beforeEach, afterEach } from "vitest"
import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import commentsService from "../services/commentsService.js"
import axios from "axios"
import { renderApp, loggedInPrelude } from "./support/renderApp"
import { formError } from "./screens/blogForm"

const user = userEvent.setup()

const blog = [{
    id: "1",
    title: "Title",
    author: "Author",
    url: "https://blog.com",
    likes: 2,
    user: {
        _id: "user-id",
        username: "Username",
    },
}]

const blogUser = [{
    _id: "user-id",
    username: "Username",
    blogs: blog,
}]

afterEach(() => {
    commentsService.createComment.mockRestore?.()
})

describe("comments", () => {
    const loggedInStore = loggedInPrelude()

    beforeEach(async () => {
        vi.spyOn(commentsService, "getAllComments").mockResolvedValue([])
        await renderApp("/blogs/1", loggedInStore, blog, blogUser)
    })

    test("clicking on add comment brings up a dialog", async () => {
        await user.click(screen.getByTestId("add-comment"))
        expect(screen.getByTestId("comment-form")).toBeVisible()
    })

    describe("comment form", () => {
        test("adding a comment adds it to the display", async () => {
            const newComment = {
                id: "comment-1",
                content: "new comment",
                date: new Date().toISOString(),
                blog: { id: "1" },
                user: { _id: "user-id", username: "Username" },
            }
            vi.spyOn(commentsService, "createComment").mockResolvedValue(newComment)
            commentsService.getAllComments.mockResolvedValue([newComment])
            await user.click(screen.getByTestId("add-comment"))
            const form = screen.getByTestId("comment-form")
            await user.type(within(form).getByTestId("content"), newComment.content)
            await user.click(within(form).getByTestId("createCommentButton"))
            expect(screen.queryByTestId("comment-form")).not.toBeInTheDocument()
            expect(await screen.findByTestId("comments")).toHaveTextContent("new comment")
        })

        test("when adding comment throws error, is displayed in form", async () => {
            vi.spyOn(commentsService, "createComment").mockRejectedValue(
                new axios.AxiosError(
                    "Request failed with status code 400",
                    "ERR_BAD_REQUEST",
                    undefined,
                    undefined,
                    { status: 400, data: { error: "Something went wrong with submission" } },
                )
            )
            await user.click(screen.getByTestId("add-comment"))
            const form = screen.getByTestId("comment-form")
            await user.type(within(form).getByTestId("content"), "new comment")
            await user.click(within(form).getByTestId("createCommentButton"))
            expect(screen.getByTestId("comment-form")).toBeVisible()
            expect(formError()).toBeVisible()
        })

        test("adding a comment with missing fields displays fields in error", async () => {
            await user.click(screen.getByTestId("add-comment"))
            await user.click(screen.getByTestId("createCommentButton"))
            expect(screen.getByTestId("comment-form")).toBeVisible()
            expect(formError()).toHaveTextContent("The following fields are missing from the form: content")
        })
    })
})
