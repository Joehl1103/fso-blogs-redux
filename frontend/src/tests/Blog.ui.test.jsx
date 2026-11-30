import { describe, test, expect, beforeEach, vi } from 'vitest'
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "../components/Blogs/Blog";
import { Provider } from 'react-redux';
import { MemoryRouter } from "react-router"
import { renderApp, loggedInPrelude } from './support/renderApp';
import commentService from "../services/commentsService"

const user = userEvent.setup();

describe("testing blog", () => {
    let container;

    const blog = {
        id: "1",
        title: "Title",
        author: "Author",
        url: "https:blog.com",
        likes: 2,
        user: {
            _id: "1",
            username: "Username",
        }
    };

    const blogUser = {
        _id: "1",
        username: "Username",
        blogs: [blog]
    };

    vi.spyOn(commentService,"getAllComments").mockResolvedValue([])

    const mockHandler = vi.fn();
    const loggedInStore = loggedInPrelude()
    beforeEach(async () => {
        await renderApp("/blogs/1",loggedInStore,blog,blogUser)
   });

    test("renders title and author by default", () => {
        screen.debug(undefined,Infinity)
        expect(screen.getByText(/Title/i)).toBeVisible();
        expect(screen.getByText(/Author/i)).toBeVisible();
    });

    test("renders author,url,likes when details are clicked", async () => {
        const button = screen.getByText("view details");
        // screen.debug()
        await user.click(button);

        screen.debug();

        const details = container.querySelector(".details");
        expect(details).toHaveStyle("display: block");
        expect(screen.getByText(/Title by Author/)).toBeInTheDocument();
        expect(screen.getByText(/Author: Author/)).toBeInTheDocument();
        expect(screen.getByText(/https:blog.com/)).toBeInTheDocument();
        expect(screen.getByText(/Likes: 2/)).toBeInTheDocument();
        
        const hideDetails = container.querySelector(".hideDetails");
        expect(hideDetails).toBeVisible();
    });

    test("when like button clicked, event handler is called", async () => {
        const detailsButton = screen.getByText("view details");
        await user.click(detailsButton);

        const likeButton = screen.getByText("like");
        await user.click(likeButton);
        await user.click(likeButton);
        // screen.debug();

        expect(mockHandler.mock.calls).toHaveLength(2);
    });

    test("deleting can only be done by user who created", async () => {});
});
