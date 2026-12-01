import { useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { logoutAndClearLoggedinUser } from '../reducers/loggedinUserSlice'
import { AlertDialog, Box, Button, Flex, Grid, IconButton, Strong, TabNav, Text } from "@radix-ui/themes"
import { SunIcon, MoonIcon, ExitIcon, Cross2Icon, EnterIcon } from "@radix-ui/react-icons"
import { CheckIconButton, Cross2IconButton } from "./Util/icons"
import AlertDialogTemplate from './Util/AlertDialogTemplate'
import { NAV_MODE } from '../App'
import LoginForm from './Login/LoginForm'

const Nav = ({ mode, loggedinUser, appearance, setAppearance }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logoutAndClearLoggedinUser())
        navigate('/login')
    }

    function handleToggle(){
        setAppearance(prev => prev === 'light' ? 'dark' : 'light')
    }

    function Logout(){
        return (
            <AlertDialogTemplate button={<IconButton data-testid="logout-button" size="1" ><ExitIcon/></IconButton>}>
                <Flex gap="3" justify="center" data-testid="logout-screen">
                    <AlertDialog.Description>
                        "Are you sure that you want to logout?"
                    </AlertDialog.Description>
                    <AlertDialog.Cancel size="1" color="gray">
                        <Cross2IconButton/>
                    </AlertDialog.Cancel>
                    <AlertDialog.Action size="1" color="red">
                        <CheckIconButton onClick={handleLogout}/>
                    </AlertDialog.Action>
                </Flex>
        </AlertDialogTemplate>
        )
    }

    function LogIn(){
        return (
            <AlertDialogTemplate button={<IconButton data-testid="login-button" size="1"><EnterIcon/></IconButton>}>
                    <LoginForm/>
            </AlertDialogTemplate>
        )
    }

    const NAV_LINKS = [
        { label: "Home", to: "/home", section: "/home", testId: "home" },
        { label: "Blogs", to: "/blogs", section: "/blogs", testId: "blogs" },
        { label: "Users", to: "/users", section: "/users", testId: "users" },
    ]

    function inSection(pathname, section){
        return pathname === section || pathname.startsWith(`${section}/`)
    }

    const { pathname } = useLocation()
    const links = NAV_LINKS.filter((link) => !inSection(pathname,link.section))

    return (
        <Grid columns="minmax(0,1fr) auto minmax(0,1fr)" align="start">
            <Box>
                {appearance === "light" 
                    ? <Button size="1" onClick={handleToggle}><MoonIcon/></Button>
                    : <Button size="1" onClick={handleToggle}><SunIcon/></Button>
                }
            </Box>
            <Flex direction="column" align="center">
                <Text as="h2" align="center">Redux Blog Listing</Text>
                {mode === NAV_MODE.LOG_IN &&
                    <Box display="contents">
                        <TabNav.Root size="1">
                            {
                                links.map(link => {
                                    return (
                                        <TabNav.Link key={link.to} data-testid={link.testId} asChild>
                                            <Link to={link.to}>{link.label}</Link>
                                        </TabNav.Link>
                                    )
                                })
                            }
                        </TabNav.Root>
                        
                    </Box>
                }
                {}
            </Flex>
            {mode === NAV_MODE.LOG_OUT
                ? <Flex justify="end" >
                    <LogIn/>
                  </Flex>
                : <Flex gap="2" align="center" justify="end">
                    <Text size="1">Logged in as <Strong>{loggedinUser.username}</Strong></Text>
                    <Logout/>
                  </Flex>
            }
        </Grid>
    )
}

export default Nav
