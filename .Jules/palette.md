## 2024-05-24 - Focus Visibility using Utility Classes
**Learning:** Adding accessible focus states to interactive UI elements that lack them is critical for keyboard navigation. Using existing Tailwind utility classes (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`, `focus-visible:ring-{color}`) provides an immediate, semantic way to introduce focus visibility without creating custom CSS overrides, keeping the styling tightly coupled to the component architecture.
**Action:** When working in codebases that utilize Tailwind CSS, always prioritize `focus-visible` utility classes for accessible focus styling on interactive elements (buttons, links) rather than relying on custom CSS styles.
## 2026-06-13 - Adding Skip-to-Content Link
**Learning:** Found a missing essential accessibility pattern in a heavy single-page application.
**Action:** Always include a 'Skip to main content' link with bilingual attributes ('data-es' and 'data-en') pointing to the main content block, and use pure Tailwind utility classes for its visible-on-focus styles.
