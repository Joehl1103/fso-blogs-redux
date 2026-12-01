function AlertDialogTemplate({button, children}){
 return (
    <AlertDialog.Root>
        <AlertDialog.Trigger>
            <IconButton size="1" >{button}</IconButton>
        </AlertDialog.Trigger>
        <AlertDialog.Content>
            <Flex gap="3" justify="center">
               {children} 
            </Flex>
        </AlertDialog.Content>
    </AlertDialog.Root>
 )
}

export default AlertDialogTemplate
