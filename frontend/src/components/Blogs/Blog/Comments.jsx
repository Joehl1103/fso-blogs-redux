import { useState } from "react"
import commentsService from "../../../services/commentsService"
import { formatDate } from "./blog.helpers"
import { Box, Button, Em, Flex, Heading, Quote, Separator } from "@radix-ui/themes"
import { Dialog } from "radix-ui"
import DialogTemplate from "../../Util/DialogTemplate.jsx"
import { Cross2IconButton } from "../../Util/icons.jsx"
import CommentForm from "./CommentForm.jsx"

function Comments({
    setRefreshTrigger,
    blogId,
    token,
    blogComments,
    loggedinUser,
    reloadComments,
}){
    const [open, setOpen] = useState(false)
    const [error, setError] = useState("")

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
                    <DialogTemplate
                        open={open}
                        setOpen={setOpen}
                        error={error}
                        dialogTitle="Add new comment"
                        triggerTestId="add-comment"
                        triggerTitle="add a new comment"
                    >
                        <CommentForm
                            setOpen={setOpen}
                            setError={setError}
                            blogId={blogId}
                            token={token}
                            reloadComments={reloadComments}
                        >
                            <Dialog.Close asChild>
                                <Cross2IconButton size="1">Close</Cross2IconButton>
                            </Dialog.Close>
                        </CommentForm>
                    </DialogTemplate>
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
