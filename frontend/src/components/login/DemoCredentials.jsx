import { useState, useEffect } from "react"
import { Switch, unstable_PasswordToggleField as PasswordToggleField } from "radix-ui"
import { EyeOpenIcon, EyeNoneIcon } from "@radix-ui/react-icons"
import { faDev } from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Text } from "@radix-ui/themes"


const DemoCredentials = () => {
    const [enabled,setEnabled] = useState(false)
    const [demoCredentialHeader,setDemoCredentialHeader] = useState()
    const [username, setUsername] = useState()
    const [password,setPassword] = useState()
    const content = {
        enabled: {
            demoCredentialHeader: "Demo credentials dev:",
            username: "genericuser",
            password: "Generic1!"
        },
        disabled: {
            demoCredentialHeader: "Demo credentials:",
            username: "genericuser",
            password: "Generic1!"
        }
    }

    function setContent(content){
        setDemoCredentialHeader(content.demoCredentialHeader)
        setUsername(content.username)
        setPassword(content.password)
    }

    useEffect(() => {
        !enabled ?
            setContent(content.disabled) :
            setContent(content.enabled)
    },[enabled])

    return (
        <Box data-testid="demo-credentials">
            <Box>
                {enabled ? <FontAwesomeIcon icon={faDev}/> : null}
                <Text as="p">{demoCredentialHeader}</Text>
                <Switch.Root
                    data-testid="dc-dev-toggle"
                    checked={enabled}
                    onCheckedChange={() => setEnabled(!enabled)}
                >
                    <Switch.Thumb />
                </Switch.Root>
            </Box>
            {enabled &&
                <PasswordToggleField.Root>
                    <Box>
                        <PasswordToggleField.Input />
                        <PasswordToggleField.Toggle>
                            <PasswordToggleField.Icon
                                visible={<EyeOpenIcon/>}
                                hidden={<EyeNoneIcon/>}
                            />
                        </PasswordToggleField.Toggle>
                    </Box>
                </PasswordToggleField.Root>
            }
            <Text as="p"><Text as="span">Username:</Text><Text as="span">{username}</Text></Text>
            <Text as="p"><Text as="span">Password:</Text><Text as="span">{password}</Text></Text>
        </Box>
    )
}

export default DemoCredentials
