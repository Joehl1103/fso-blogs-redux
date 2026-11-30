import { IconButton } from "@radix-ui/themes"
import { CheckIcon, TrashIcon, Cross2Icon } from "@radix-ui/react-icons"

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

function Cross2IconButton(props){
    return (
        <IconButton {...props}>
            <Cross2Icon />
    </IconButton>
    ) 
}

export { TrashIconButton, CheckIconButton, Cross2IconButton }
