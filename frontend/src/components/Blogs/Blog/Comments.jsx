import { useState } from "react"
import commentsService from "../../../services/commentsService"
import { formatDate } from "./blog.helpers"
import { Box, Button, Em, Flex, Heading, Quote, Separator, TextArea } from "@radix-ui/themes"
import { PlusCircledIcon } from "@radix-ui/react-icons"
import Togglable from "../../Util/Togglable.jsx"

function Comments({
    setRefreshTrigger,
    blogId,
    token,
    blogComments,
    loggedinUser
}){
    const [commentValue, setCommentValue] = useState('')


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

    const handleCommentDelete = async (commentId) => {
        try{
            await commentsService.deleteComment(commentId,token)
            setRefreshTrigger(prev => prev + 1)
        } catch (e) {
            console.error('Failed to delete comment:', e)
        }
    }


    return (
        <Flex mt="5">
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
            <Box data-testid="comments">
                {blogComments && blogComments.length > 0 ? (
                    blogComments.map(c => {
                        console.log('c',c)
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
                        null)
                }
            </Box>
        </Flex>
    )
}

export default Comments
