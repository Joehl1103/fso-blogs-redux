import BlogForm from "./BlogForm";
import Togglable from "../Util/Togglable";
import { useDispatch, useSelector } from "react-redux";
import { Link } from 'react-router-dom'
import { deleteBlog } from "../../reducers/blogSlice";
import { Box, Button, Flex, Heading, IconButton, Table, Text } from "@radix-ui/themes"
import { Dialog } from "radix-ui"
import { TrashIconButton } from "../Util/icons";
import { PlusCircledIcon } from "@radix-ui/react-icons";
// import { faThumbsUp } from "@fortawesome/free-regular-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const BlogDisplay = () => {
    const blogs = useSelector(state => state.blogs)
    const token = useSelector(state => state.token)
    const loggedinUser = useSelector(state => state.loggedinUser)
    const dispatch = useDispatch()

    const handleBlogDelete = async (id, title, author) => {
        if (window.confirm(`Are you sure that you want to delete ${title} by ${author}?`)) {
            dispatch(deleteBlog(id, token))
        }
    }

    const overlayStyle = {
        backgrounColor: "var(--bronze-12)",
        position: "fixed",
        inset: "0",
    }

    const contentStyle = {
        backgroundColor: "var(--gray-1)",
        borderRadius: "6px",
        boxShadow: "var(--shadow-6)",
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "90vw",
        maxWidth: "500px",
        maxHeight: "85vh",
        padding: "25px",
        animation: "contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
    }

    return (
        <Flex data-testid="blog-list" direction="column" gap="2">
            <Flex gap="2" align="center" justify="center">
                <Heading as="h2" >Blogs</Heading>
                <Dialog.Root>
                    <Dialog.Trigger asChild>
                        <IconButton size="1" variant="ghost" title="add a new blog" data-testid="add-blog"><PlusCircledIcon/></IconButton>
                    </Dialog.Trigger>
                    <Dialog.Portal>
                        <Dialog.Overlay style={overlayStyle}/>
                        <Dialog.Content style={contentStyle}>
                            <Dialog.Title>Add new blog</Dialog.Title>
                            <Dialog.Description></Dialog.Description>
                            <BlogForm/>
                            <Box>
                                <Dialog.Close asChild>
                                    <Button data-testid="createBlogButton" type="submit">
                                        Save
                                    </Button>
                                </Dialog.Close>
                            </Box>
                            <Dialog.Close asChild>
                                <Button>Close</Button>
                            </Dialog.Close>
                        </Dialog.Content>
                    </Dialog.Portal>
                </Dialog.Root>
            </Flex>
                <Table.Root>
                    <Table.Header>
                       <Table.Row> 
                            <Table.ColumnHeaderCell>Author</Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>Title</Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
                       </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {
                            blogs && blogs.map((blog) => {
                                const blogUserId = typeof blog.user === 'string' ? blog.user : blog.user?._id
                                const canDelete = blogUserId && loggedinUser.id === blogUserId
                                return (
                                    <Table.Row data-testid={blog.id} key={blog.id} >
                                        <Table.RowHeaderCell>{blog.author}</Table.RowHeaderCell>
                                        <Table.RowHeaderCell ><Link data-testid={blog.id + "-link"} to={"/blogs/" + blog.id}>{blog.title}</Link></Table.RowHeaderCell>
                                        <Table.RowHeaderCell>
                                        {
                                            canDelete 
                                            ? <TrashIconButton
                                                onClick={() => handleBlogDelete(blog.id,blog.title,blog.author)}
                                              />
                                            : null
                                        }
                                        </Table.RowHeaderCell>
                                    </Table.Row>
                                )
                            })
                        }
                    </Table.Body>
                </Table.Root>
            {/* <Box align="center"> */}
            {/*     <Togglable buttonLabel="create new blog" cancelLabel="cancel"> */}
            {/*         <BlogForm /> */}
            {/*     </Togglable> */}
            {/* </Box> */}
        </Flex>

    );
};

export default BlogDisplay;
