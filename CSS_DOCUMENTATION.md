# CSS Documentation - Brain's Light

This document provides a detailed explanation of every section in `assets/css/styles.css`.

## Table of Contents
1. [CSS Variables & Root Styles](#css-variables--root-styles)
2. [Global Smooth Scrolling](#global-smooth-scrolling)
3. [Body & Base Styles](#body--base-styles)
4. [Page Transition Animations](#page-transition-animations)
5. [Navbar Enhancements](#navbar-enhancements)
6. [Button Enhancements](#button-enhancements)
7. [Form Input Enhancements](#form-input-enhancements)
8. [Card Enhancements](#card-enhancements)
9. [Gradient Boxes](#gradient-boxes)
10. [Chat Log Enhancements](#chat-log-enhancements)
11. [Message Bubble Animations](#message-bubble-animations)
12. [Badge Enhancements](#badge-enhancements)
13. [List Group Enhancements](#list-group-enhancements)
14. [Footer Enhancements](#footer-enhancements)
15. [Stagger Animations](#stagger-animations)
16. [Loading States](#loading-states)
17. [Toast/Alert Enhancements](#toastalert-enhancements)
18. [Progress Chart Enhancements](#progress-chart-enhancements)
19. [Responsive Design](#responsive-design)
20. [Accessibility Features](#accessibility-features)
21. [Additional Effects](#additional-effects)

---

## CSS Variables & Root Styles

**Lines 4-15**

```css
:root {
  --brand: #4f46e5;
  --brand-hover: #4338ca;
  --brand-light: #818cf8;
  --transition-fast: 0.15s ease;
  --transition-base: 0.3s ease;
  --transition-slow: 0.5s ease;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

**Explanation:**
- Defines CSS custom properties (variables) for consistent theming
- `--brand`: Primary brand color (indigo #4f46e5)
- `--brand-hover`: Darker shade for hover states
- `--brand-light`: Lighter shade for accents
- `--transition-*`: Standardized transition durations
- `--shadow-*`: Predefined shadow values for depth hierarchy
- These variables are used throughout the stylesheet for consistency

---

## Global Smooth Scrolling

**Lines 22-25**

```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}
```

**Explanation:**
- `scroll-behavior: smooth`: Enables smooth scrolling for anchor links
- `scroll-padding-top: 80px`: Adds offset when scrolling to anchors (accounts for fixed navbar)

---

## Body & Base Styles

**Lines 30-34**

```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background-color var(--transition-base);
}
```

**Explanation:**
- `-webkit-font-smoothing: antialiased`: Smooths fonts on WebKit browsers
- `-moz-osx-font-smoothing: grayscale`: Smooths fonts on Firefox/Mac
- `transition`: Smooth background color changes

---

## Page Transition Animations

**Lines 36-78**

**fadeIn Animation (Lines 36-45):**
- Fades in from 0 to full opacity
- Moves up 10px during fade-in
- Used for initial page load

**pageTransition Animation (Lines 54-63):**
- Applied when `page-load` class is added to body
- Fades in from 0 opacity
- Moves up 20px during transition
- Duration: 0.5s

**slideInUp Animation (Lines 69-78):**
- Applied to `<main>` element
- Starts 0.2s after page load
- Fades in while moving up 30px
- `forwards` keeps final state after animation

---

## Navbar Enhancements

**Lines 83-182**

**Base Navbar (Lines 83-91):**
- `position: sticky`: Stays at top when scrolling
- `backdrop-filter: blur(10px)`: Glassmorphism effect
- `background-color: rgba(255, 255, 255, 0.95)`: Semi-transparent white
- `z-index: 1020`: Above most content
- `box-shadow`: Subtle shadow

**Scrolled State (Lines 93-96):**
- When `.scrolled` class added (via JS), increases shadow and opacity
- Creates depth effect when scrolling

**Navbar Collapse (Lines 99-110):**
- Mobile menu visibility
- Hidden by default on mobile
- `.show` class displays with slideDown animation

**Navbar Brand (Lines 123-131):**
- Scales to 1.05 on hover
- Changes color to brand color
- Smooth transitions

**Nav Links (Lines 133-162):**
- `::after` pseudo-element creates animated underline
- Starts at 0 width, expands to 60% on hover/active
- Moves up 2px on hover
- Centered underline effect

**Navbar Toggler (Lines 169-182):**
- Custom border radius
- Background color change on hover
- Focus ring for accessibility

---

## Button Enhancements

**Lines 187-253**

**Base Button (Lines 187-194):**
- `position: relative`: For absolute positioned pseudo-elements
- `overflow: hidden`: Clips ripple effect
- `border-radius: 8px`: Rounded corners
- `transform: translateY(0)`: Initial position

**Button ::before (Lines 196-212):**
- Creates ripple effect background
- Starts at 0x0, expands to 300x300px on hover
- Creates expanding circle effect

**Button Hover (Lines 214-218):**
- Lifts up 3px
- Increases shadow
- `!important` ensures override of Bootstrap styles

**Button Active (Lines 220-223):**
- Returns to original position when clicked
- Reduces shadow for pressed effect

**Button Variants:**
- `.btn-primary`: Gradient background
- `.btn-primary:hover`: Reverses gradient, adds glow
- `.btn-outline-primary:hover`: Fills with brand color
- `.btn-success:hover` / `.btn-danger:hover`: Colored shadows

---

## Form Input Enhancements

**Lines 258-292**

**Base Form Controls (Lines 258-262):**
- Smooth transitions on all properties
- Rounded corners (8px)

**Focus State (Lines 264-268):**
- Brand color border
- Glow effect with box-shadow
- Lifts up 1px for depth

**Range Input (Lines 270-281):**
- Custom styled slider
- Thumb scales to 1.2x on hover
- Glow effect around thumb

**Form Labels (Lines 283-287):**
- Medium font weight
- Dark gray color
- Consistent spacing

**Textarea (Lines 289-292):**
- Vertical resize only
- Minimum height for usability

---

## Card Enhancements

**Lines 297-323**

**Base Card (Lines 297-302):**
- Smooth transitions
- 12px border radius
- Subtle border
- `overflow: hidden` for clean edges

**Card Hover (Lines 304-309):**
- Lifts up 6px
- Scales to 1.02
- Increases shadow significantly
- Brand-colored border
- `!important` for Bootstrap override

**Shadow Utilities (Lines 315-322):**
- `.shadow-sm` increases on hover
- Creates interactive depth

---

## Gradient Boxes

**Lines 327-400**

**Base Box Styles (Lines 327-334):**
- All gradient boxes share base styles
- `position: relative` for pseudo-elements
- `overflow: hidden` for shine effect

**Shine Effect (Lines 336-356):**
- `::before` creates radial gradient overlay
- Starts invisible (opacity: 0)
- Becomes visible on hover
- Creates light sweep effect

**Individual Box Styles:**
- `.box-indigo`: Blue gradient (calm resources)
- `.box-emerald`: Green gradient (positive resources)
- `.box-rose`: Pink gradient (emergency/support)
- `.box-amber`: Yellow gradient (warnings/reminders)
- Each has unique hover effects with matching colored shadows

---

## Chat Log Enhancements

**Lines 405-429**

**Chat Log Container (Lines 405-410):**
- Fixed height (50vh)
- Smooth scrolling
- Padding for spacing

**Custom Scrollbar (Lines 412-429):**
- 8px width scrollbar
- Light gray track
- Darker gray thumb
- Thumb changes to brand color on hover
- Rounded corners

---

## Message Bubble Animations

**Lines 434-466**

**Base Message (Lines 434-442):**
- Max width 80% for readability
- `messageSlideIn` animation on appear
- Scales to 1.02 on hover

**messageSlideIn Animation (Lines 444-453):**
- Fades in from 0 opacity
- Moves up 10px during animation
- Duration: 0.3s

**Message Variants:**
- `.message.me`: Right-aligned (user's messages)
- `.message.p-2`: Rounded corners, shadow on hover

---

## Badge Enhancements

**Lines 471-483**

**Mood Badge (Lines 471-478):**
- Inline-block display
- Minimum width for consistency
- Rounded corners
- Padding for spacing

**Badge Hover (Lines 480-483):**
- Scales to 1.1x
- Adds shadow
- Smooth transition

---

## List Group Enhancements

**Lines 488-498**

**Base Item (Lines 488-492):**
- Rounded corners
- Spacing between items
- Smooth transitions

**Item Hover (Lines 494-498):**
- Background color change
- Slides right 5px
- Adds shadow
- Creates interactive feel

**Enhanced List Items (Lines 868-876):**
- Left border accent (transparent by default)
- Border becomes brand color on hover
- Padding adjusts to accommodate border

---

## Footer Enhancements

**Lines 503-510**

**Base Footer (Lines 503-506):**
- Smooth transitions
- Auto margin-top for spacing

**Footer Hover (Lines 508-510):**
- Background color change
- Subtle interaction

**Footer Gradient Border (Lines 965-982):**
- `::before` pseudo-element
- Creates gradient line at top
- Transparent to brand color to transparent
- 1px height

---

## Stagger Animations

**Lines 515-549**

**Card Stagger (Lines 515-538):**
- Applies to children of `.row.g-3` and `.row.g-4`
- Each child animates with increasing delay
- Creates cascading effect

**fadeInUp Animation (Lines 540-549):**
- Fades in from 0
- Moves up 20px
- Duration: 0.6s

**Stagger Delays:**
- 1st child: 0.1s
- 2nd child: 0.2s
- 3rd child: 0.3s
- 4th child: 0.4s

---

## Loading States

**Lines 554-578**

**Loading Class (Lines 554-558):**
- Reduces opacity to 0.6
- Disables pointer events
- Relative positioning for spinner

**Loading Spinner (Lines 560-572):**
- `::after` pseudo-element
- 20px circle
- Brand-colored border
- Top border transparent for spinner effect
- Infinite rotation animation

**spin Animation (Lines 574-578):**
- Rotates 360 degrees
- Linear timing
- Infinite loop

---

## Toast/Alert Enhancements

**Lines 583-610**

**Toast (Lines 583-587):**
- Rounded corners
- Large shadow
- Slide-in animation

**toastSlideIn Animation (Lines 589-598):**
- Slides in from right (100px)
- Fades in simultaneously
- Duration: 0.4s

**Alert (Lines 600-610):**
- Rounded corners
- Subtle shadow
- Lifts up 2px on hover
- Shadow increases on hover

---

## Progress Chart Enhancements

**Lines 615-622**

**Canvas Element (Lines 615-618):**
- Rounded corners
- Smooth transitions

**Canvas Hover (Lines 620-622):**
- Adds shadow
- Creates depth effect

---

## Responsive Design

**Lines 627-643**

**Mobile Breakpoint (max-width: 768px):**
- Reduces animation delays
- Disables hover transforms (touch devices)
- Prevents layout issues on mobile
- Maintains functionality without hover effects

---

## Accessibility Features

**Lines 648-667**

**Focus Visible (Lines 648-652):**
- Custom focus outline
- Brand-colored ring
- 2px width
- Offset for visibility

**Skip Link (Lines 654-667):**
- Hidden by default (off-screen)
- Appears on focus
- Allows keyboard navigation
- High z-index for visibility

---

## Additional Effects

### Ripple Effect (Lines 730-749)
- Creates expanding circle on button click
- Positioned at click coordinates
- Scales to 4x and fades out
- Duration: 0.6s

### Form Validation (Lines 754-770)
- `.is-valid`: Green border with checkmark icon
- `.is-invalid`: Red border with X icon
- SVG icons as background images
- Positioned on right side

### Range Input Styling (Lines 775-815)
- Custom slider track (gray)
- Custom thumb (brand color, circular)
- Hover effects with glow
- Cross-browser compatibility (WebKit and Mozilla)

### Typography (Lines 820-836)
- `.display-5`: Gradient text effect
- Animated gradient shift
- Background clip for text masking
- Infinite animation loop

### Container Animation (Lines 841-854)
- Fades in containers
- Moves up 20px
- Duration: 0.8s

### Card Header (Lines 859-863)
- Gradient background
- Brand-colored bottom border
- Medium font weight

### Scrollbar Styling (Lines 881-904)
- Thin scrollbars
- Custom colors
- Rounded corners
- Hover effects
- Cross-browser support

### Hover Effects (Lines 909-943)
- `.scale-on-hover`: Scales to 1.05x
- `.shine-on-hover`: Light sweep effect
- `.lift-on-hover`: Lifts up 5px with shadow

### Focus States (Lines 948-953)
- Removes default outline
- Adds custom glow effect
- Brand-colored shadow

### Global Transitions (Lines 958-960)
- Applies transitions to all interactive elements
- Ensures smooth interactions
- Consistent timing

### Reduced Motion (Lines 1012-1020)
- Respects user's motion preferences
- Disables animations if user prefers reduced motion
- Maintains functionality
- Accessibility compliance

---

## CSS Best Practices Used

1. **CSS Variables**: Centralized theming
2. **BEM-like Naming**: Clear class names
3. **Mobile-First**: Responsive design considerations
4. **Accessibility**: Focus states, reduced motion
5. **Performance**: Hardware-accelerated transforms
6. **Maintainability**: Organized sections with comments
7. **Browser Compatibility**: Vendor prefixes where needed
8. **Specificity Management**: Strategic use of `!important`




