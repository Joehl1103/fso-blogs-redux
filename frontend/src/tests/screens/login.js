import { screen, within } from "@testing-library/react"

export function loginForm() {
    return screen.getByTestId("login-form")
}

export function loginField(name) {
    return {
        label: screen.getByTestId(`${name}-label`),
        input: screen.getByTestId(`${name}-input`),
    }
}

export function loginButton(form) {
    return within(form).getByTestId("login-button")
}

export async function submitLogin(user, username, password) {
    await user.type(screen.getByTestId("username-input"), username)
    await user.type(screen.getByTestId("password-input"), password)
    await user.click(screen.getByTestId("login-button"))
}

export function loginError() {
    return screen.getByTestId("error-notification")
}

export function loginErrorQuery() {
    return screen.queryByTestId("error-notification")
}
