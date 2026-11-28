import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logoutAndClearLoggedinUser } from '../reducers/loggedinUserSlice'
import { Box, Button, Flex, Grid, IconButton, Strong, TabNav, Text } from "@radix-ui/themes"
import { SunIcon, MoonIcon,ExitIcon } from "@radix-ui/react-icons"
import { NAV_MODE } from '../App'

const Nav = ({ mode, loggedinUser, appearance, setAppearance }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        if (window.confirm("Are you sure that you want to logout?")) {
            dispatch(logoutAndClearLoggedinUser())
            navigate('/login')
        }
    }

    function handleToggle(){
        setAppearance(prev => prev === 'light' ? 'dark' : 'light')
    }

    return (
        <Grid columns="minmax(0,1fr) auto minmax(0,1fr)" Flex direction="row" gap="2">
            <Box>
                {appearance === "light" 
                    ? <Button size="1" onClick={handleToggle}><MoonIcon/></Button>
                    : <Button size="1" onClick={handleToggle}><SunIcon/></Button>
                }
            </Box>
            {mode === NAV_MODE.LOG_IN &&
                <Box display="contents">
                    <TabNav.Root size="1">
                        <TabNav.Link asChild>
                            <Link to="/blogs">Blogs</Link>
                        </TabNav.Link>
                        <TabNav.Link asChild>
                            <Link to="/users">Users</Link>
                        </TabNav.Link>
                    </TabNav.Root>
                    <Flex gap="2" align="center" justify="end">
                        <Text size="1">Logged in as <Strong>{loggedinUser.username}</Strong></Text>
                        <IconButton size="1" onClick={handleLogout}><ExitIcon size="1"/></IconButton>
                    </Flex>
                </Box>
            }
        </Grid>
    )
}

export default Nav
