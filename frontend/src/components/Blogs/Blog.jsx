import Togglable from "../Util/Togglable";
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from "react-router-dom";
import { deleteBlog, upLike } from "../../reducers/blogSlice";
import RootRedirect from "../Routes/RootRedirect";
import commentsService from '../../services/commentsService'
import { Link } from 'react-router-dom'
import { Box, Button, Em, Flex, Grid, Heading, Link as ThemeLink, Quote, Separator, Text, TextArea, IconButton } from "@radix-ui/themes"
import { ArrowLeftIcon, PlusCircledIcon } from "@radix-ui/react-icons"
import { TrashIconButton } from "../Util/icons"
import { faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Blog = ({
    loggedinUser,
}) => {
    const blogId = useParams().id
    //TODO: replace with a correct error boundary
    if(!blogId){
        throw new Error('No blog id')
    }
    const blogs = useSelector(state => state.blogs)
    console.log('blogs',blogs)
    const users = useSelector(state => state.users)
    console.log('users',users)
    const token = useSelector(state => state.token)


    const [refreshTrigger, setRefreshTrigger] = useState(0)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [commentValue, setCommentValue] = useState('')
    const [blogComments, setBlogComments] = useState([])

    const getAllCommentsAndFilterById = async (blogId) =>{
        const allComments = await commentsService.getAllComments()
        if (!Array.isArray(allComments) || allComments.length === 0) {
            return []
        }
        return allComments.filter(c => c?.blog?.id === blogId)
    }
    useEffect(() => {
        if (loggedinUser.token.length === 0) {
            return
        }
        getAllCommentsAndFilterById(blogId)
            .then(r => {
                setBlogComments(r)
            })
            .catch((e) => {
                console.error('Failed to load comments:', e)
                setBlogComments([])
            })
    }, [blogId, loggedinUser.token, refreshTrigger])

    if (loggedinUser.token.length === 0) {
        return <RootRedirect loggedinUser={loggedinUser} />
    }
    //TODO: replace this and all others with a loading component
    if(!blogs){
        return <Box>NO BLOGS</Box>
    }
    if (!users || users.length === 0) {
        return <Box>NO USERS</Box>
    }
    
    //TODO: this is shitty; replace with a correct filtering that assumes there may be several blogs
    const blog = blogs.filter(b => b.id === blogId)[0]
    console.log('blog',blog)
    if (!blog) {
        return <Box>NO BLOG WITH ID {blogId}</Box>
    }

    const blogUserId = typeof blog.user === 'string' ? blog.user : blog.user?._id
    console.log('blogUserId',typeof blogUserId)
    console.log('loggedinUser',loggedinUser)
    const blogUserIsLoggedInUser = blogUserId === loggedinUser.id

    const blogUser = users.find(u => u._id === blog.user._id)
    console.log('blogUser',blogUser)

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
        console.log('token',token)
        dispatch(upLike(blog.id, newBlogObject, token))
        } catch(e){
            console.log(e.message)
        }
    }

    const handleCommentSubmit = async (event) => {
        event.preventDefault()
        const commentObject = {
            content: commentValue,
            date: new Date(),
            blogId: blogId
        }
        try {
            await commentsService.createComment(commentObject,token)
            setCommentValue('')
            setRefreshTrigger(prev => prev + 1)
        } catch (e) {
            console.error('Failed to create comment:', e)
        }
    }

    const formatDate = (date) =>{
        const dateInLocale = date.toLocaleString()
        const split = dateInLocale.split(',')
        return `${split[0]} at ${split[1]}`
    }

    const handleCommentDelete = async (commentId) => {
        try{
            await commentsService.deleteComment(commentId,token)
            setRefreshTrigger(prev => prev + 1)
        } catch (e) {
            console.error('Failed to delete comment:', e)
        }
    }

    return (
        <Grid rows="1fr auto 1fr">
            <Box>
                <IconButton data-testid="back-button" onClick={() => navigate("/blogs")}><ArrowLeftIcon/></IconButton>
            </Box>
            <Box>
                <Box>
                    <Flex gap="2" justify="center" align="center">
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
            <Box>
                <Box>
                    <Flex gap="2" align="center">
                    <Heading as="h2">Comments</Heading>
                    <Togglable labelContent={"Add comment:"} buttonLabel={<PlusCircledIcon/>} cancelLabel="close">
                        <form onSubmit={handleCommentSubmit}>
                            <TextArea value={commentValue} onChange={({ target }) => setCommentValue(target.value)} /><br/>
                            <Button type="submit">submit</Button>
                        </form>
                    </Togglable>
                    </Flex>
                </Box>
                <Box>
                    {blogComments && blogComments.length > 0 ? (
                        blogComments.map(c => {
                            return (
                                <Box key={c.id}>
                                    <Separator/>
                                    <Box><Quote>{c.content}</Quote></Box>
                                    <Box><Em>on {formatDate(new Date(c.date))} by {c.user?.username ?? 'unknown'}</Em>
                                        {c.user?._id === loggedinUser.id &&
                                            <Button onClick={() => handleCommentDelete(c.id)}>
                                                delete
                                            </Button>}
                                    </Box>
                                </Box>
                            )
                        }))
                        : (
                            null)}
                </Box>
            </Box>
        </Grid>
    );
};

export default Blog;
