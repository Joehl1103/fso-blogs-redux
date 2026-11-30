import { useState } from "react"
import { Flex, Grid, Text, TextArea } from "@radix-ui/themes"
import { CheckIconButton } from "../../Util/icons.jsx"
import commentsService from "../../../services/commentsService"

const CommentForm = ({ setOpen, setError, children, blogId, token, reloadComments }) => {
    const [content, setContent] = useState("")

    async function handleSubmit(event) {
        event.preventDefault()
        if (!content) {
            const arr = [[content, "content"]]
            setError(`The following fields are missing from the form: ${arr.map(i => !i[0] ? i[1] : "").join(", ")}`)
            setTimeout(() => {
                setError("")
            }, 5000)
            return
        }
        try {
            const commentObject = {
                content: content,
                date: new Date(),
                blogId: blogId,
            }
            await commentsService.createComment(commentObject, token)
            setContent("")
            await reloadComments()
            setOpen(prev => !prev)
        } catch (e) {
            setError(e.message)
            setTimeout(() => {
                setError("")
            }, 5000)
        }
    }

    return (
        <form data-testid="comment-form" onSubmit={handleSubmit}>
            <Flex direction="column" gap="2">
                <Grid columns="auto 1fr" gap="5px" justify="center">
                    <Text as="label">Content:</Text>
                    <TextArea
                        data-testid="content"
                        name="content"
                        value={content}
                        onChange={({ target }) => setContent(target.value)}
                    />
                </Grid>
                <Flex gap="2" justify="center">
                    <CheckIconButton onClick={handleSubmit} data-testid="createCommentButton" size="1" />
                    {children}
                </Flex>
            </Flex>
        </form>
    )
}

export default CommentForm
