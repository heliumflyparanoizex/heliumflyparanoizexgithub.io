## 2024-05-24 - Focus Visibility using Utility Classes
**Learning:** Adding accessible focus states to interactive UI elements that lack them is critical for keyboard navigation. Using existing Tailwind utility classes (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`, `focus-visible:ring-{color}`) provides an immediate, semantic way to introduce focus visibility without creating custom CSS overrides, keeping the styling tightly coupled to the component architecture.
**Action:** When working in codebases that utilize Tailwind CSS, always prioritize `focus-visible` utility classes for accessible focus styling on interactive elements (buttons, links) rather than relying on custom CSS styles.

## 2024-05-24 - Skip-to-Content Links in SPA
**Learning:** For single-page applications with heavy top navigation or pre-loaders, a 'skip to main content' link is an essential accessibility requirement to allow keyboard users to bypass repetitive navigation blocks.
**Action:** When implementing a skip link in a Tailwind-based project, use existing utility classes (like `sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[9999]`) to hide it visually by default and reveal it precisely on keyboard focus, ensuring no custom CSS rules are necessary.
