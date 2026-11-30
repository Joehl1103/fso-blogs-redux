import { useState, Fragment } from "react"
import commentsService from "../../../services/commentsService"
import { formatDate } from "./blog.helpers"
import { Box, Button, Card, Em, Flex, Heading, Quote, Separator, Strong, Text } from "@radix-ui/themes"
import { Dialog } from "radix-ui"
import DialogTemplate from "../../Util/DialogTemplate.jsx"
import { Cross2IconButton, TrashIconButton } from "../../Util/icons.jsx"
import CommentForm from "./CommentForm.jsx"
import styles from "./Comments.module.css"
import { DotFilledIcon } from "@radix-ui/react-icons"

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
        <Flex direction="column" mt="5">
            <Box mb="5">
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
            <Flex direction="column" gap="5" align="left" pl="5" data-testid="comments">
                {blogComments && blogComments.length > 0 ? (
                    blogComments.map((c,i) => {
                        console.log('c',c)
                        return (
                            <Fragment key={c.id}>
                                <Card variant="ghost" highContrast={true} className={styles.card} >
                                    <Flex direction="row" gap="3" align="center" className={styles.textAndDelete}>
                                        <Flex align="center" className={styles.dateText}>
                                            <Text weight="light" mb="0">
                                                <Strong>{c.user?.username ?? 'unknown'}</Strong>
                                            </Text>
                                            <DotFilledIcon/>
                                            <Text>{formatDate(new Date(c.date))}</Text>
                                        </Flex>
                                        {c.user?._id === loggedinUser.id && <TrashIconButton className={styles.deleteButton} variant="ghost" onClick={() => handleCommentDelete(c.id)}/>}
                                    </Flex>
                                    <Text wrap="pretty" className={styles.content} size="1">{c.content}</Text>
                                </Card>
                                {i < blogComments.length - 1 && <Separator size="4"/>}
                            </Fragment>
                            )
                    }))
                    : (
                        null)
                }
            </Flex>
        </Flex>
    )
}

export default Comments
