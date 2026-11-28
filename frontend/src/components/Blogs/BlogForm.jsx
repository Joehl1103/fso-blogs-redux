import { setTitle, setAuthor, setUrl, setAllThreeToBlank } from '../../reducers/blogInfoSlice.js'
import { addBlog } from '../../reducers/blogSlice.js'
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Heading, Text, TextField } from "@radix-ui/themes"

const BlogForm = () => {
    const { title, author, url } = useSelector(state => state.blogInfo)
    const dispatch = useDispatch();

    const token = useSelector(state => state.token)

    const handleSubmit = (event) => {
        event.preventDefault()
        const blogInfo = {
            title: title,
            author: author,
            url: url,
            likes: 0,
            user: null,
        };
        dispatch(addBlog(blogInfo,token))
        dispatch(setAllThreeToBlank())
    }

    return (
        <>
            <Heading as="h2">Add new blog</Heading>
            <form onSubmit={handleSubmit}>
                <Box>
                    <Box>
                        <Text as="label">Title:</Text>
                        <TextField.Root
                            data-testid="title"
                            type="text"
                            name="title"
                            value={title}
                            onChange={({ target }) => dispatch(setTitle(target.value))}
                        />
                    </Box>
                    <Box>
                        <Text as="label">Author:</Text>
                        <TextField.Root
                            data-testid="author"
                            type="text"
                            name="author"
                            value={author}
                            onChange={({ target }) => dispatch(setAuthor(target.value))}
                        />
                    </Box>
                    <Box>
                        <Text as="label">Url:</Text>
                        <TextField.Root
                            data-testid="url"
                            type="text"
                            name="url"
                            value={url}
                            onChange={({ target }) => dispatch(setUrl(target.value))}
                        />
                    </Box>
                </Box>
                <Button data-testid="createBlogButton" type="submit">
                    create new blog
                </Button>
            </form>
        </>
    );
};

export default BlogForm;
