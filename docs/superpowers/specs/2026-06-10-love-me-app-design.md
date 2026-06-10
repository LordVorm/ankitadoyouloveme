# Design: "Do You Love Me?" Romantic Web App

**Date:** 2026-06-10  
**Project:** Ankita Love Letter App  
**Scope:** Single-page vanilla web application

---

## Overview

A full-screen romantic web app that asks Ankita one very important question: "Do you love me?" with two buttons (Yes/No). The No button escapes cursor on hover, while Yes triggers a celebratory response with hearts/confetti. Vanilla HTML/CSS/JS, no build step, deployable by opening `index.html` in a browser.

---

## Visual Design

### Layout Structure
- **Full-screen container:** Viewport-filling background with responsive centering
- **Question text:** Centered horizontally, positioned in upper-middle area (approximately 30-40% from top)
- **Button container:** Centered below question, with Yes and No buttons side-by-side with spacing between them

### Color Palette
- **Background:** Deep midnight navy (`#0D0D1A`)
- **Question text:** Soft blush pink (`#FFB3C6`)
- **Button color:** Warm blush/rose tone (specific hex TBD during implementation, should be soft and warm)
- **Hover accent:** Gold glow effect on buttons
- **Heart animation:** Soft pink/white with low opacity (0.3-0.7), varied across instances

### Typography
- **Question:** Playfair Display (Google Fonts), large scale (responsive, 48px+ on desktop, 32px+ on mobile), centered
- **Buttons:** DM Sans (Google Fonts), modern and clean, 16-18px

### Background Animation
- **Floating hearts:** CSS keyframe animation creating ambient, romantic feel
  - Varying sizes: 20px to 60px
  - Varying opacity: 0.3 to 0.7 per instance
  - Multiple animation speeds (4s to 12s per cycle)
  - Gentle upward/sideways drift
  - Continuous loop, low visual noise (should not distract from question/buttons)

### Button Styling

**Both buttons (Yes and No) initially:**
- Pill-shaped (border-radius: 50px)
- Padding: 12-16px horizontal, 10-14px vertical
- DM Sans font, clean appearance
- Smooth transitions (0.2-0.3s)
- Hover state: Gold glow effect (box-shadow or similar)
- Active/press state: Subtle scale-down animation (0.95 scale) with satisfying feel
- Touch targets on mobile: Minimum 44×44px

---

## Interactive Behavior

### Yes Button
- **Click handler:** Triggers celebration
- **Hover state:** Gold glow (same as No)
- **On click:**
  - Celebration animation plays
  - Message changes
  - Both buttons fade and hide
  - Background continues animating

### No Button
- **Initial state:** Identical styling to Yes button
- **Mouseover behavior:**
  - Button moves to random `(x, y)` position within viewport bounds
  - Position accounts for button width and height (stays fully in viewport)
  - Subtle bounce/scale animation on move (e.g., scale 1.0 → 1.05 → 1.0 over 300ms)
  - Button label changes to next message in sequence
  - Can hover multiple times in succession — message continues cycling
  - Message sequence: "No" → "Please no" → "Don't!" → "Noooo…" → cycles back to "No" (infinite loop)
- **Message state reset:** Messages reset to "No" on page reload
- **Constraints:**
  - No `pointer-events: none` — button must remain interactive
  - Must stay within viewport at all times (position: fixed with boundary checks)
  - Button remains technically clickable but practically impossible to click due to movement

### Celebration Animation (on Yes click)
- **Duration:** 2-3 seconds
- **Effect:** Full-screen burst of hearts or confetti particles
  - Multiple particles/hearts spawning from center or distributed across screen
  - Fade out as they rise/drift
  - Can use CSS keyframes or simple JS animation
- **Message update:** Text changes to *"I knew it 🥰"*
- **Button state:** Both buttons fade out and become hidden (visibility: hidden or display: none)
- **Background:** Continues animating gently in background
- **Feel:** Warm, celebratory, not jarring or overwhelming

---

## Technical Architecture

### File Structure
```
/
├── index.html        (single file with inline CSS and JS)
├── style.css         (optional: separate stylesheet)
└── script.js         (optional: separate script)
```

**Implementation approach:** Start with single `index.html` with `<style>` and `<script>` blocks. If file grows, split into separate files.

### HTML Structure
- Single `<body>` with semantic container divs:
  - Main container (full-screen wrapper)
  - Background animation container (for floating hearts)
  - Content area (question text + buttons)
  - Celebration container (for confetti/heart burst animation)

### CSS
- No external frameworks (no Tailwind, Bootstrap, etc.)
- Vanilla CSS with:
  - CSS Grid or Flexbox for layout
  - CSS keyframe animations for floating hearts and celebration
  - CSS transitions for button hover/active states
  - Media queries for responsive design

### JavaScript
- No external libraries (no jQuery, anime.js, confetti.js, etc.)
- Pure vanilla JS for:
  - Button event listeners (mouseover, click)
  - Random position generation for No button escapes
  - Message cycling logic (tracking current index, resetting on page load)
  - Celebration animation triggering
  - DOM manipulation (hiding buttons, updating text)
  - Viewport boundary calculations

### External Resources
- **Google Fonts:** Playfair Display, DM Sans (via `<link>` tag in `<head>`)
- No other external dependencies

---

## Responsive Design

### Mobile Considerations
- **Viewport handling:** Responsive units (%, viewport width/height, rem) instead of fixed pixels
- **Button sizing:** Minimum 44×44px touch targets
- **Question text:** Scales down appropriately on small screens (32px+ minimum)
- **Layout:** Single-column, centered layout works on all widths
- **No button escape:** Works identically on mobile (moves within mobile viewport bounds)
- **Celebration:** Scales appropriately on smaller screens

### Breakpoints
- **Desktop:** 1024px+
- **Tablet:** 768px to 1023px
- **Mobile:** Below 768px

At each breakpoint, ensure:
- Text remains readable
- Buttons remain easily clickable/tappable
- Layout feels balanced and not cramped

---

## Success Criteria

✓ Question is clearly visible and reads as romantic, not mechanical  
✓ No button reliably escapes on every hover without lag  
✓ No button message cycles continuously with each hover  
✓ Yes button click produces satisfying celebratory response  
✓ All animations are smooth and polished (no janky movements)  
✓ App is fully responsive and works on mobile (tested at 375px+)  
✓ No external dependencies beyond Google Fonts  
✓ Single HTML file deployable (or easily split into 3 files)  
✓ No `pointer-events: none` on No button  
✓ No button stays fully in viewport at all times  

---

## Notes

- This is a personal, intimate app — polish and attention to detail matter more than feature completeness
- The aesthetic should feel like a genuine love letter, playful but sincere
- All animations should feel intentional and smooth, nothing jerky or over-the-top
- Mobile experience is equally important as desktop
