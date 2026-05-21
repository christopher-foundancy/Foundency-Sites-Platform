# Design System & Rules

## Overview

This document defines the design system for the Foundency multi-tenant platform. All client sites use this system, ensuring consistency, performance, and accessibility across all deployments.

**Key principle:** One design system, many client themes. Shared components, per-client customization.

---

## Design Tokens

### Colors

**Primary Colors (customizable per client in Sanity):**

```typescript
// packages/config/tailwind/theme.ts

const colors = {
  primary: {
    50: '#f0f7ff',
    100: '#e0effe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',      // Main primary (customizable)
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c3d66',
  },
  secondary: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',      // Main secondary (customizable)
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  accent: {
    50: '#fef3c7',
    100: '#fde68a',
    200: '#fcd34d',
    300: '#fbbf24',
    400: '#f59e0b',      // Warning/accent (customizable)
    500: '#d97706',
    600: '#b45309',
    700: '#92400e',
    800: '#78350f',
    900: '#451a03',
  },
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
};
```

**Typography Colors:**

```typescript
const typography = {
  text: {
    primary: '#1f2937',      // Heading, body text
    secondary: '#6b7280',    // Subtext, captions
    tertiary: '#9ca3af',     // Disabled, placeholder
    inverse: '#ffffff',      // On dark backgrounds
  },
  background: {
    primary: '#ffffff',
    secondary: '#f9fafb',
    tertiary: '#f3f4f6',
  },
};
```

**Per-Client Customization (in Sanity siteConfig):**

```json
{
  "siteConfig": {
    "title": "David Law",
    "theme": {
      "primaryColor": "#0ea5e9",
      "secondaryColor": "#6b7280",
      "accentColor": "#f59e0b"
    }
  }
}
```

---

### Typography

**Font Stack (ordered by priority):**

```typescript
// packages/config/tailwind/theme.ts

const fontFamily = {
  sans: [
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
  ],
  serif: [
    'ui-serif',
    'Georgia',
    'Cambria',
    '"Times New Roman"',
    'Times',
    'serif',
  ],
  mono: [
    'ui-monospace',
    '"Cascadia Code"',
    '"Source Code Pro"',
    'Menlo',
    'Consolas',
    '"DejaVu Sans Mono"',
    'monospace',
  ],
};

const fontSize = {
  xs: ['12px', { lineHeight: '16px' }],
  sm: ['14px', { lineHeight: '20px' }],
  base: ['16px', { lineHeight: '24px' }],
  lg: ['18px', { lineHeight: '28px' }],
  xl: ['20px', { lineHeight: '28px' }],
  '2xl': ['24px', { lineHeight: '32px' }],
  '3xl': ['30px', { lineHeight: '36px' }],
  '4xl': ['36px', { lineHeight: '40px' }],
  '5xl': ['48px', { lineHeight: '52px' }],
};

const fontWeight = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};
```

**Usage Examples:**

```typescript
// Heading 1 (h1)
<h1 className="text-4xl font-bold text-text-primary">Main Title</h1>

// Heading 2 (h2)
<h2 className="text-3xl font-semibold text-text-primary">Section Title</h2>

// Body text
<p className="text-base text-text-primary">Regular body text</p>

// Secondary text
<p className="text-sm text-text-secondary">Subtext or caption</p>
```

---

### Spacing

**Spacing Scale (8px base unit):**

```typescript
const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
};
```

**Usage Examples:**

```typescript
// Padding
<div className="p-4">            {/* 16px padding */}
<div className="px-4 py-6">      {/* 16px horizontal, 24px vertical */}
<div className="p-4 md:p-8">      {/* Responsive: 16px on mobile, 32px on tablet+ */}

// Margin
<div className="m-4">            {/* 16px margin */}
<div className="mx-auto">        {/* Center horizontally */}
<div className="mt-6 mb-4">      {/* 24px top, 16px bottom */}

// Gap (in grid/flex)
<div className="grid gap-4">      {/* 16px gap between items */}
```

---

### Border Radius

```typescript
const borderRadius = {
  none: '0px',
  sm: '2px',
  default: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  full: '9999px',
};
```

**Usage:**

```typescript
<div className="rounded">        {/* 4px radius */}
<div className="rounded-lg">     {/* 8px radius */}
<div className="rounded-full">   {/* Fully rounded (circles) */}
```

---

### Shadow & Elevation

```typescript
const boxShadow = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0,0,0,0.05)',
  default: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px 0 rgba(0,0,0,0.06)',
  md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
  lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
  xl: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
};
```

**Usage:**

```typescript
<div className="shadow-md">      {/* Medium shadow */}
<button className="shadow-lg hover:shadow-xl"> {/* Elevation on hover */}
```

---

## Component Guidelines

### Buttons

**Variants:**

```typescript
// Primary (CTAs, main actions)
<button className="px-6 py-2 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600">
  Save
</button>

// Secondary (less important actions)
<button className="px-6 py-2 bg-secondary-100 text-secondary-900 rounded-lg font-semibold hover:bg-secondary-200">
  Cancel
</button>

// Tertiary (low-emphasis)
<button className="px-6 py-2 text-primary-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
  Learn More
</button>

// Disabled
<button disabled className="px-6 py-2 bg-secondary-200 text-secondary-400 rounded-lg cursor-not-allowed">
  Disabled
</button>
```

**Sizes:**

```typescript
// Small
<button className="px-3 py-1 text-sm">Small</button>

// Medium (default)
<button className="px-4 py-2 text-base">Medium</button>

// Large
<button className="px-6 py-3 text-lg">Large</button>
```

**Accessibility:**

```typescript
// Always include aria-label
<button aria-label="Close dialog" className="...">×</button>

// Focus states (automatic with Tailwind)
<button className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
  Focusable
</button>
```

---

### Forms

**Input Fields:**

```typescript
<input
  type="text"
  placeholder="Enter text"
  className="w-full px-4 py-2 border border-secondary-300 rounded-lg text-base text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
/>
```

**Labels:**

```typescript
<label className="block text-sm font-semibold text-text-primary mb-2">
  Email Address
</label>
<input type="email" className="..." />
```

**Validation States:**

```typescript
// Error
<input className="border-2 border-error focus:ring-error" />
<span className="text-sm text-error mt-1">This field is required</span>

// Success
<input className="border-2 border-success focus:ring-success" />

// Disabled
<input disabled className="bg-secondary-100 text-text-tertiary cursor-not-allowed" />
```

---

### Cards

```typescript
<div className="bg-white rounded-lg shadow-md p-6 border border-secondary-200">
  <h3 className="text-lg font-semibold text-text-primary mb-2">Card Title</h3>
  <p className="text-text-secondary">Card content goes here</p>
</div>
```

**Variants:**

```typescript
// Elevated (shadow + subtle border)
<div className="bg-white rounded-lg shadow-lg border border-secondary-100">

// Flat (border only)
<div className="bg-secondary-50 rounded-lg border border-secondary-200">

// Ghost (no border or shadow, interactive background on hover)
<div className="rounded-lg hover:bg-secondary-50 transition">
```

---

### Navigation

**Navbar:**

```typescript
<nav className="bg-white border-b border-secondary-200 sticky top-0 z-50">
  <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
    <a href="/" className="text-xl font-bold text-primary-600">Logo</a>
    <ul className="flex gap-8">
      <li><a href="/services" className="text-text-primary hover:text-primary-600">Services</a></li>
      <li><a href="/team" className="text-text-primary hover:text-primary-600">Team</a></li>
    </ul>
  </div>
</nav>
```

**Mobile Menu (with Tailwind responsive):**

```typescript
<nav className="hidden md:flex">
  {/* Desktop navigation */}
</nav>

<button className="md:hidden">
  {/* Mobile menu toggle */}
</button>
```

---

### Sections & Layouts

**Section Container (max-width + padding):**

```typescript
<section className="py-12 md:py-16 lg:py-20">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-3xl font-bold mb-8">Section Title</h2>
    {/* Content */}
  </div>
</section>
```

**Grid Layout:**

```typescript
// 1 column on mobile, 2 on tablet, 3 on desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

---

## RTL (Right-to-Left) Support

**Critical:** All components MUST use logical properties, not directional properties.

### ❌ WRONG (directional):

```typescript
<div className="ml-4">              {/* margin-left */}
<div className="pl-8">              {/* padding-left */}
<div className="text-right">        {/* text-align: right */}
<div className="float-left">        {/* float: left */}
```

### ✅ RIGHT (logical):

```typescript
<div className="ms-4">              {/* margin-inline-start (left in LTR, right in RTL) */}
<div className="ps-8">              {/* padding-inline-start */}
<div className="text-start">        {/* text-align: start (right in RTL, left in LTR) */}
<div className="flex">              {/* Use flexbox instead of float */}
```

**Tailwind Logical Properties Mapping:**

| Directional | Logical | Meaning |
|------------|---------|---------|
| `ml-4` | `ms-4` | margin-start (left in LTR, right in RTL) |
| `mr-4` | `me-4` | margin-end (right in LTR, left in RTL) |
| `pl-4` | `ps-4` | padding-start |
| `pr-4` | `pe-4` | padding-end |
| `text-left` | `text-start` | text alignment |
| `text-right` | `text-end` | text alignment |
| `float-left` | flexbox | use flex instead |
| `border-r` | `border-e` | border-end |
| `border-l` | `border-s` | border-start |

**Enable RTL in Tailwind config:**

```typescript
// packages/config/tailwind/preset.ts

module.exports = {
  theme: {
    extend: {},
  },
  corePlugins: {
    preflight: true,
  },
  // Support RTL with [dir="rtl"] selector
  plugins: [require('@tailwindcss/forms')],
};
```

**Use in HTML:**

```html
<!-- LTR (English, Arabic with LTR text) -->
<html lang="en" dir="ltr">

<!-- RTL (Hebrew, Arabic with RTL text) -->
<html lang="he" dir="rtl">
```

---

## Accessibility Standards (WCAG 2.1 AA)

### Color Contrast

**Minimum ratios:**
- Text (4.5:1 for normal, 3:1 for large text ≥18px)
- Non-text UI components (3:1)

**Tools to check:**
- WebAIM Contrast Checker
- Axe DevTools (Chrome extension)

**Example: PASS**

```typescript
// Black text on white background: 21:1 (excellent)
<p className="text-black bg-white">High contrast ✓</p>

// Dark gray on light background: 7:1 (excellent)
<p className="text-gray-800 bg-gray-50">Good contrast ✓</p>

// Light gray on white: 2.5:1 (FAIL for normal text)
<p className="text-gray-400 bg-white">Low contrast ✗</p>
```

### Focus Management

**Always include visible focus states:**

```typescript
<button className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
  Keyboard accessible button
</button>
```

**Tab order should be logical:**

```typescript
// Natural order (HTML source order)
<input type="text" />         {/* Tab 1 */}
<button>Submit</button>       {/* Tab 2 */}
<a href="/">Home</a>         {/* Tab 3 */}
```

### Semantic HTML

**Always use semantic elements:**

```typescript
// GOOD
<nav>Navigation links</nav>
<main>Main content</main>
<article>Blog post</article>
<aside>Sidebar</aside>
<footer>Footer content</footer>

// BAD (avoid)
<div role="navigation">Navigation links</div>
```

### ARIA Labels

**For screen readers:**

```typescript
// Button with icon only
<button aria-label="Close dialog">
  <svg>...</svg>
</button>

// Form input
<input type="search" aria-label="Search services" />

// Icon with text alternative
<img src="logo.svg" alt="Foundency Logo" />

// Skip to content link
<a href="#main-content" className="sr-only">
  Skip to main content
</a>
```

---

## Performance Rules

### Image Optimization

**Always use Next.js Image component:**

```typescript
import Image from 'next/image';

// GOOD - optimized
<Image
  src="/hero.jpg"
  alt="Hero section"
  width={1200}
  height={400}
  priority  // For above-the-fold images
  loading="lazy"  // Default for below-the-fold
/>

// BAD - unoptimized
<img src="/hero.jpg" alt="Hero" />
```

### Font Loading

**Preload critical fonts:**

```typescript
// In next.config.js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
};

// In layout.tsx
<link rel="preload" as="font" href="/fonts/inter.woff2" type="font/woff2" crossOrigin="anonymous" />
```

### CSS-in-JS

**Use Tailwind only (no inline styles or styled-components):**

```typescript
// GOOD
<div className="flex items-center gap-4">

// BAD
<div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
```

---

## Responsive Design

**Breakpoints (Tailwind defaults):**

```typescript
const screens = {
  sm: '640px',    // Tablets
  md: '768px',    // Small laptops
  lg: '1024px',   // Laptops
  xl: '1280px',   // Desktops
  '2xl': '1536px', // Large screens
};
```

**Usage:**

```typescript
// Mobile first (default)
<div className="text-sm">Mobile text</div>

// Tablet and up
<div className="md:text-base">Tablet+ text</div>

// Desktop and up
<div className="lg:text-lg">Desktop+ text</div>
```

**Example: Full responsive component**

```typescript
<section className="py-8 md:py-12 lg:py-16">
  <div className="max-w-6xl mx-auto px-4">
    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
      Responsive Heading
    </h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
      {/* Items */}
    </div>
  </div>
</section>
```

---

## Dark Mode (Optional, per-client)

**Enable in Tailwind:**

```typescript
// tailwind.config.ts
module.exports = {
  darkMode: 'class', // Enable with class selector
  theme: {},
};
```

**Usage:**

```typescript
<div className="bg-white dark:bg-slate-900 text-black dark:text-white">
  Switches between light/dark automatically
</div>
```

---

## Animation & Motion

### Reduce Motion (Accessibility)

**Always respect user preference:**

```typescript
const prefersReducedMotion = '@media (prefers-reduced-motion: reduce)';

// Tailwind includes this automatically
<button className="transition hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100">
  Hover me
</button>
```

### Micro-interactions

**Keep animations subtle and purposeful:**

```typescript
// Fade in
<div className="animate-fade-in">

// Scale on hover
<button className="hover:scale-105 transition-transform duration-200">

// Slide
<div className="animate-slide-in-right">
```

---

## Component Checklist

Before committing any component, verify:

- [ ] **Responsive:** Works on mobile, tablet, desktop
- [ ] **RTL-safe:** Uses logical properties (ms-, ps-, text-start, etc.)
- [ ] **Accessible:** 
  - [ ] Color contrast ≥ 4.5:1
  - [ ] Keyboard navigation works
  - [ ] ARIA labels present
  - [ ] Semantic HTML
- [ ] **Performance:**
  - [ ] Images optimized (Next.js Image)
  - [ ] No inline styles
  - [ ] Font loading optimized
- [ ] **Dark mode:** Works if enabled (optional)
- [ ] **Motion:** Respects prefers-reduced-motion

---

## Figma to Code Workflow

**When building from Figma design:**

1. **Extract design tokens** (colors, spacing, typography from Figma)
2. **Update Tailwind config** if new tokens needed
3. **Map Figma layers** to component structure
4. **Use component guidelines** above (buttons, forms, cards, etc.)
5. **Test responsiveness** at all breakpoints
6. **Run accessibility audit** (axe DevTools)
7. **Validate schema.org** (if applicable)

---

## Common Mistakes to Avoid

❌ **DON'T:**
- Use `ml-4` or `pl-8` (directional, breaks RTL)
- Use inline styles (`style={{ margin: '16px' }}`)
- Skip alt tags on images
- Use color alone to convey information
- Hardcode colors (should come from theme tokens)
- Use `!important` in Tailwind classes
- Skip focus states
- Use `px` units for spacing (use Tailwind spacing scale)

✅ **DO:**
- Use `ms-4` and `ps-8` (logical, RTL-safe)
- Use Tailwind classes exclusively
- Always include descriptive alt text
- Combine color with other indicators (icon, text, etc.)
- Use theme tokens and `text-primary-500`
- Respect cascade and specificity
- Always include visible focus states
- Use Tailwind's spacing scale (p-4, gap-6, etc.)

---

## Resources

- **Tailwind CSS:** https://tailwindcss.com/docs
- **Accessibility:** https://www.w3.org/WAI/WCAG21/quickref/
- **ARIA:** https://www.w3.org/WAI/ARIA/apg/
- **RTL Support:** https://tailwindcss.com/docs/rtl
- **NextJS Image:** https://nextjs.org/docs/api-reference/next/image
- **Web Accessibility Checklist:** https://www.a11yproject.com/checklist/

---

## Questions?

When building components:
1. Check this design system first
2. Look for similar components in `packages/ui/src/`
3. Ask: "Is this RTL-safe?" before committing
4. Run accessibility audit with axe DevTools
5. Test at all breakpoints (mobile, tablet, desktop)

All guidelines are enforceable via GitHub Actions CI/CD. Invalid components will block PR merges.
