import { describe, test, expect, beforeEach, vi } from 'vitest'
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "../components/Blogs/Blog";
import { Provider } from 'react-redux';
import { MemoryRouter } from "react-router"
import { renderApp, loggedInPrelude } from './support/renderApp';
import commentService from "../services/commentsService"
import blogsService from '../services/blogsService';
import { backButton, blogsHeading } from './screens/blogPage';

const user = userEvent.setup();

describe("testing blog no data", () => {
    test("loading displays loading", async () => {

    })

    test("no blog or user data displays no data component", async () => {

    })
})

describe("testing successful blog display", () => {
    const blog = [{
        id: "1",
        title: "Title",
        author: "Author",
        url: "https:blog.com",
        likes: 2,
        user: {
            _id: "1",
            username: "Username",
        }
    }]

    const blogUser = [{
        _id: "1",
        username: "Username",
        blogs: [blog]
    }];

    vi.spyOn(commentService,"getAllComments").mockResolvedValue([])

    const updateBlogMockHandler = vi.spyOn(blogsService,"updateBlog").mockResolvedValue([]);
    const loggedInStore = loggedInPrelude()
    beforeEach(async () => {
        await renderApp("/blogs/1",loggedInStore,blog,blogUser)
   });

    test("renders title and author by default", () => {
        expect(screen.getByText(/Title/i)).toBeVisible();
        expect(screen.getByText(/Author/i)).toBeVisible();
    });


    test("when like button clicked, event handler is called", async () => {
        const likeButton = screen.getByTestId("like-button");
        await user.click(likeButton);
        expect(updateBlogMockHandler.mock.calls).toHaveLength(1);
    });

    test("clicking on back icon navigates back to blogs", async () => {
            await user.click(backButton())
            expect(blogsHeading()).toBeVisible()
        })
});

describe("deleting", () => {
    test("deleting fails for different user from blog user", async () => {
        const blog = [{
            id: "1",
            title: "Title",
            author: "Author",
            url: "https:blog.com",
            likes: 2,
            user: {
                _id: "1",
                username: "Username",
            }
        }]

        const users = [
            {
                _id: "2",
                username: "Username",
                blogs: [blog]
            },
            {

                _id: "1",
                username: "Username",
                blogs: []
            }
        ]

        vi.spyOn(commentService,"getAllComments").mockResolvedValue([])
        const deleteBlogMockHandler = vi.spyOn(blogsService,"deleteBlog").mockResolvedValue([])
        const loggedInStore = loggedInPrelude("1")
        await renderApp("/blogs/1",loggedInStore,blog,users)
        expect(screen.getByText(/Title/i)).toBeVisible();
        expect(screen.getByText(/Author/i)).toBeVisible();
        const confirm = vi.spyOn(window, "confirm").mockReturnValue(true)
        await user.click(screen.getByTestId("delete-button"))
        expect(confirm).toHaveBeenCalledOnce()
        expect(deleteBlogMockHandler).toHaveBeenCalledOnce()
    })
})

describe("comments", () => {
    test('a comment is displayed', async () => {
          const blog = [{
            id: "1",
            title: "Title",
            author: "Author",
            url: "https:blog.com",
            likes: 2,
            user: {
                _id: "1",
                username: "Username",
            }
        }]

        const users = [
            {
                _id: "2",
                username: "Username",
                blogs: [blog]
            },
            {

                _id: "1",
                username: "Username",
                blogs: []
            }
        ]

        vi.spyOn(commentService,"getAllComments").mockResolvedValue([{
            id: "1",
            content: "Comment",
            date: new Date(),
            likes: 0,
            blog: blog[0],
            user: users[1]
        }])
        const loggedInStore = loggedInPrelude("1")
        await renderApp("/blogs/1",loggedInStore,blog,users)
        expect(screen.getByTestId("comments")).toHaveTextContent(/Comment/i)
    })
})
