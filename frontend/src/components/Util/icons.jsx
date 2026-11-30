import { IconButton } from "@radix-ui/themes"
import { CheckIcon, TrashIcon, Cross2Icon, ExternalLinkIcon } from "@radix-ui/react-icons"
import { Flex, Text } from "@radix-ui/themes"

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

function LinkWithIcon({children}){
    return (
        <Flex direction="row" align="center" gap="1">
            <Text>{children}</Text>
            <Flex flexShrink="0"><ExternalLinkIcon/></Flex>
        </Flex>
    )
}

export { TrashIconButton, CheckIconButton, Cross2IconButton, LinkWithIcon }
