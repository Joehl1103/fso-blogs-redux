import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logoutAndClearLoggedinUser } from '../reducers/loggedinUserSlice'
import { AlertDialog, Box, Button, Flex, Grid, IconButton, Strong, TabNav, Text } from "@radix-ui/themes"
import { SunIcon, MoonIcon, ExitIcon, CheckIcon, Cross2Icon } from "@radix-ui/react-icons"
import { NAV_MODE } from '../App'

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
            <AlertDialog.Root>
                <AlertDialog.Trigger>
                    <IconButton size="1" ><ExitIcon size="1"/></IconButton>
                </AlertDialog.Trigger>
                <AlertDialog.Content>
                    <Flex gap="3" justify="center">
                        <AlertDialog.Description>
                            "Are you sure that you want to logout?"
                        </AlertDialog.Description>
                        <AlertDialog.Cancel color="gray">
                            <IconButton size="1"><Cross2Icon/></IconButton>
                        </AlertDialog.Cancel>
                        <AlertDialog.Action size="1" color="red">
                            <IconButton onClick={handleLogout}><CheckIcon/></IconButton>
                        </AlertDialog.Action>
                    </Flex>
                </AlertDialog.Content>
            </AlertDialog.Root>
        )
    }

    return (
        <Grid columns="minmax(0,1fr) auto minmax(0,1fr)">
            <Box>
                {appearance === "light" 
                    ? <Button size="1" onClick={handleToggle}><MoonIcon/></Button>
                    : <Button size="1" onClick={handleToggle}><SunIcon/></Button>
                }
            </Box>
            {mode === NAV_MODE.LOG_IN &&
                <Box data-testid="nav" display="contents">
                    <TabNav.Root size="1">
                        <TabNav.Link data-testid="home" asChild>
                            <Link to="/">Home</Link>
                        </TabNav.Link>
                        <TabNav.Link data-testid="blogs" asChild>
                            <Link to="/blogs">Blogs</Link>
                        </TabNav.Link>
                        <TabNav.Link data-testid="users" asChild>
                            <Link to="/users">Users</Link>
                        </TabNav.Link>
                    </TabNav.Root>
                    <Flex gap="2" align="center" justify="end">
                        <Text size="1">Logged in as <Strong>{loggedinUser.username}</Strong></Text>
                        <Logout/>
                    </Flex>
                </Box>
            }
        </Grid>
    )
}

export default Nav
