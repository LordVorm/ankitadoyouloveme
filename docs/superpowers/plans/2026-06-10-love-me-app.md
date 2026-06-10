# Do You Love Me? Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page romantic web app that asks Ankita if she loves you, with an unskippable Yes button and an escape No button that cycles through desperate messages.

**Architecture:** Single `index.html` file with inline CSS and JavaScript. No build step, no external libraries beyond Google Fonts. Structure uses semantic HTML, vanilla CSS with keyframe animations, and vanilla JS for button interactions. The No button uses `position: fixed` with random positioning logic to stay within viewport bounds.

**Tech Stack:** Vanilla HTML5, CSS3 (keyframes, Grid/Flexbox), JavaScript (ES6+), Google Fonts (Playfair Display, DM Sans)

---

## File Structure

- **Create:** `index.html` — Single file containing HTML structure, CSS styles (in `<style>` block), and JavaScript logic (in `<script>` block)

---

## Implementation Tasks

### Task 1: Set Up HTML Structure and Google Fonts

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create basic HTML skeleton with Google Fonts**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ankita, Do You Love Me?</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'DM Sans', sans-serif;
            background-color: #0D0D1A;
            width: 100%;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .container {
            text-align: center;
            z-index: 10;
            position: relative;
        }

        .question {
            font-family: 'Playfair Display', serif;
            font-size: 3.5rem;
            color: #FFB3C6;
            margin-bottom: 3rem;
            line-height: 1.2;
        }

        .buttons {
            display: flex;
            gap: 2rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        button {
            font-family: 'DM Sans', sans-serif;
            padding: 1rem 2rem;
            border: none;
            border-radius: 50px;
            background-color: #E8A8C0;
            color: white;
            font-size: 1.1rem;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
        }

        button:hover {
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
            transform: scale(1.05);
        }

        button:active {
            transform: scale(0.95);
        }

        .yes-btn {
            font-weight: 500;
        }

        .no-btn {
            position: fixed;
        }
    </style>
    <script>
        // Placeholder for JavaScript
    </script>
</head>
<body>
    <div class="container">
        <h1 class="question">Ankita, Do you love me?</h1>
        <div class="buttons">
            <button class="yes-btn">Yes</button>
            <button class="no-btn">No</button>
        </div>
    </div>
</body>
</html>
```

- [ ] **Step 2: Save and open in browser to verify structure**

Save the file and open `index.html` in a web browser. Verify:
- ✓ Full-screen dark navy background
- ✓ "Ankita, Do you love me?" displays in pink text, centered
- ✓ Two buttons below question, centered
- ✓ Fonts load correctly (Playfair Display for question, DM Sans for buttons)
- ✓ Buttons have blush color and hover to gold glow

- [ ] **Step 3: Commit structure and fonts**

```bash
git add index.html
git commit -m "feat: add HTML structure with Google Fonts and base styling"
```

---

### Task 2: Add Animated Floating Hearts Background

**Files:**
- Modify: `index.html` — add hearts container and keyframe animation

- [ ] **Step 1: Add hearts HTML and CSS animation**

In the `<style>` block, add before the closing `</style>` tag:

```css
.hearts-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    pointer-events: none;
}

.heart {
    position: absolute;
    font-size: 2rem;
    opacity: 0.4;
    animation: float-up linear infinite;
    user-select: none;
}

.heart:nth-child(1) { left: 10%; font-size: 1.5rem; animation-duration: 6s; animation-delay: 0s; opacity: 0.3; }
.heart:nth-child(2) { left: 20%; font-size: 2.5rem; animation-duration: 8s; animation-delay: 1s; opacity: 0.5; }
.heart:nth-child(3) { left: 30%; font-size: 1.8rem; animation-duration: 10s; animation-delay: 2s; opacity: 0.35; }
.heart:nth-child(4) { left: 40%; font-size: 2.2rem; animation-duration: 7s; animation-delay: 0.5s; opacity: 0.45; }
.heart:nth-child(5) { left: 50%; font-size: 1.6rem; animation-duration: 9s; animation-delay: 1.5s; opacity: 0.4; }
.heart:nth-child(6) { left: 60%; font-size: 2.4rem; animation-duration: 11s; animation-delay: 0s; opacity: 0.5; }
.heart:nth-child(7) { left: 70%; font-size: 1.9rem; animation-duration: 8s; animation-delay: 2.5s; opacity: 0.38; }
.heart:nth-child(8) { left: 80%; font-size: 2.1rem; animation-duration: 12s; animation-delay: 1s; opacity: 0.42; }
.heart:nth-child(9) { left: 90%; font-size: 1.7rem; animation-duration: 9.5s; animation-delay: 3s; opacity: 0.4; }
.heart:nth-child(10) { left: 15%; font-size: 2rem; animation-duration: 10.5s; animation-delay: 0.3s; opacity: 0.45; }

@keyframes float-up {
    0% {
        bottom: -50px;
        opacity: 0;
    }
    10% {
        opacity: 0.4;
    }
    90% {
        opacity: 0.4;
    }
    100% {
        bottom: 100vh;
        opacity: 0;
    }
}
```

Now update the HTML body to add the hearts container before the `.container` div:

```html
<body>
    <div class="hearts-bg" id="heartsBackground"></div>
    <div class="container">
        <h1 class="question">Ankita, Do you love me?</h1>
        <div class="buttons">
            <button class="yes-btn">Yes</button>
            <button class="no-btn">No</button>
        </div>
    </div>
```

In the `<script>` block, add this JavaScript to generate hearts:

```javascript
function createHearts() {
    const container = document.getElementById('heartsBackground');
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        container.appendChild(heart);
    }
}

createHearts();
```

- [ ] **Step 2: Verify hearts animation in browser**

Refresh the page and verify:
- ✓ Floating hearts rise from bottom to top
- ✓ Hearts have varying sizes and speeds
- ✓ Hearts fade in and out smoothly
- ✓ Hearts don't interfere with button/text interaction (pointer-events: none)
- ✓ Animation feels romantic and ambient, not distracting

- [ ] **Step 3: Commit hearts animation**

```bash
git add index.html
git commit -m "feat: add animated floating hearts background"
```

---

### Task 3: Implement Yes Button Click Handler and Celebration Animation

**Files:**
- Modify: `index.html` — add celebration animation CSS and event listener

- [ ] **Step 1: Add celebration animation CSS**

In the `<style>` block, add before closing `</style>`:

```css
.celebration-active .celebration-container {
    display: block !important;
}

.celebration-container {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 100;
    pointer-events: none;
}

.confetti {
    position: absolute;
    width: 10px;
    height: 10px;
    background-color: #FFB3C6;
    pointer-events: none;
}

@keyframes confetti-fall {
    0% {
        transform: translateY(0) rotateZ(0);
        opacity: 1;
    }
    100% {
        transform: translateY(100vh) rotateZ(360deg);
        opacity: 0;
    }
}

.confetti-animate {
    animation: confetti-fall 2.5s ease-out forwards;
}

.success-message {
    display: none;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Playfair Display', serif;
    font-size: 3rem;
    color: #FFB3C6;
    z-index: 110;
    text-align: center;
}

.success-message.show {
    display: block;
    animation: success-appear 0.5s ease-out;
}

@keyframes success-appear {
    0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.8);
    }
    100% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
}
```

Add the celebration container HTML after the hearts container:

```html
    <div class="celebration-container" id="celebrationContainer">
        <div class="success-message" id="successMessage">I knew it 🥰</div>
    </div>
```

- [ ] **Step 2: Update button styles to hide on celebration**

In the `<style>` block, find the `.buttons` rule and add this after it:

```css
.celebration-active .buttons {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.5s ease;
}
```

- [ ] **Step 3: Add Yes button click handler JavaScript**

In the `<script>` block, add this before `createHearts();`:

```javascript
function createConfetti() {
    const container = document.getElementById('celebrationContainer');
    const colors = ['#FFB3C6', '#FFD700', '#FFE4E1', '#F08080'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.backgroundColor = randomColor;
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        container.appendChild(confetti);
        
        confetti.classList.add('confetti-animate');
        
        setTimeout(() => confetti.remove(), 2500);
    }
}

function celebrateYes() {
    document.body.classList.add('celebration-active');
    createConfetti();
    document.getElementById('successMessage').classList.add('show');
}

document.querySelector('.yes-btn').addEventListener('click', celebrateYes);
```

- [ ] **Step 4: Test Yes button in browser**

Click the Yes button and verify:
- ✓ Confetti burst animates from top to bottom with rotation
- ✓ Success message "I knew it 🥰" appears centered
- ✓ Buttons fade out and become unclickable
- ✓ Hearts continue animating in background
- ✓ Animation duration is smooth (2-3 seconds)

- [ ] **Step 5: Commit Yes button celebration**

```bash
git add index.html
git commit -m "feat: add Yes button click handler with confetti celebration"
```

---

### Task 4: Implement No Button Escape Behavior

**Files:**
- Modify: `index.html` — add No button positioning logic

- [ ] **Step 1: Add No button positioning utility functions**

In the `<script>` block, add this before `createHearts();`:

```javascript
function getRandomPosition() {
    const noBtn = document.querySelector('.no-btn');
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
    
    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);
    
    return { x: randomX, y: randomY };
}

function moveNoButton() {
    const noBtn = document.querySelector('.no-btn');
    const { x, y } = getRandomPosition();
    
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    
    // Add animation effect
    noBtn.style.animation = 'none';
    setTimeout(() => {
        noBtn.style.animation = 'button-bounce 0.3s ease-out';
    }, 10);
}
```

- [ ] **Step 2: Add button bounce animation CSS**

In the `<style>` block, add before closing `</style>`:

```css
@keyframes button-bounce {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.1);
    }
    100% {
        transform: scale(1);
    }
}
```

- [ ] **Step 3: Add No button hover handler**

In the `<script>` block, add before `createHearts();`:

```javascript
document.querySelector('.no-btn').addEventListener('mouseover', moveNoButton);

// For touch devices, move on click attempt (before click registers)
document.querySelector('.no-btn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});
```

- [ ] **Step 4: Initialize No button position on page load**

Update the `createHearts()` call to also position the No button:

```javascript
function initialize() {
    createHearts();
    moveNoButton(); // Position it initially off-center
}

initialize();
```

- [ ] **Step 5: Test No button escape in browser**

Move your mouse over the No button and verify:
- ✓ Button jumps to new random position on each hover
- ✓ Button stays fully within viewport (not cut off edges)
- ✓ Button has subtle bounce animation on move
- ✓ Button responds to multiple hovers in succession
- ✓ On touch devices, touching the button moves it (doesn't click)

- [ ] **Step 6: Commit No button escape**

```bash
git add index.html
git commit -m "feat: implement No button escape behavior on hover"
```

---

### Task 5: Implement No Button Message Cycling

**Files:**
- Modify: `index.html` — add message state tracking and cycling logic

- [ ] **Step 1: Add message cycling state and functions**

In the `<script>` block, add before the `moveNoButton()` function:

```javascript
let noButtonMessageIndex = 0;
const noButtonMessages = ['No', 'Please no', "Don't!", 'Noooo…'];

function cycleNoButtonMessage() {
    const noBtn = document.querySelector('.no-btn');
    noBtn.textContent = noButtonMessages[noButtonMessageIndex];
    noButtonMessageIndex = (noButtonMessageIndex + 1) % noButtonMessages.length;
}
```

- [ ] **Step 2: Update moveNoButton to call message cycling**

Replace the `moveNoButton()` function with:

```javascript
function moveNoButton() {
    const noBtn = document.querySelector('.no-btn');
    const { x, y } = getRandomPosition();
    
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    
    cycleNoButtonMessage();
    
    // Add animation effect
    noBtn.style.animation = 'none';
    setTimeout(() => {
        noBtn.style.animation = 'button-bounce 0.3s ease-out';
    }, 10);
}
```

- [ ] **Step 3: Test message cycling in browser**

Hover over the No button multiple times and verify:
- ✓ Message cycles: "No" → "Please no" → "Don't!" → "Noooo…" → "No" (repeats)
- ✓ Each hover triggers the next message
- ✓ Messages are desperate and humorous, not creepy
- ✓ Refresh the page and message resets to "No"

- [ ] **Step 4: Commit message cycling**

```bash
git add index.html
git commit -m "feat: add No button message cycling with reset on page load"
```

---

### Task 6: Add Responsive Design for Mobile

**Files:**
- Modify: `index.html` — add media queries and responsive adjustments

- [ ] **Step 1: Add responsive CSS for mobile**

In the `<style>` block, add before closing `</style>`:

```css
/* Mobile and tablet adjustments */
@media (max-width: 768px) {
    .question {
        font-size: 2.5rem;
        margin-bottom: 2.5rem;
    }
    
    button {
        padding: 1rem 1.5rem;
        font-size: 1rem;
        min-width: 80px;
        min-height: 44px;
    }
    
    .buttons {
        gap: 1rem;
    }
}

@media (max-width: 480px) {
    .question {
        font-size: 1.8rem;
        margin-bottom: 2rem;
        padding: 0 1rem;
    }
    
    button {
        padding: 0.875rem 1.25rem;
        font-size: 0.95rem;
        min-width: 70px;
        min-height: 44px;
    }
    
    .buttons {
        gap: 0.75rem;
    }
    
    .success-message {
        font-size: 2rem;
    }
    
    .heart {
        font-size: 1.2rem !important;
    }
}

/* Ensure buttons stay within viewport on mobile */
@media (max-width: 768px) {
    .no-btn {
        max-width: calc(100vw - 20px);
        max-height: calc(100vh - 20px);
    }
}
```

- [ ] **Step 2: Test on mobile viewport (375px width)**

Use browser dev tools to test at 375px width and verify:
- ✓ Question text is readable and not too small
- ✓ Buttons are large enough to tap (44px minimum)
- ✓ Layout doesn't overflow
- ✓ No button escape still works on mobile (moving to valid positions)
- ✓ Yes button celebration still works
- ✓ Responsive looks intentional, not broken

- [ ] **Step 3: Test on tablet viewport (768px width)**

Test at 768px width and verify:
- ✓ Layout is balanced
- ✓ Buttons are appropriately sized
- ✓ No visual awkwardness

- [ ] **Step 4: Commit responsive design**

```bash
git add index.html
git commit -m "feat: add responsive design for mobile and tablet devices"
```

---

### Task 7: Final Polish, Testing, and Cleanup

**Files:**
- Modify: `index.html` — final refinements

- [ ] **Step 1: Review and fix any visual inconsistencies**

Open `index.html` in browser and do a full visual inspection:
- ✓ Colors match spec (#0D0D1A background, #FFB3C6 text, warm blush buttons)
- ✓ All animations are smooth (no stutter, janky movement)
- ✓ Gold glow on button hover is subtle and tasteful
- ✓ Celebration animation feels celebratory but not overwhelming
- ✓ No button never becomes unresponsive or stuck in viewport
- ✓ All fonts load correctly and display correctly
- ✓ No JavaScript errors in console

If you find issues, fix them directly in `index.html`.

- [ ] **Step 2: Test all user flows**

**Flow 1: Happy path (click Yes)**
- Load page
- Click Yes button
- ✓ Confetti animates
- ✓ Success message appears
- ✓ Buttons fade out

**Flow 2: Tease the No button**
- Load page
- Hover over No button 4+ times
- ✓ Message cycles through all options
- ✓ Button bounces each time
- ✓ Button never gets stuck
- ✓ Button never goes off-screen

**Flow 3: Refresh resets everything**
- Complete any interaction
- Refresh page
- ✓ Question reappears
- ✓ Both buttons reappear
- ✓ No button message is back to "No"
- ✓ No button is repositioned

**Flow 4: Mobile interaction**
- Open on mobile or mobile viewport
- Tap No button repeatedly
- ✓ Button moves smoothly
- ✓ Touch events work correctly
- ✓ Layout is readable

- [ ] **Step 3: Verify no external dependencies beyond Google Fonts**

Inspect the HTML file and verify:
- ✓ No script tags loading external JS libraries
- ✓ No CSS frameworks loaded (no Bootstrap, Tailwind, etc.)
- ✓ Only Google Fonts is external
- ✓ All CSS is inline in `<style>` block
- ✓ All JavaScript is inline in `<script>` block

- [ ] **Step 4: Final verification checklist**

- ✓ Full-screen page displays correctly
- ✓ Deep navy background (#0D0D1A)
- ✓ Floating hearts animate smoothly
- ✓ Question text is pink (#FFB3C6), Playfair Display, centered
- ✓ Buttons use DM Sans font
- ✓ Yes button triggers celebration with confetti
- ✓ No button moves on hover to random positions
- ✓ No button cycles messages: "No" → "Please no" → "Don't!" → "Noooo…"
- ✓ No button stays fully in viewport at all times
- ✓ Success message: "I knew it 🥰"
- ✓ Responsive design works (mobile, tablet, desktop)
- ✓ All animations are smooth and polished
- ✓ No console errors
- ✓ No pointer-events:none on No button (uses position movement instead)

If anything is off, fix it now before committing.

- [ ] **Step 5: Final commit**

```bash
git add index.html
git commit -m "feat: final polish and verification of complete app"
```

---

## Summary

This plan implements a complete romantic web app in a single `index.html` file with the following features:

1. ✓ Full-screen design with animated floating hearts background
2. ✓ Yes button that triggers celebratory confetti animation
3. ✓ No button that escapes on hover with cycling desperate messages
4. ✓ Fully responsive design for mobile and tablet
5. ✓ Vanilla HTML/CSS/JS with no external dependencies (except Google Fonts)
6. ✓ Smooth, polished animations throughout
7. ✓ All requirements from design spec met

Each task is independently committable and verifiable. Estimated total time: 60-90 minutes for someone familiar with vanilla web development.
