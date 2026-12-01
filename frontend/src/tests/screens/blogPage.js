import { screen } from "@testing-library/react"

export function blogTitle(id) {
    return screen.getByTestId(`${id}-blog-title`)
}

export function backButton() {
    return screen.getByTestId("back-button")
}

export function blogsHeading() {
    return screen.getByRole("heading", { name: "Blogs" })
}
