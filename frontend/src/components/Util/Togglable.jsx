import { useState } from "react";
import { Box, Button, IconButton } from "@radix-ui/themes"
import styles from "./Togglable.module.css"

const Togglable = ({ textContent = undefined, buttonLabel, cancelLabel, children }) => {
    const [visible, setVisible] = useState(false);

    const toggleVisibility = () => {
        setVisible(!visible);
    };

    return (
        <Box>
            {textContent ? <Text as="label">{textContent}</Text> : null }
            <Box className={visible ? styles.hidden : undefined}>
                <IconButton
                    size="1"
                    variant="ghost"
                    data-testid="toggle-on-button"
                    onClick={toggleVisibility}
                >
                    {buttonLabel}
                </IconButton>
            </Box>
            <Box className={visible ? "details" : `details ${styles.hidden}`}>
                {children}
                <Button onClick={toggleVisibility}>
                    {cancelLabel}
                </Button>
            </Box>
        </Box>
    );
};

export default Togglable;
