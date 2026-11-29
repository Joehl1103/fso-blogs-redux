import { afterEach } from "vitest";
import { cleanup, configure as testingLibraryConfigure } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

afterEach(() => {
    cleanup();
});

testingLibraryConfigure({
    getElementError: (message) => {
        const error = new Error(message)
        error.name
        return error
    }
})


