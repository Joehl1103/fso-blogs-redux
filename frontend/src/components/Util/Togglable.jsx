import { useState } from "react";
import { Box, Button, IconButton } from "@radix-ui/themes"

const Togglable = ({ textContent = undefined, buttonLabel, cancelLabel, children }) => {
    const [visible, setVisible] = useState(false);

    // if visible is true then set display to none
    const hideWhenVisible = { display: visible ? "none" : "" };
    // if visible is true then set display to yes
    const showWhenVisible = { display: visible ? "" : "none" };

    const toggleVisibility = () => {
        setVisible(!visible);
    };

    return (
        <Box>
            {textContent ? <Text as="label">{textContent}</Text> : null }
            <Box style={hideWhenVisible}>
                <IconButton
                    size="1"
                    variant="ghost"
                    data-testid="toggle-on-button"
                    onClick={toggleVisibility}
                >
                    {buttonLabel}
                </IconButton>
            </Box>
            <Box className="details" style={showWhenVisible}>
                {children}
                <Button onClick={toggleVisibility}>
                    {cancelLabel}
                </Button>
            </Box>
        </Box>
    );
};

export default Togglable;
