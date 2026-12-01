import { Dialog } from "radix-ui"
import { IconButton, Theme } from "@radix-ui/themes"
import { PlusCircledIcon } from "@radix-ui/react-icons"
import Notification from "./Notification"
import styles from "./DialogTemplate.module.css"
 function DialogTemplate({
    open,
    setOpen,
    error,
    children,
    dialogTitle = "Add new blog",
    triggerTestId = "add-blog",
    triggerTitle = "add a new blog",
 }){
        return (
            <Dialog.Root open={open} onOpenChange={setOpen}>
                <Dialog.Trigger asChild>
                    <IconButton size="3" variant="ghost" title={triggerTitle} data-testid={triggerTestId}><PlusCircledIcon/></IconButton>
                </Dialog.Trigger>
                <Dialog.Portal>
                    <Dialog.Overlay className={styles.overlay}/>
                    <Dialog.Content className={styles.content}>
                        <Theme className={styles.panel}>
                            <Dialog.Title align="center">{dialogTitle}</Dialog.Title>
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
