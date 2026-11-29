import { screen, within } from "@testing-library/react"

export function blogForm() {
    return screen.getByTestId("blog-form")
}

export function blogFormQuery() {
    return screen.queryByTestId("blog-form")
}

export async function fillOutFormAndSubmit(user) {
    await user.click(screen.getByTestId("add-blog"))
    const form = screen.getByTestId("blog-form")
    await user.type(within(form).getByTestId("title"), "new blog")
    await user.type(within(form).getByTestId("author"), "new author")
    await user.type(within(form).getByTestId("url"), "http://newblog.com")
    await user.click(within(form).getByTestId("createBlogButton"))
}

export function formError() {
    return screen.getByTestId("error-notification")
}
