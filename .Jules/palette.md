## 2024-05-24 - Focus Visibility using Utility Classes
**Learning:** Adding accessible focus states to interactive UI elements that lack them is critical for keyboard navigation. Using existing Tailwind utility classes (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`, `focus-visible:ring-{color}`) provides an immediate, semantic way to introduce focus visibility without creating custom CSS overrides, keeping the styling tightly coupled to the component architecture.
**Action:** When working in codebases that utilize Tailwind CSS, always prioritize `focus-visible` utility classes for accessible focus styling on interactive elements (buttons, links) rather than relying on custom CSS styles.

## 2024-06-04 - Skip-to-content links for SPAs
**Learning:** Single-page applications with heavy top navigation can trap keyboard users. Implementing a 'Skip to main content' link as the first focusable element using Tailwind utilities (`sr-only focus:not-sr-only`) is a critical, zero-custom-CSS way to drastically improve keyboard navigation.
**Action:** Always verify the presence of a skip link in heavily structured SPAs and utilize existing utility classes for focus states rather than custom CSS.
