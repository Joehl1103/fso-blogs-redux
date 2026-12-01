import { screen, within } from "@testing-library/react"

export function demoCredentials() {
    const root = () => screen.getByTestId("demo-credentials")
    return {
        root,
        toggle: () => within(root()).getByTestId("dc-dev-toggle"),
        password: () => within(root()).getByTestId("password-input"),
        check: () => screen.getByTestId("check-button"),
        credentials: () => within(screen.getByTestId("demo-credentials")).getByTestId("dc-dev-credentials"),
        credentialsQuery: () => screen.queryByTestId("dc-dev-credentials"),
    }
}
