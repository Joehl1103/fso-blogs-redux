import { setTitle, setAuthor, setUrl,} from '../../reducers/blogInfoSlice.js'
import { useSelector, useDispatch } from 'react-redux';
import { addBlog } from "../../reducers/blogSlice";
import { setAllThreeToBlank } from "../../reducers/blogInfoSlice";
import { Box, Button, Heading, Text, TextField } from "@radix-ui/themes"

const BlogForm = ({ setOpen, setError }) => {
    const dispatch = useDispatch();
    const { title, author, url } = useSelector(state => state.blogInfo)
    const token = useSelector(state => state.token)
    async function handleSubmit(event){
        event.preventDefault()
        if(!title || !author || !url){
            const arr = [[title,'title'],[author,"author"],[url,"url"]]
            setError(`The following fields are missing from the form: ${arr.map(i => !i[0] ? i[1] : "").join(", ")}`)
            setTimeout(() => {
                setError("")
            },5000)
            return
        }
        try {
            const blogInfo = {
                title: title,
                author: author,
                url: url,
                likes: 0,
                user: null,
            };
            await dispatch(addBlog(blogInfo,token))
            await dispatch(setAllThreeToBlank())
            setOpen(prev => !prev)
        } catch (e){
            console.log('e',e)
            setError(e.message)
            setTimeout(() => {
                setError("")
            },5000)
        }
    }
    

    return (
        <form data-testid="blog-form" onSubmit={handleSubmit}>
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
            <Button onClick={handleSubmit} data-testid="createBlogButton" type="submit">
                Save
            </Button>
        </form>
    );
};

export default BlogForm;
