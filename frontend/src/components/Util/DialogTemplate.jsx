import { Dialog } from "radix-ui"
import { IconButton, Theme } from "@radix-ui/themes"
import { PlusCircledIcon } from "@radix-ui/react-icons"
import Notification from "./Notification"
import styles from "../Blogs/BlogForm/BlogForm.module.css"
 function DialogTemplate({
    open,
    setOpen,
    error,
    children
 }){
        return (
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
                            {children}
                        </Theme>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        )
    }


 export default DialogTemplate
