import { useState, useEffect } from "react"
import {  CheckIcon, ExclamationTriangleIcon } from "@radix-ui/react-icons"
import { faDev } from "@fortawesome/free-brands-svg-icons"  
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Callout, Card, Text, Flex, Switch, IconButton } from "@radix-ui/themes"
import PasswordInput from "./../Util/PasswordInput";

const DemoCredentials = () => {
    const [enabled,setEnabled] = useState(false)
    const [demoCredentialHeader,setDemoCredentialHeader] = useState()
    const [demoCredUsername, setDemoCredUsername] = useState()
    const [demoCredPassword,setDemoCredPassword] = useState()
    const [devPw,setDevPw] = useState("")
    const [devPwOk,setDevPwOk] = useState(false)
    const [errorMessage,setErrorMessage] = useState("")

    const content = {
        prod: {
            demoCredentialHeader: "Demo credentials dev:",
            username: "genericuser",
            password: "Generic1!"
        },
        dev: {
            demoCredentialHeader: "Demo credentials:",
            username: import.meta.VITE_DC_DEV_UN,
            password: import.meta.VITE_DC_DEV_PW
        }
    }

    function setContent(content){
        setDemoCredentialHeader(content.demoCredentialHeader)
        setDemoCredUsername(content.username)
        setDemoCredPassword(content.password)
    }

    function handleDevPwCheck(){
        console.log('devPw',devPw)
        if(devPw === import.meta.env.VITE_DC_DEV_ACCESS_PW){
            setDevPwOk(true)
            console.log(devPwOk)
        } else{
            setDevPwOk(false)
            setDevPw("")
            setErrorMessage("Wrong password")
            setTimeout(() => {
                setErrorMessage("")
            },5000)
        }
    }

    function Credentials(){
        return (
            <Flex direction="column" align="center">
                <Text as="p"><Text as="span">Username: </Text><Text as="span">{demoCredUsername}</Text></Text>
                <Text as="p"><Text as="span">Password: </Text><Text as="span">{demoCredPassword}</Text></Text>
            </Flex>
        )
    }

    useEffect(() => {
        !enabled ?
            setContent(content.prod) :
            devPwOk ? setContent(content.dev) : null
    },[enabled,devPwOk])


    function Notification({errorMessage}){
       return (
            <Callout.Root  mb="0.25rem" size="1" color="red" role="alert">
                <Callout.Icon>
                    <ExclamationTriangleIcon/>
                </Callout.Icon>
                <Callout.Text>
                    {errorMessage}
                </Callout.Text>
            </Callout.Root>
       ) 
    }

    return (
        <Card mt="2rem">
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
                    <Flex direction="column">
                        {errorMessage.length > 0 && <Notification errorMessage={errorMessage}/>}
                        <Flex direction="row" gap="2" align="center" >
                            <PasswordInput password={devPw} setPassword={setDevPw}/>
                            <IconButton size="1" onClick={handleDevPwCheck}><CheckIcon /></IconButton>
                        </Flex>
                            {devPwOk && <Credentials/>}
                    </Flex>
                }
                {!enabled && <Credentials/>}
            </Flex>
        </Card>
    )
}

export default DemoCredentials
