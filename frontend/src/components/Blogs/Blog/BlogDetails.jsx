import { faThumbsUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Box, Flex, Heading, IconButton, Link as ThemeLink, Text } from "@radix-ui/themes"
import { Link } from "react-router-dom"
import { TrashIconButton } from "../../Util/icons"

function BlogDetails({
    blog,
    blogUserIsLoggedInUser,
    blogUser,
    handleBlogDelete,
    handleLike,
}){
    return (
        <Box>
            <Box>
                <Flex gap="2" justify="center" align="center" mt="5" mb="3">
                    <Heading as="h3" align="center" data-testid={blog.id + "-blog-title"}>{blog.title}</Heading>
                    <Box>
                            {blogUserIsLoggedInUser ? (
                                <TrashIconButton data-testid="delete-button" onClick={() => handleBlogDelete(blog.id, blog.title, blog.author)} />
                            ) : null}
                    </Box>
                </Flex>
                <Box>
                    <Box><Text as="span">Author: <Link to={`/users/${blogUser._id}`}>{blogUser.username}</Link></Text></Box>
                    <Box>Url: <ThemeLink href={blog.url}>{blog.url}</ThemeLink></Box>
                    <Flex gap="2" align="center">
                        <Text>Likes: {blog.likes}</Text>
                        <IconButton variant="ghost" size="1" data-testid={"like-button"} onClick={() => handleLike(blog)}>
                            <FontAwesomeIcon icon={faThumbsUp}/>
                        </IconButton>
                    </Flex>
                    
                </Box>
            </Box>
        </Box>
    )
}

export default BlogDetails
