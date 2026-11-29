import BlogForm from "./BlogForm";
import Togglable from "../Util/Togglable";
import { useDispatch, useSelector } from "react-redux";
import { Link } from 'react-router-dom'
import DeleteButton from "./DeleteButton";
import { deleteBlog } from "../../reducers/blogSlice";
import { Box, Flex, Heading, IconButton, Table, Text } from "@radix-ui/themes"
import { TrashIcon } from "@radix-ui/react-icons";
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

    return (
        <Flex data-testid="blog-list" direction="column" gap="2">
            <Heading as="h2" align="center">Blogs</Heading>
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
                                            ? <IconButton 
                                                size="1" 
                                                onClick={() => handleBlogDelete(blog.id,blog.title,blog.author)}
                                                >
                                                <TrashIcon/>
                                              </IconButton>
                                            : null
                                        }
                                        </Table.RowHeaderCell>
                                    </Table.Row>
                                )
                            })
                        }
                    </Table.Body>
                </Table.Root>
            <Box align="center">
                <Togglable buttonLabel="create new blog" cancelLabel="cancel">
                    <BlogForm />
                </Togglable>
            </Box>
        </Flex>

    );
};

export default BlogDisplay;
