## 2024-05-24 - Focus Visibility using Utility Classes
**Learning:** Adding accessible focus states to interactive UI elements that lack them is critical for keyboard navigation. Using existing Tailwind utility classes (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`, `focus-visible:ring-{color}`) provides an immediate, semantic way to introduce focus visibility without creating custom CSS overrides, keeping the styling tightly coupled to the component architecture.
**Action:** When working in codebases that utilize Tailwind CSS, always prioritize `focus-visible` utility classes for accessible focus styling on interactive elements (buttons, links) rather than relying on custom CSS styles.
## 2026-06-05 - Add Skip Link Targeting
**Learning:** The `index.html` contains multiple links pointing to `#inicio` (e.g., navigation menu and skip link). Playwright scripts targeting `a[href="#inicio"]` will fail due to strict mode violations if  or a more specific selector is not used.
**Action:** When writing Playwright verification scripts targeting common hrefs like `#inicio`, use  or be more specific with selectors to target the intended element successfully.
## 2026-06-05 - Add Skip Link Targeting
**Learning:** The index.html contains multiple links pointing to #inicio (e.g., navigation menu and skip link). Playwright scripts targeting 'a[href="#inicio"]' will fail due to strict mode violations if first is not used.
**Action:** When writing Playwright verification scripts targeting common hrefs like #inicio, use first or be more specific with selectors to target the intended element successfully.
