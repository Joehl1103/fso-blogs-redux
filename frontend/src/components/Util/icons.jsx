import { IconButton } from "@radix-ui/themes"
import { CheckIcon, TrashIcon } from "@radix-ui/react-icons"

function TrashIconButton(props) {
    return (
        <IconButton size="1" {...props}>
            <TrashIcon />
        </IconButton>
    )
}

function CheckIconButton(props) {
    return (
        <IconButton {...props}>
            <CheckIcon />
        </IconButton>
    )
}

export { TrashIconButton, CheckIconButton }
