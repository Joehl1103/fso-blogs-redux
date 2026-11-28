import Togglable from "../Util/Togglable";
import DeleteButton from "./DeleteButton";
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from "react-router-dom";
import { deleteBlog, upLike } from "../../reducers/blogSlice";
import { setNotificationAndTimeout } from "../../reducers/notificationSlice";
import RootRedirect from "../route-components/RootRedirect";
import commentsService from '../../services/commentsService'
import { Link } from 'react-router-dom'
import { Box, Button, Em, Heading, Link as ThemeLink, Quote, Separator, Text, TextArea } from "@radix-ui/themes"

const Blog = ({
    loggedinUser,
}) => {
    const blogId = useParams().id
    const blogs = useSelector(state => state.blogs)
    const users = useSelector(state => state.users)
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

    if (!users || users.length === 0 || !blogs) {
        return <Box>...loading</Box>
    }

    const blog = blogs.filter(b => b.id === blogId)[0]
    if (!blog) {
        return <Box>...loading</Box>
    }

    const blogUserId = typeof blog.user === 'string' ? blog.user : blog.user?._id
    const blogUser = blogUserId ? users.find(u => u._id === blogUserId) : undefined

    const handleBlogDelete = async (id, title, author) => {
        if (window.confirm(`Are you sure that you want to delete ${title} by ${author}?`,)) {
            dispatch(deleteBlog(id, token))
            dispatch(setNotificationAndTimeout("deleted", `${title} by ${author} successfully deleted`, 5000))
            navigate('/blogs')
        }
    }

    async function handleLike(blog) {
        const newBlogObject = {
            ...blog,
            likes: blog.likes + 1,
        }
        dispatch(upLike(blog.id, newBlogObject, token))
        dispatch(setNotificationAndTimeout("success", `${blog.title} was just upvoted`, 5000))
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
            dispatch(setNotificationAndTimeout('success','Comment added',5000))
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
            dispatch(setNotificationAndTimeout('success','Comment deleted',5000))
        } catch (e) {
            console.error('Failed to delete comment:', e)
        }
    }

    return (
        <Box>
            <Box>
                <Heading as="h2">Blog</Heading>
                <Box>
                    <Heading as="h3" data-testid="blog-title">{blog.title} by {blog.author}</Heading>
                    <Box>
                        <Box>Author: {blog.author}</Box>
                        <Box>Url: <ThemeLink href={blog.url}>{blog.url}</ThemeLink></Box>
                        <Box>
                            <Box>Likes: {blog.likes}</Box>
                            <Button data-testid={"like-button"} onClick={() => handleLike(blog)}>
                                like
                            </Button>
                        </Box>
                        <Box>
                            <Box>
                                Blog added by{' '}
                                {blogUser ? (
                                    <Text as="span"><Link to={`/users/${blogUser._id}`}>{blogUser.username}</Link></Text>
                                ) : (
                                        <Text as="span">unknown</Text>
                                    )}
                            </Box>
                            <Box>
                                {blogUserId && loggedinUser.id === blogUserId ? (
                                    <DeleteButton blog={blog} handleBlogDelete={handleBlogDelete} />
                                ) : null}
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
            <Box>
                <Box>
                    <Heading as="h2">Comments</Heading>
                    <Togglable buttonLabel="add comment" cancelLabel="close">
                        <form onSubmit={handleCommentSubmit}>
                            <Text as="label">Add comment:</Text><br/>
                            <TextArea value={commentValue} onChange={({ target }) => setCommentValue(target.value)} /><br/>
                            <Button type="submit">submit</Button>
                        </form>
                    </Togglable>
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
        </Box>
    );
};

export default Blog;
