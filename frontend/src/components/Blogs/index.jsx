import { useState } from "react";
import BlogForm from "./BlogForm";
import Togglable from "../Util/Togglable";
import { useDispatch, useSelector } from "react-redux";
import { Link } from 'react-router-dom'
import { deleteBlog } from "../../reducers/blogSlice";
import { Box, Button, Flex, Heading, IconButton, Table, Text, Theme } from "@radix-ui/themes"
import { Dialog } from "radix-ui"
import { Cross2IconButton, LinkWithIcon, TrashIconButton } from "../Util/icons";
import { PlusCircledIcon, Cross2Icon } from "@radix-ui/react-icons";
import Notification from "../Util/Notification";
// import { faThumbsUp } from "@fortawesome/free-regular-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./index.module.css"


const BlogDisplay = () => {
    const [open,setOpen] = useState(false)
    const [error,setError] = useState("")
    const blogs = useSelector(state => state.blogs)
    const loggedinUser = useSelector(state => state.loggedinUser)
    const token = useSelector(state => state.token)
    const dispatch = useDispatch()

    const handleBlogDelete = async (id, title, author) => {
        if (window.confirm(`Are you sure that you want to delete ${title} by ${author}?`)) {
            dispatch(deleteBlog(id, token))
        }
    }

    function DialogForm(){

    }

    return (
        <Flex data-testid="blog-list" direction="column" gap="2">
            <Flex gap="2" align="center" justify="center">
                <Heading as="h2" >Blogs</Heading>
                <Dialog.Root open={open} onOpenChange={setOpen}>
                    <Dialog.Trigger asChild>
                        <IconButton size="3" variant="ghost" title="add a new blog" data-testid="add-blog"><PlusCircledIcon/></IconButton>
                    </Dialog.Trigger>
                    <Dialog.Portal>
                        <Dialog.Overlay className={styles.overlay}/>
                        <Dialog.Content className={styles.content}>
                            <Theme>
                                <Dialog.Title align="center">Add new blog</Dialog.Title>
                                {error.length > 0 ? <Notification errorMessage={error}/> : null}
                                <Dialog.Description></Dialog.Description>
                                <BlogForm setOpen={setOpen} setError={setError}>
                                    <Dialog.Close asChild>
                                        <Cross2IconButton size="1">Close</Cross2IconButton>
                                    </Dialog.Close>
                                </BlogForm>
                            </Theme>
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
                <Table.Body data-testid="blog-list">
                    {
                        blogs && blogs.map((blog) => {
                            const blogUserId = typeof blog.user === 'string' ? blog.user : blog.user?._id
                            const canDelete = blogUserId && loggedinUser.id === blogUserId
                            return (
                                <Table.Row data-testid={blog.id} key={blog.id} >
                                    <Table.RowHeaderCell>{blog.author}</Table.RowHeaderCell>
                                    <Table.RowHeaderCell ><Link data-testid={blog.id + "-link"} to={"/blogs/" + blog.id}><LinkWithIcon text={blog.title}/></Link></Table.RowHeaderCell>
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
        </Flex>

    );
};

export default BlogDisplay;
