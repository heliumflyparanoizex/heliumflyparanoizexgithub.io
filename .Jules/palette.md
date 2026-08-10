## 2024-05-24 - Focus Visibility using Utility Classes
**Learning:** Adding accessible focus states to interactive UI elements that lack them is critical for keyboard navigation. Using existing Tailwind utility classes (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`, `focus-visible:ring-{color}`) provides an immediate, semantic way to introduce focus visibility without creating custom CSS overrides, keeping the styling tightly coupled to the component architecture.
**Action:** When working in codebases that utilize Tailwind CSS, always prioritize `focus-visible` utility classes for accessible focus styling on interactive elements (buttons, links) rather than relying on custom CSS styles.
## 2026-08-10 - Add skip-to-content link for better keyboard navigation
**Learning:** Implementing a visually hidden, focusable skip link is critical for SPAs with large navigation menus. Tailwind makes this pattern highly declarative without needing custom CSS.
**Action:** Ensure all heavy-navigation sites include a 'Skip to main content' link directly after the body tag, targeting the main content container and providing bilingual attributes.
