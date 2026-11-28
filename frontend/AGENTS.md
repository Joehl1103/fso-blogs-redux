# Frontend agent instructions

This directory is the React app for the Full Stack Open blog-list Redux app.

## Styles

Default to Radix Themes props for layout and appearance. Prefer props such as
`size`, `variant`, `color`, `radius`, `gap`, `align`, `direction`, `justify`,
`width`, and the margin and padding props on components that accept them
(`Box`, `Flex`, `Grid`, `Text`, `Heading`, `Button`, `TextField`).

Use the `style` prop only when no Radix prop can express the rule.
`TextField.Root` does not accept `width`; a CSS length on `style` is the
fallback there. Do not add Tailwind, CSS modules, or rules in `styles.css`
for something a Radix prop already covers.
