# Design Guidelines: Security Awareness Training Platform

## Design Approach

**Selected Framework:** Microsoft Fluent Design System
**Rationale:** The explicit requirement for "Microsoft color palette" combined with the professional, enterprise training context makes Fluent Design the ideal choice. This system provides the trustworthy, familiar aesthetic needed for security awareness while maintaining clarity and professionalism.

**Key Design Principles:**
1. **Credible Deception:** Design should look legitimately professional to effectively demonstrate phishing tactics
2. **Ethical Transparency:** Clear warning banners and demo labels prevent actual harm
3. **Bilingual Parity:** English and French experiences must be equally polished
4. **Trust Signals:** Security badges and verification icons enhance the simulation's educational value

---

## Core Design Elements

### A. Typography

**Font Family:** Segoe UI (Microsoft's system font), with fallback to -apple-system, sans-serif

**Hierarchy:**
- **H1 (Page Titles):** 32px/2rem, font-weight 600, letter-spacing -0.02em
- **H2 (Section Headers):** 24px/1.5rem, font-weight 600
- **H3 (Card Titles):** 20px/1.25rem, font-weight 600
- **Body Text:** 16px/1rem, font-weight 400, line-height 1.5
- **Small Text (Labels):** 14px/0.875rem, font-weight 400
- **Legal/Warning Text:** 14px/0.875rem, font-weight 500, slightly increased line-height (1.6)

### B. Layout System

**Tailwind Spacing Primitives:** Use units of **2, 4, 6, and 8** consistently
- Tight spacing: p-2, gap-2 (form field groups)
- Standard spacing: p-4, gap-4 (card padding, button spacing)
- Section spacing: p-6, py-8 (page sections)
- Large spacing: p-8, gap-8 (major content areas)

**Grid Structure:**
- Container: max-w-6xl with px-4
- Login/Application forms: max-w-md (centered, single column)
- Admin dashboard: Full-width grid with responsive columns (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

**Viewport Strategy:**
- Login page: Centered vertically with min-h-screen, not forced 100vh
- Application form: Natural flow, py-12 spacing
- Admin dashboard: Standard content flow with sticky header

---

## C. Component Library

### Navigation & Header
**Top Bar:**
- Fixed position with backdrop blur
- Height: h-16
- Contains: Logo/title (left), language toggle (right), security badge icons
- Warning banner below: Full-width, prominent background, p-4 spacing
- Border bottom: 1px subtle divider

**Language Toggle:**
- Pill-shaped switch component
- Icons: Flag emojis or text labels (EN/FR)
- Active state clearly distinguished

### Login Page Components

**Welcome Card:**
- Centered container (max-w-md)
- Shadow elevation: shadow-lg
- Border radius: rounded-xl
- Padding: p-8
- Personalized greeting at top with user name in bold
- Subtitle text about profile selection

**Job Roles List:**
- Vertical list with check icons
- Each role: flex layout with icon (left) and text (right)
- Spacing: gap-4 between items
- Icons: Circular badges with checkmarks

**Login Form:**
- Input fields: h-12, rounded-lg, border, px-4
- Labels: mb-2, font-weight 500
- Button: Full width, h-12, rounded-lg, font-weight 600
- Security badges: Flex row below button, gap-2, centered
- Badge icons: Small circular indicators (verified, secure lock)

**Warning Banner:**
- Positioned above or below login card
- Icon (warning triangle) + text
- Background with border-l-4 accent
- Padding: p-4

### Application Form Page

**Form Container:**
- max-w-2xl centered
- Card style: shadow-lg, rounded-xl, p-8
- Sections with subtle dividers (border-t, mt-6, pt-6)

**Form Fields:**
- Select dropdown for role selection (h-12, rounded-lg)
- Date picker for start date (h-12, rounded-lg)
- Textarea for background info (min-h-32, rounded-lg)
- Consistent spacing: mb-6 between field groups
- All inputs with clear labels (mb-2)

**Submit Button:**
- w-full, h-12, rounded-lg
- Font-weight 600
- Icon (arrow right) positioned at the end

### Admin Dashboard

**Layout:**
- Full-width container with max-w-7xl
- Header section: Sticky top, h-20, flex justify-between
- Stats cards row: grid-cols-3, gap-6, mb-8
- Submissions table: Full-width responsive grid

**Submission Cards:**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card: shadow, rounded-lg, p-6
- Header with timestamp + delete/flag actions
- Field data in key-value pairs (gap-2)
- Dividers between sections (border-t, mt-4, pt-4)

**Stats Cards:**
- Three metrics: Total submissions, Today's count, Flagged items
- Each card: Centered content, p-6, rounded-lg, shadow
- Large number display (text-3xl, font-bold)
- Label below (text-sm)

### Universal Elements

**Buttons:**
- Primary: h-12, px-8, rounded-lg, font-weight 600
- Secondary: Same size, different styling
- Icon buttons: h-10 w-10, rounded-full

**Badges:**
- Pill shape: px-3, py-1, rounded-full, text-sm
- Security indicators: Inline-flex with icon + text

**Cards:**
- Shadow: shadow-lg for prominent, shadow-md for secondary
- Border radius: rounded-xl (primary), rounded-lg (secondary)
- Padding: p-8 (large cards), p-6 (medium), p-4 (small)

---

## D. Animations

**Minimal Motion Strategy:**
- Page transitions: Simple fade-in (opacity 0 to 1, 300ms)
- Button hover: Subtle lift (translateY -1px, 150ms)
- Form field focus: Border glow transition (200ms)
- No scroll-driven or complex animations

---

## Images

**No Hero Image:** This is a utility-focused application, not a marketing site. The design relies on clean forms and clear hierarchy rather than visual imagery.

**Icon Usage:**
- Heroicons via CDN for all UI icons
- Specific icons needed: check-circle, shield-check, exclamation-triangle, lock-closed, calendar, user-circle, arrow-right, trash, flag

---

## Special Considerations

**Demo/Training Labels:**
- Persistent footer or header badge: "SECURITY AWARENESS TRAINING"
- Positioned: Top-right or bottom-right corner
- Style: Subtle but always visible, rounded-lg, px-4, py-2
- Can be semi-transparent with backdrop blur

**Bilingual Implementation:**
- All text content duplicated for EN/FR
- Toggle persists state across pages
- Form labels, buttons, warnings all translated
- Admin dashboard includes language indicator for each submission

**Microsoft Color Palette Reference:**
- Primary blues: #0078D4, #106EBE
- Success green: #107C10
- Warning amber: #FF8C00
- Error red: #D13438
- Neutral grays: #F3F2F1 (background), #605E5C (text)