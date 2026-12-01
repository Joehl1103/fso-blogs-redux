import { within, screen } from "@testing-library/react"
import { nav } from "./nav.js"
import userEvent from "@testing-library/user-event"

const user = userEvent.setup()

export async function getLogoutScreen(){
    const logout = within(nav()).getByTestId("logout-button")
    await user.click(logout)
    return screen.getByTestId("logout-screen")
}
