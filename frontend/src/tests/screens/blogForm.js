import { screen, within } from "@testing-library/react"
export function blogForm() {
    return screen.getByTestId("blog-form")
}

export function blogFormQuery() {
    return screen.queryByTestId("blog-form")
}

export async function fillOutFormAndSubmit(user, blog) {
    await user.click(screen.getByTestId("add-blog"))
    const form = screen.getByTestId("blog-form")
    await user.type(within(form).getByTestId("title"), blog.title)
    await user.type(within(form).getByTestId("author"), blog.author)
    await user.type(within(form).getByTestId("url"), blog.url)
    await user.click(within(form).getByTestId("createBlogButton"))
}

export function formError() {
    return screen.getByTestId("error-notification")
}
