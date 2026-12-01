import { AlertDialog, IconButton } from "@radix-ui/themes"

function AlertDialogTemplate({button,children}){
 return (
    <AlertDialog.Root>
        <AlertDialog.Trigger asChild>
            <IconButton size="1" asChild>{button}</IconButton>
        </AlertDialog.Trigger>
        <AlertDialog.Content>
           {children} 
        </AlertDialog.Content>
    </AlertDialog.Root>
 )
}

export default AlertDialogTemplate
