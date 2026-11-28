import { useState } from "react"
import { TextField, IconButton, Flex } from "@radix-ui/themes"
import { EyeNoneIcon, EyeOpenIcon } from "@radix-ui/react-icons"

const PasswordInput = ({ password, setPassword }) => {
    const [hidden,setHidden] = useState(false)
return (
    <Flex direction="row">
        <TextField.Root 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={hidden ? "password" : 'text'} 
                placeholder="Password"
            >
            <TextField.Slot>
                <Text as="span" variant="ghost" onClick={() => setHidden(prev => !prev)}>
                    {hidden ? <EyeNoneIcon/> : <EyeOpenIcon/>}
                </Text>
            </TextField.Slot>
        </TextField.Root>
    </Flex>
    )
}

export default PasswordInput

