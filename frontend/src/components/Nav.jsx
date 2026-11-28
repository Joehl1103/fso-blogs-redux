import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { ImMenu } from 'react-icons/im'
import { Link, useNavigate } from 'react-router-dom'
import { logoutAndClearLoggedinUser } from '../reducers/loggedinUserSlice'
import { Box, Button, Strong, TabNav } from "@radix-ui/themes"
import { SunIcon, MoonIcon } from "@radix-ui/react-icons"


const Nav = ({ mode, loggedinUser, appearance, setAppearance }) => {
    const [navVisibility,setNavVisibility] = useState(true)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        if (window.confirm("Are you sure that you want to logout?")) {
            dispatch(logoutAndClearLoggedinUser())
            navigate('/login')
        }
    }

    function handleToggle(){
        setAppearance(appearance === 'light' ? 'dark' : 'light')
    }

    const handleNavVisibility = () => {
        setNavVisibility(!navVisibility)
    }

    const navStyle = {
        padding: 0,
        margin: 0
    }

    return (
        <>
            <Box>
                <Box style={navStyle}>
                    {appearance === "light" ? <Button size="1" onClick={handleToggle}><SunIcon/></Button> : <Button size="1" onClick={handleToggle}><MoonIcon/></Button>}
                </Box>
                {mode === "loggedIn" &&
                    <Box style={navStyle}>
                        <Box>
                            <TabNav size="1">
                                <Box onClick={handleNavVisibility}><ImMenu /></Box>
                                {navVisibility ? (
                                    <Box>
                                        <Link to="/blogs">Blogs</Link>
                                        <Link to="/users">Users</Link>
                                    </Box>
                                ) : (
                                        <Box>Menu</Box>
                                    )}
                            </TabNav>
                        </Box>
                        <Box>
                            Logged in as <Strong>{loggedinUser.username}</Strong>{" "}
                        </Box>
                        <Box>
                            <Button onClick={handleLogout}>logout</Button>
                        </Box>
                    </Box>
                }
            </Box>
        </>
    )
}

export default Nav
