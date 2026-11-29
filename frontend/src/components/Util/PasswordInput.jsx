import { useState } from "react"
import { TextField, IconButton, Flex, Text } from "@radix-ui/themes"
import { EyeNoneIcon, EyeOpenIcon } from "@radix-ui/react-icons"
import styles from "./PasswordInput.module.css"

const PasswordInput = ({ password, setPassword }) => {
    const [hidden,setHidden] = useState(true)
return (
    <TextField.Root 
            data-testid="password-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={hidden ? "password" : 'text'} 
            placeholder="Password"
            className={styles.root}
        >
        <TextField.Slot>
            <Text as="span" variant="ghost" onClick={() => setHidden(prev => !prev)}>
                {hidden ? <EyeNoneIcon/> : <EyeOpenIcon/>}
            </Text>
        </TextField.Slot>
    </TextField.Root>
    )
}

export default PasswordInput

