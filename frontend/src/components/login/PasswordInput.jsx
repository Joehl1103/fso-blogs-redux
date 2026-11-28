import { useState } from "react";
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { Box, Text, TextField } from "@radix-ui/themes"

export default function PasswordInput({ password, setPassword }) {
    const [visible, setVisible] = useState(false);

    return (
        <Box data-testid="password">
            <Box>
                <Text as="label" data-testid="password-label" htmlFor="password">Password:</Text>
                <TextField.Root
                    data-testid="password-input"
                    type={visible ? "text" : "password"}
                    value={password}
                    placeholder="password"
                    id="password"
                    onChange={({ target }) => setPassword(target.value)}
                />
            </Box>
            <Text as="span" onClick={() => setVisible(!visible)}>
                {visible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            </Text>
        </Box>
    );
}
