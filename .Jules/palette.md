## 2024-05-24 - Focus Visibility using Utility Classes
**Learning:** Adding accessible focus states to interactive UI elements that lack them is critical for keyboard navigation. Using existing Tailwind utility classes (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`, `focus-visible:ring-{color}`) provides an immediate, semantic way to introduce focus visibility without creating custom CSS overrides, keeping the styling tightly coupled to the component architecture.
**Action:** When working in codebases that utilize Tailwind CSS, always prioritize `focus-visible` utility classes for accessible focus styling on interactive elements (buttons, links) rather than relying on custom CSS styles.

## 2024-06-08 - Skip to Content Links
**Learning:** Implementing a 'Skip to main content' link is an essential accessibility feature for single-page applications with heavy navigation, allowing keyboard and screen-reader users to bypass repetitive elements. Using existing Tailwind utility classes (`sr-only focus:not-sr-only focus:absolute...`) provides a clean, native way to implement focus visibility without adding custom CSS.
**Action:** When working on sites with persistent navigation headers, always check for and add a visually hidden 'Skip to main content' link as the first focusable element in the `<body>`, styled to become visible on focus.
