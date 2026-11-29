import { screen, within } from "@testing-library/react"

export function nav() {
    return within(screen.getByTestId("nav"))
}

export function homeHeading() {
    return screen.findByRole("heading", { name: "Home" })
}

export function blogsHeading() {
    return screen.findByRole("heading", { name: "Blogs" })
}

export function usersHeading() {
    return screen.findByRole("columnheader", { name: "Username" })
}
