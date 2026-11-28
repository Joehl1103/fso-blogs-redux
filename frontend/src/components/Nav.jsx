import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { ImMenu } from 'react-icons/im'
import { Link, useNavigate } from 'react-router-dom'
import { logoutAndClearLoggedinUser } from '../reducers/loggedinUserSlice'
import { Box, Button, Strong } from "@radix-ui/themes"

const Nav = ({ loggedinUser }) => {
    const [navVisibility,setNavVisibility] = useState(true)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        if (window.confirm("Are you sure that you want to logout?")) {
            dispatch(logoutAndClearLoggedinUser())
            navigate('/login')
        }
    }

    const handleNavVisibility = () => {
        setNavVisibility(!navVisibility)
    }

    return (
        <>
            <Box>
                <Box>
                    <nav>
                        <Box onClick={handleNavVisibility}><ImMenu /></Box>
                        {navVisibility ? (
                            <Box>
                                <Link to="/blogs">Blogs</Link>
                                <Link to="/users">Users</Link>
                            </Box>
                        ) : (
                                <Box>Menu</Box>
                            )}
                    </nav>
                </Box>
                <Box>
                    Logged in as <Strong>{loggedinUser.username}</Strong>{" "}
                </Box>
                <Box>
                    <Button onClick={handleLogout}>logout</Button>
                </Box>
            </Box>
        </>
    )
}

export default Nav
