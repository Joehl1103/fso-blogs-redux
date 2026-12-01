import { useLayoutEffect, useRef } from "react"
import { AlertDialog } from "@radix-ui/themes"

function MoveFocusIntoDialog() {
    const ref = useRef(null)
    useLayoutEffect(() => {
        const dialog = ref.current?.parentElement
        if (!dialog) return
        const candidate = dialog.querySelector(
            "input, button, select, textarea, a[href]"
        )
        if (candidate instanceof HTMLElement) {
            candidate.focus()
            return
        }
        dialog.tabIndex = -1
        dialog.focus()
    }, [])
    return <span ref={ref} aria-hidden="true" style={{ display: "contents" }} />
}

function AlertDialogTemplate({ button, children }) {
    return (
        <AlertDialog.Root>
            <AlertDialog.Trigger>
                {button}
            </AlertDialog.Trigger>
            <AlertDialog.Content>
                <MoveFocusIntoDialog />
                {children}
            </AlertDialog.Content>
        </AlertDialog.Root>
    )
}

export default AlertDialogTemplate
