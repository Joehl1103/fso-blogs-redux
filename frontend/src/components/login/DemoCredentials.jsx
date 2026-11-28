import { useState, useEffect } from "react"
import { EyeOpenIcon, EyeNoneIcon, CheckIcon } from "@radix-ui/react-icons"
import { faDev } from "@fortawesome/free-brands-svg-icons"  
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Text, Flex, Switch, TextField, IconButton } from "@radix-ui/themes"
import styles from "./DemoCredentials.module.css"
import PasswordInput from "./../Util/PasswordInput";

const DemoCredentials = () => {
    const [enabled,setEnabled] = useState(false)
    const [hidden,setHidden] = useState(true)
    const [demoCredentialHeader,setDemoCredentialHeader] = useState()
    const [username, setUsername] = useState()
    const [password,setPassword] = useState()
    const [devPw,setDevPw] = useState()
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

    function handleDevPwCheck(){
        if(devPw === process.env.DC_DEV_PW){
            //
        }
    }

    useEffect(() => {
        !enabled ?
            setContent(content.disabled) :
            setContent(content.enabled)
    },[enabled])

    return (
        <Flex direction="column" align="center" gap="2" data-testid="demo-credentials">
            <Flex gap="2" align="center">
                {enabled ? <FontAwesomeIcon icon={faDev}/> : null}
                <Text as="p">{demoCredentialHeader}</Text>
                <Switch
                    data-testid="dc-dev-toggle"
                    onCheckedChange={() => setEnabled(!enabled)}
                    size="1"
                    variant="soft"
                />
            </Flex>
            {enabled && 
                <Flex direction="row" gap="2" align="center" >
                    <PasswordInput password={devPw} setPassword={setDevPw}/>
                    <IconButton size="1" onClick={handleDevPwCheck}><CheckIcon /></IconButton>
                </Flex>
            }
            <Text as="p"><Text as="span">Username:</Text><Text as="span">{username}</Text></Text>
            <Text as="p"><Text as="span">Password:</Text><Text as="span">{password}</Text></Text>
        </Flex>
    )
}

export default DemoCredentials
