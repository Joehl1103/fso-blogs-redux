import { useState } from "react";
import PasswordInput from "../Util/PasswordInput";
import { useDispatch } from "react-redux";
import store from "../../store.js";
import { loginAndSetLoggedinUser } from '../../reducers/loggedinUserSlice.js'
import { setTimeoutForLogout } from "../../utils/helper.js";
import { useNavigate } from 'react-router'
import DemoCredentials from "./DemoCredentials"
import Notification from "../Util/Notification.jsx";
import { Box, Button, Text, TextField, Flex, Grid } from "@radix-ui/themes"
import styles from "./index.module.css"
import Home from "../Home/index.jsx";

const LoginForm = () => {
    const dispatch = /** @type {typeof store.dispatch} */ (useDispatch())
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    const [errorMessage,setErrorMessage] = useState("")

    const handleLogin = async (event) => {
        event.preventDefault();
        setIsLoading(true)
        try {
            await dispatch(loginAndSetLoggedinUser(username, password))
            setTimeoutForLogout()
            navigate('/home')
        } catch (e) {
            if(/401/.test(e.message) || /404/.test(e.message)){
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
        <Flex 
            direction="column"
            align="center" 
            justify="center"
            width="100%"
            flexGrow="1"
            gap="2"
        >
            {errorMessage.length > 0 ? <Notification errorMessage={errorMessage}/> : null}
            <Home/>
            <Box>
                <Box>Hi there! Welcome to my app! Please log-in:</Box>
            </Box>
            <form data-testid="login-form" onSubmit={handleLogin}>
                <Flex direction="column" align="center" gap="2">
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
                    <Button type="submit" data-testid="login-button" disabled={isLoading}>
                        {isLoading ? 'Loading...' : 'login'}
                    </Button>
                </Flex>
            </form>
            <DemoCredentials/>
        </Flex>
    );
};

export default LoginForm;
