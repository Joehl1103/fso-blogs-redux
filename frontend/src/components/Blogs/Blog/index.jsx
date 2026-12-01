import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from "react-router-dom";
import { deleteBlog, upLike } from "../../../reducers/blogSlice";
import RootRedirect from "../../Routes/RootRedirect";
import { getAllCommentsAndFilterById } from "./blog.helpers.js"
import { Flex, Box, Grid, IconButton } from "@radix-ui/themes"
import { ArrowLeftIcon } from "@radix-ui/react-icons"
import BlogDetails from "./BlogDetails.jsx";
import Comments from "./Comments.jsx";

const Blog = ({
    loggedinUser,
}) => {
    const blogId = useParams().id
    //TODO: replace with a correct error boundary
    if(!blogId){
        throw new Error('No blog id')
    }
    const blogs = useSelector(state => state.blogs)
    const users = useSelector(state => state.users)
    const token = useSelector(state => state.token)

    const [refreshTrigger, setRefreshTrigger] = useState(0)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [blogComments, setBlogComments] = useState([])

    async function reloadComments() {
        try {
            const comments = await getAllCommentsAndFilterById(blogId)
            setBlogComments(comments)
        } catch (e) {
            console.error('Failed to load comments:', e)
            setBlogComments([])
        }
    }

    useEffect(() => {
        if (loggedinUser.token.length === 0) {
            return
        }
        reloadComments()
    }, [blogId, loggedinUser.token, refreshTrigger])

    //TODO: replace this and all others with a loading component
    if(!blogs){
        return <Box>NO BLOGS</Box>
    }
    if (!users || users.length === 0) {
        return <Box>NO USERS</Box>
    }
    
    //TODO: this is shitty; replace with a correct filtering that assumes there may be several blogs
    const blog = blogs.filter(b => b.id === blogId)[0]
    if (!blog) {
        return <Box>NO BLOG WITH ID {blogId}</Box>
    }

    const blogUserId = typeof blog.user === 'string' ? blog.user : blog.user?._id
    const blogUserIsLoggedInUser = blogUserId === loggedinUser.id

    const blogUser = users.find(u => u._id === blog.user._id)

    const handleBlogDelete = async (id, title, author) => {
        if (window.confirm(`Are you sure that you want to delete ${title} by ${author}?`,)) {
            dispatch(deleteBlog(id, token))
            navigate('/blogs')
        }
    }
    async function handleLike(blog) {
        const newBlogObject = {
            ...blog,
            likes: blog.likes + 1,
        }
        try {
        dispatch(upLike(blog.id, newBlogObject, token))
        } catch(e){
            throw new Error(`Unable to handle like: ${e.message}`)
        }
    }

    return (
        <Flex direction="column">
            <Box>
                <IconButton data-testid="back-button" onClick={() => navigate("/blogs")}><ArrowLeftIcon/></IconButton>
            </Box>
            <Box>
                <BlogDetails
                    blog={blog}
                    blogUserIsLoggedInUser={blogUserIsLoggedInUser}
                    blogUser={blogUser}
                    handleBlogDelete={handleBlogDelete}
                    handleLike={handleLike}
                />
            </Box>
            <Box>
                <Comments
                    blogId={blogId}
                    setRefreshTrigger={setRefreshTrigger}
                    token={token}
                    blogComments={blogComments}
                    loggedinUser={loggedinUser}
                    reloadComments={reloadComments}
                />
            </Box>
        </Flex>
    );
};

export default Blog;
