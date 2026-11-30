import { screen } from "@testing-library/react"

export function blogsHeading() {
    return screen.findByRole("heading", { name: "Blogs" })
}

export function blogRow(id) {
    return screen.getByTestId(id)
}

export function blogLink(id) {
    return screen.getByTestId(`${id}-link`)
}

export function addBlogButton() {
    return screen.getByTestId("add-blog")
}

export function blogTitle(){
    return screen.getByRole("heading", { name: "Blogs"})
}
