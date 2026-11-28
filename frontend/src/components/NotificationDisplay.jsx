import { useSelector } from 'react-redux'
import { Box } from "@radix-ui/themes"

const NotificationDisplay = () => {
    const { notificationType, notificationMessage } = useSelector(state => state.notification)
    if (notificationType === "success" || notificationType === 'deleted') {
        return (
            <Box>
                <Box id="notification">
                    {notificationMessage}
                </Box>
            </Box>
        );
    } else if (notificationType === "error") {
        return (
            <Box>
                <Box id="notification">
                    {`error: ${notificationMessage}`}
                </Box>
            </Box>
        );
    }
    return null
};

export default NotificationDisplay;
