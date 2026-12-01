import { screen } from "@testing-library/react"

export function nav() {
    return screen.getByTestId("nav")
}

export function blogsHeading() {
    return screen.findByRole("heading", { name: "Blogs" })
}

export function usersHeading() {
    return screen.findByRole("columnheader", { name: "Username" })
}
