import { useParams } from "react-router-dom"
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Box, Heading, Flex, Text } from "@radix-ui/themes"
import { ExternalLinkIcon } from "@radix-ui/react-icons"

const User = () => {
    const userId = useParams().id   
    const users = useSelector(state => state.users)
    const blogs = useSelector(state => state.blogs)

    if(!users || !blogs){
        return <>...loading</>
    }

    const user = users.filter(u => u._id === userId)[0]
    const userBlogs = blogs.filter(b => (typeof b.user === 'string' ? b.user : b.user?._id) === userId)
    return (
        <>
            <Heading as="h2">User</Heading>
            <Box>
                <ul>
                    <li><u>Name:</u> {user?.name}</li>
                    <li><u>Username:</u> {user?.username}</li>
                </ul>
            </Box>
            <Heading as="h2">Added blogs</Heading>
            <ul>
                {userBlogs.length === 0 ?
                    (
                        <Box>This user has no blogs to his name</Box>
                    ) : (
                        userBlogs.map(b => (
                            <li key={b.id}><Link to={`/blogs/${b.id}`}><Flex direction="row" align="center" gap="1"><Text>{b.title}</Text><ExternalLinkIcon/></Flex></Link></li>
                        ))
                    )
                }
            </ul>
        </>
    )
}

export default User
