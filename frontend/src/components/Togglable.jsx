import { useState } from "react";
import { Box, Button } from "@radix-ui/themes"

const Togglable = ({ buttonLabel, cancelLabel, children }) => {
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
            <Box style={hideWhenVisible}>
                <Button
                    data-testid="toggle-on-button"
                    onClick={toggleVisibility}
                >
                    {buttonLabel}
                </Button>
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
