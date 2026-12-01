import { useState } from "react"
import { setTimeoutForLogout } from "../../utils/helper.js";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginAndSetLoggedinUser } from '../../reducers/loggedinUserSlice.js'
import styles from "./LoginForm.module.css"
import { Button, Flex, Grid, Heading, Text, TextField } from "@radix-ui/themes";
import PasswordInput from "../Util/PasswordInput.jsx";
import Notification from "../Util/Notification.jsx";
import DemoCredentials from "./DemoCredentials.jsx";

function LoginForm(){
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const dispatch = /** @type {typeof store.dispatch} */ (useDispatch())
    const navigate = useNavigate()
    const [errorMessage,setErrorMessage] = useState("")

    const handleLogin = async (event) => {
        event.preventDefault();
        if(!username || !password){
            setErrorMessage("Please provide login credentials.")
            setTimeout(() => {
                setErrorMessage("")
            },5000)
            return 
        }
        setIsLoading(true)
        try {
            await dispatch(loginAndSetLoggedinUser(username, password))
            setTimeoutForLogout()
            navigate('/home')
        } catch (e) {
            if([401,404].includes(e.response.status)){
                setErrorMessage("Invalid username and password")
            }           
            setTimeout(() => {
                setErrorMessage("")
            },5000)
        } finally {
            setIsLoading(false)
        }
    }

 return (
        <Flex align="center" direction="column">
        {errorMessage.length > 0 ? <Notification errorMessage={errorMessage}/> : null}
        <form data-testid="login-form" onSubmit={handleLogin}>
            <Flex direction="column" align="center" gap="2">
                <Heading has="h1">Login</Heading>
                <Grid columns="max-content 10rem" gap="2" align="center">
                    <Text as="label" data-testid="username-label">Username:</Text>
                    <TextField.Root
                        data-testid="username-input"
                        type="text"
                        value={username}
                        name="Username"
                        placeholder="username"
                        onChange={({ target }) => setUsername(target.value)}
                        className={styles.username}
                    />
                    <Text as="label" data-testid="password-label">Password:</Text>
                    <PasswordInput
                        data-testid="password"
                        password={password}
                        setPassword={setPassword} />
                </Grid>
                <Button type="submit" data-testid="confirm-button" disabled={isLoading}>
                    {isLoading ? 'Loading...' : 'login'}
                </Button>
            </Flex>
            <DemoCredentials/>
        </form>
 </Flex>
 )
}

export default LoginForm
