

# Fix: Sections Not Visible + Major Visual Upgrade

## Problems Found

1. **Sections invisible below hero** — The `useScrollReveal` hook returns one ref but it's assigned to TWO elements in every section component (the `<section>` and the inner `<div>`). The ref only attaches to the last element (inner div). The observer watches the inner div and adds `visible` to it. While this should technically work, there's a race condition — the IntersectionObserver fires before the component fully mounts in some cases. Additionally, the `section-fade` CSS uses `opacity: 0` as default, so if the observer never fires, sections stay invisible forever.

2. **Console errors** — `ContactSection` and `Footer` can't be given refs (they're not wrapped in `forwardRef`), confirming that the ref forwarding in Index.tsx from a previous iteration is leaking warnings.

3. **Minimal animations** — Current site is clean but static. User expected a premium, highly animated portfolio with 3D-like effects.

## Plan

### 1. Fix Section Visibility (Critical)
- Rewrite `useScrollReveal` to use a more robust pattern — each section should manage its own reveal state via a `useState` boolean instead of DOM class manipulation
- Remove the double-ref pattern (assigning same ref to section AND inner div)
- Add fallback: sections should be visible by default and animate IN rather than start hidden

### 2. Delete `App.css`
- Remove the leftover Vite template CSS file (it's not imported but clutters the project)

### 3. Dramatically Upgrade Visual Experience
- **Hero Section**: Add a typing/typewriter effect on the headline, floating code snippet elements, animated gradient border on CTA buttons, and a glowing cursor trail effect
- **Project Cards**: Add animated gradient borders on hover, staggered entrance animations, and a subtle parallax tilt effect on hover (CSS perspective transform)
- **Skills Grid**: Add animated entrance with staggered delays per skill badge, subtle pulse/glow on hover
- **Metrics Strip**: Add counting animation for icons, pulsing glow effects
- **Section Transitions**: Add gradient divider lines between sections with animated glow
- **Background**: Add floating gradient orbs that move slowly across the page (not just in hero)
- **Scroll Progress**: Add a thin gradient progress bar at the top of the page

### 4. Enhanced Animations Throughout
- Staggered card reveals (each card animates in 100ms after the previous)
- Smooth parallax-like scroll effects on background elements
- Hover micro-interactions: scale, glow, border color shift on all interactive elements
- Text gradient animation (slowly shifting gradient on headings)
- Navigation: active section highlighting as user scrolls

### 5. New Components
- **ScrollProgress** — thin animated gradient bar at top showing scroll position
- **FloatingElements** — decorative floating code snippets and geometric shapes in background
- **GlowingDivider** — animated gradient line between sections
- **TypewriterText** — animated typing effect for hero subtitle

### Technical Approach
- Use CSS animations and transforms (GPU-accelerated) for performance
- IntersectionObserver for scroll-triggered reveals (fixed implementation)
- CSS `@keyframes` for continuous background animations
- `transform: perspective()` for card tilt effects
- No heavy 3D libraries needed — CSS transforms achieve the effect

