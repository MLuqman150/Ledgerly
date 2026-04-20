# Design System Strategy: The Precision Architect

## 1. Overview & Creative North Star
This design system is built upon the **"Precision Architect"** North Star. In the world of high-end fintech, trust is not built through density, but through clarity and restraint. We reject the "dashboard fatigue" common in traditional banking. Instead, we embrace an editorial layout—treating financial data as a high-value narrative.

The system breaks the "template" look by utilizing intentional asymmetry, where large typographic displays (`display-lg`) are balanced against expansive, quiet voids of whitespace. We do not use lines to separate ideas; we use distance and tonal shifts to define them. This is a living canvas where data feels curated, not just displayed.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a sophisticated grayscale, punctuated by a surgical use of Emerald (`secondary`) and Blue (`tertiary`).

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. 
Boundaries must be defined solely through:
*   **Tonal Transitions:** Moving from `surface` to `surface-container-low`.
*   **Negative Space:** Using the spacing scale to create distinct "islands" of information.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine, heavy-stock paper.
*   **The Base:** `background` (#f7f9fb).
*   **The Content Layer:** `surface-container-low` (#f0f4f7).
*   **The Focal Point:** `surface-container-lowest` (#ffffff) for high-priority cards.
*   **Depth Strategy:** An inner container should always be at least one "step" removed in tone from its parent to create a sense of natural nesting without the need for structural lines.

### The "Glass & Gradient" Rule
To elevate the experience beyond "flat," use Glassmorphism for floating navigation and modal overlays. Use `surface-bright` at 70% opacity with a `20px` backdrop blur. 
*   **Signature Textures:** Main CTAs should not be flat. Apply a subtle linear gradient from `primary` (#565e74) to `primary_dim` (#4a5268) at a 145-degree angle to provide a metallic, premium sheen.

---

## 3. Typography: The Editorial Voice
We utilize a dual-typeface system to balance authority with utility.

*   **The Authority (Manrope):** Used for `display` and `headline` scales. This is our "Editorial" voice. It should be used sparingly to call out key figures or section starts.
*   **The Utility (Inter):** Used for `title`, `body`, and `label` scales. Inter provides the technical legibility required for complex financial data.

**Hierarchy Strategy:**
*   **Hyper-Contrast:** Pair a `headline-lg` (Manrope, Bold) with a `label-md` (Inter, Muted) using `on_surface_variant` (#566166). This creates a sophisticated, "Apple-esque" hierarchy that guides the eye instantly to the most important data.
*   **Micro-Labels:** All `label-sm` elements should be uppercase with +0.05em tracking to ensure they feel like intentional metadata rather than secondary noise.

---

## 4. Elevation & Depth
Depth is a functional tool, not a decoration. We convey hierarchy through **Tonal Layering**.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural lift that mimics natural light hitting a raised surface.
*   **Ambient Shadows:** When an element must "float" (e.g., a primary action modal), use a shadow with a blur of `40px`, an offset of `y: 12`, and a 6% opacity. Use a tint of `surface_tint` (#565e74) for the shadow color rather than black to maintain a soft, ambient glow.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility in input fields, use `outline_variant` (#a9b4b9) at **15% opacity**. High-contrast, 100% opaque borders are strictly forbidden.

---

## 5. Components

### Buttons
*   **Primary:** Uses the `primary` token with the "Signature Texture" gradient. Large roundedness (`lg`: 1rem). 
*   **Secondary:** `surface-container-highest` background with `on_surface` text. No border.
*   **Tertiary:** Transparent background, `primary` text. Use for low-emphasis actions like "Cancel" or "Learn More."

### Input Fields
*   **Styling:** Background of `surface-container-low`. No border. Transition to a 1px `ghost border` using `secondary` (Emerald) only on focus.
*   **Labels:** Always use `label-md` in `on_surface_variant`, positioned above the field with generous padding.

### Cards & Lists
*   **The "No Divider" Mandate:** Lists must never use horizontal lines. Separate list items using 12px of vertical white space and a very subtle hover state using `surface-container-high`.
*   **Fintech Specialty: The "Value Card":** Use `surface-container-lowest` with a `lg` corner radius. The primary currency value should be `headline-lg`, while the trend indicator (e.g., +2.5%) uses a `secondary_container` (Emerald) background chip with `on_secondary_container` text.

### Chips
*   **Filter Chips:** Use `surface-container-low` with `md` (0.75rem) corners. When active, transition to `primary` with `on_primary` text.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use extreme whitespace (48px+) between major content blocks to create a premium, editorial feel.
*   **Do** use `secondary` (Emerald) for "Success" and `error` for "Alerts," but keep the containers at low saturation (`secondary_container`) to avoid a "loud" UI.
*   **Do** align all text to a strict baseline grid to maintain the "Precision" aspect of the North Star.

### Don’t
*   **Don’t** use pure black (#000000) for text. Use `on_surface` (#2a3439) to maintain a softer, higher-end look.
*   **Don’t** use standard shadows. If a component looks like it "pops" too much, increase the blur and decrease the opacity.
*   **Don’t** crowd the corners. With `lg` (1rem) roundedness, ensure internal padding is at least `1.5rem` (24px) so content doesn't get clipped visually.
