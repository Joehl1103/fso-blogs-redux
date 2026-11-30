import { setTitle, setAuthor, setUrl,} from '../../../reducers/blogInfoSlice.js'
import { useSelector, useDispatch } from 'react-redux';
import { addBlog } from "../../../reducers/blogSlice.js";
import { setAllThreeToBlank } from "../../../reducers/blogInfoSlice.js";
import { Box, Button, Flex, Grid, Heading, Text, TextField } from "@radix-ui/themes"
import styles from "./BlogForm.module.css"
import { CheckIconButton } from '../../Util/icons.jsx';

const BlogForm = ({ setOpen, setError, children }) => {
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
            setError(e.message)
            setTimeout(() => {
                setError("")
            },5000)
        }
    }

    return (
        <form data-testid="blog-form" onSubmit={handleSubmit}>
            <Flex direction="column" gap="2">
            <Grid columns="auto 1fr" gap="5px" justify="center" className={styles.grid}>
                <Text as="label">Title:</Text>
                <TextField.Root
                    data-testid="title"
                    type="text"
                    name="title"
                    value={title}
                    onChange={({ target }) => dispatch(setTitle(target.value))}
                    style={{ width: "100%"}}
                />
<Text as="label">Author:</Text>
                <TextField.Root
                    data-testid="author"
                    type="text"
                    name="author"
                    value={author}
                    onChange={({ target }) => dispatch(setAuthor(target.value))}
                    style={{ width: "100%"}}
                />
<Text as="label">Url:</Text>
                <TextField.Root
                    data-testid="url"
                    type="text"
                    name="url"
                    value={url}
                    onChange={({ target }) => dispatch(setUrl(target.value))}
                    style={{ width: "100%"}}
                />

            </Grid>
            <Flex gap="2" justify="center">
                <CheckIconButton onClick={handleSubmit} data-testid="createBlogButton" size="1"  />
                {children}
            </Flex>
        </Flex>
        </form>
    );
};

export default BlogForm;
