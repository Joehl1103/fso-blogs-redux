import { useState } from "react";
import PasswordInput from "./PasswordInput";
import { setNotificationAndTimeout } from "../../reducers/notificationSlice";
import { useDispatch } from "react-redux";
import { loginAndSetLoggedinUser } from '../../reducers/loggedinUserSlice.js'
import { setTimeoutForLogout } from "../../utils/helper.js";
import { useNavigate } from 'react-router'
import NotificationDisplay from "./../NotificationDisplay.jsx";
import DemoCredentials from "./DemoCredentials"
import { Box, Button, Text, TextField, Flex } from "@radix-ui/themes"

const LoginForm = () => {
    const dispatch = useDispatch()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async (event) => {
        event.preventDefault();
        setIsLoading(true)
        try {
            await dispatch(loginAndSetLoggedinUser(username, password))
            setTimeoutForLogout()
            navigate('/blogs')
        } catch (e) {
            console.error('Login failed:', e)
            dispatch(setNotificationAndTimeout("error", "wrong username or password", 5000))
        } finally {
            setIsLoading(false)
        }
    }

    const comboBoxStyles = {
        display: "flex",
        flexDirection: "row",
        gap: "0.5em",
        alignItems: "end"

    }
    return (
        <Flex direction="column" align="center" justify="center">
            <Box>
                <Box>Hi there! Welcome to my app! Please log-in:</Box>
            </Box>
            <NotificationDisplay/>
            <form data-testid="login-form" onSubmit={handleLogin}>
                <Box>
                    <Flex style={comboBoxStyles} data-testid="username">
                        <Text as="label" data-testid="username-label">Username:</Text>
                        <TextField.Root
                            data-testid="username-input"
                            type="text"
                            value={username}
                            name="Username"
                            placeholder="username"
                            onChange={({ target }) => setUsername(target.value)}
                        />
                    </Flex>
                    <Flex style={comboBoxStyles}>
                        <PasswordInput
                            data-testid="password"
                            password={password}
                            setPassword={setPassword} />
                    </Flex>
                </Box>
                <Button type="submit" data-testid="login-button" disabled={isLoading}>
                    {isLoading ? 'Loading...' : 'login'}
                </Button>
            </form>
            <DemoCredentials/>
        </Flex>
    );
};

export default LoginForm;
