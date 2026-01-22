# CAPI Clarity Hub - Style Guide

Based on LinkedIn Ads Campaign Manager design system (Hue Web).

---

## Design Tokens (CSS Variables)

### Spacing Scale
```css
:root {
  --spacing-3xsmall: 0.2rem;   /* 2px */
  --spacing-2xsmall: 0.4rem;   /* 4px */
  --spacing-xsmall: 0.8rem;    /* 8px */
  --spacing-small: 1.2rem;     /* 12px */
  --spacing-medium: 1.6rem;    /* 16px */
  --spacing-large: 2.0rem;     /* 20px */
  --spacing-xlarge: 2.4rem;    /* 24px */
  --spacing-2xlarge: 3.2rem;   /* 32px */
  --spacing-3xlarge: 4.0rem;   /* 40px */
}
```

### Typography Scale
```css
:root {
  --font-size-xsmall: 1.2rem;  /* 12px */
  --font-size-small: 1.4rem;   /* 14px */
  --font-size-medium: 1.6rem;  /* 16px */
  --font-size-large: 2.0rem;   /* 20px */
  --font-size-xlarge: 2.4rem;  /* 24px */

  --font-weight-regular: 400;
  --font-weight-bold: 600;

  --line-height-regular: 1.25;
  --line-height-open: 1.5;
}
```

### Border & Radius
```css
:root {
  --border-thickness: 0.1rem;
  --border-thickness-hover: 0.1rem;
  --border-thickness-active: 0.2rem;

  --radius-small: 0.4rem;      /* 4px - inputs, badges */
  --radius-medium: 0.8rem;     /* 8px - cards */
  --radius-large: 2.4rem;      /* 24px - pill buttons */
  --radius-full: 50%;          /* circle buttons */
}
```

### Transitions
```css
:root {
  --duration-xfast: 100ms;
  --duration-fast: 167ms;
  --duration-moderate: 250ms;

  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-decelerate: cubic-bezier(0, 0, 0.2, 1);
}
```

---

## Color Palette

### Brand Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#0A66C2` | Primary buttons, links, brand |
| `--color-primary-hover` | `#004182` | Primary hover state |
| `--color-primary-active` | `#07294B` | Primary active/pressed state |
| `--color-primary-light` | `#E8F3FF` | Selected backgrounds |

### Status Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-success` | `#057642` | Active toggles, healthy status |
| `--color-success-light` | `#E6F2ED` | Success backgrounds |
| `--color-error` | `#CC1016` | Errors, critical status |
| `--color-error-light` | `#FCEAE9` | Error backgrounds |
| `--color-warning` | `#915907` | Warnings, medium priority |
| `--color-warning-light` | `#FEF4E5` | Warning backgrounds |
| `--color-neutral` | `#666666` | Neutral/info status |

### Surface Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-surface` | `#FFFFFF` | Cards, content areas |
| `--color-surface-tint` | `#F8FAFD` | Hover rows, totals row |
| `--color-canvas` | `#F3F2EF` | Page background |
| `--color-canvas-tint` | `#FFFFFF` | Sticky columns |

### Text Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-text` | `#191919` | Primary text (black-90) |
| `--color-text-secondary` | `#666666` | Secondary text (black-60) |
| `--color-text-disabled` | `#8F8F8F` | Disabled text (black-45) |
| `--color-link` | `#0A66C2` | Links |
| `--color-link-hover` | `#004182` | Link hover |
| `--color-link-active` | `#07294B` | Link active |

### Border Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-border` | `#E0E0E0` | Default borders |
| `--color-border-hover` | `#191919` | Input hover borders |
| `--color-border-active` | `#0A66C2` | Focus/active borders |
| `--color-divider` | `#E0E0E0` | Divider lines |

---

## Typography

### Font Stack
```css
font-family: -apple-system, system-ui, BlinkMacSystemFont,
  'Segoe UI', Roboto, 'Helvetica Neue', 'Fira Sans',
  Ubuntu, Oxygen, 'Oxygen Sans', Cantarell, 'Droid Sans',
  'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
  'Lucida Grande', Helvetica, Arial, sans-serif;
```

### Base Setup
```css
html {
  font-size: 62.5%; /* 1rem = 10px */
  line-height: 1.25;
}

body {
  font-size: 1.6rem; /* 16px default */
  line-height: 1.5;
  color: var(--color-text);
}
```

### Text Hierarchy
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Page Title (h1) | 2.0rem | 600 | 1.2 |
| Section Header | 1.6rem | 600 | 1.25 |
| Body Text | 1.6rem | 400 | 1.5 |
| Small Text | 1.4rem | 400 | 1.25 |
| Caption/Label | 1.2rem | 400 | 1.25 |
| Table Header | 1.2rem | 600 | 1.25 |

---

## Components

### Buttons

#### Base Button
```css
.btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-regular);
  text-align: left;
  cursor: pointer;
  transition:
    box-shadow var(--duration-fast),
    background-color var(--duration-xfast);
}

.btn:focus,
.btn:hover {
  text-decoration: none;
}

.btn:disabled {
  cursor: not-allowed;
}
```

#### Button Sizes
```css
/* Medium (default) */
.btn-medium {
  min-height: 4.0rem;  /* 40px */
  padding: var(--spacing-xsmall) var(--spacing-large);
  font-size: var(--font-size-medium);
  border-radius: var(--radius-large);
}

/* Small */
.btn-small {
  min-height: 3.2rem;  /* 32px */
  padding: var(--spacing-2xsmall) var(--spacing-medium);
  font-size: var(--font-size-small);
  border-radius: var(--radius-medium);
}

/* Circle (icon only) */
.btn-circle {
  border-radius: var(--radius-full);
  padding: 0;
}
.btn-circle.btn-small {
  padding: var(--spacing-xsmall);
}
```

#### Button Variants

**Primary Button**
```css
.btn-primary {
  background-color: var(--color-primary);
  border: var(--border-thickness) solid var(--color-primary);
  color: #FFFFFF;
}

.btn-primary:hover {
  background-color: var(--color-primary-hover);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-primary-hover);
}

.btn-primary:active {
  background-color: var(--color-primary-active);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-primary-active);
}

.btn-primary:hover:active {
  box-shadow: none;
}

.btn-primary:disabled {
  background-color: var(--color-border);
  border-color: var(--color-border);
  color: var(--color-text-disabled);
}
```

**Secondary Button**
```css
.btn-secondary {
  background-color: var(--color-surface);
  border: var(--border-thickness) solid var(--color-primary);
  color: var(--color-primary);
}

.btn-secondary:hover {
  background-color: var(--color-primary-light);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-primary);
}

.btn-secondary:active {
  background-color: var(--color-primary-light);
  border-color: var(--color-primary-active);
  box-shadow: none;
}

.btn-secondary:disabled {
  background-color: var(--color-surface);
  border-color: var(--color-border);
  color: var(--color-text-disabled);
}
```

**Tertiary Button (Ghost)**
```css
.btn-tertiary {
  background-color: transparent;
  border: var(--border-thickness) solid transparent;
  color: var(--color-primary);
}

.btn-tertiary:hover {
  background-color: var(--color-primary-light);
}

.btn-tertiary:active {
  background-color: var(--color-primary-light);
}

.btn-tertiary:disabled {
  color: var(--color-text-disabled);
  background-color: transparent;
}
```

#### Button with Icons
```css
.btn-icon-left .btn-icon {
  margin-right: var(--spacing-xsmall);
}

.btn-icon-right {
  flex-direction: row-reverse;
}
.btn-icon-right .btn-icon {
  margin-left: var(--spacing-xsmall);
}
```

---

### Form Inputs

#### Text Input
```css
.input {
  display: block;
  width: 100%;
  min-height: 4.0rem;
  padding: var(--spacing-small) var(--spacing-medium);
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-regular);
  color: var(--color-text);
  background-color: var(--color-surface);
  border: var(--border-thickness) solid var(--color-border);
  border-radius: var(--radius-small);
  box-sizing: border-box;
}

.input::placeholder {
  color: var(--color-text-disabled);
}

.input:hover {
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-border-hover);
}

.input:focus {
  border-color: var(--color-border-active);
  outline-offset: 2px;
  box-shadow: 0 0 0 var(--border-thickness) var(--color-border-active);
}

.input:active {
  border-color: var(--color-border-active);
  box-shadow: none;
}

.input:disabled {
  background-color: var(--color-canvas);
  border-color: var(--color-border);
  color: var(--color-text-disabled);
  cursor: not-allowed;
}
```

#### Checkbox
```css
.checkbox {
  position: relative;
  width: 2.0rem;
  height: 2.0rem;
  appearance: none;
  background-color: var(--color-surface);
  border: var(--border-thickness) solid var(--color-border);
  border-radius: var(--radius-small);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.checkbox:hover {
  background-color: var(--color-surface-tint);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-border-hover);
}

.checkbox:active {
  border-color: var(--color-border-active);
  box-shadow: none;
}

.checkbox:checked {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
}

.checkbox:checked::after {
  content: '';
  display: block;
  width: 1.6rem;
  height: 1.6rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='white' d='M12.57 2H15L6 15l-5-5 1.41-1.41 3.31 3.3z'/%3E%3C/svg%3E");
}

.checkbox:checked:hover {
  background-color: var(--color-primary-hover);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-primary-hover);
}

.checkbox:disabled {
  background-color: var(--color-canvas);
  border-color: var(--color-border);
  cursor: not-allowed;
}
```

#### Toggle Switch
```css
.switch {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  min-height: 3.2rem;
  padding-right: 4.8rem; /* width of switch track */
  cursor: pointer;
}

/* Track */
.switch::before {
  content: '';
  position: absolute;
  right: 0;
  top: calc(50% - 1.2rem);
  width: 4.8rem;
  height: 2.4rem;
  background-color: var(--color-surface);
  border-radius: var(--radius-medium);
  box-shadow: inset 0 0 0 var(--border-thickness) var(--color-border);
  transition: all var(--duration-xfast) var(--ease-standard);
}

/* Thumb */
.switch::after {
  content: '';
  position: absolute;
  right: calc(4.8rem - 2.4rem - var(--spacing-2xsmall));
  width: 2.0rem;
  height: 2.0rem;
  background-color: var(--color-text-disabled);
  border-radius: var(--radius-medium);
  transition: all var(--duration-xfast) var(--ease-standard);
}

.switch:hover::before {
  background-color: var(--color-surface-tint);
  box-shadow:
    inset 0 0 0 var(--border-thickness) var(--color-border-hover),
    0 0 0 var(--border-thickness) var(--color-border-hover);
}

/* Toggled On State */
.switch.toggled::before {
  background-color: var(--color-success);
  box-shadow: none;
}

.switch.toggled::after {
  right: var(--spacing-2xsmall);
  background-color: #FFFFFF;
}

.switch.toggled:hover::before {
  background-color: #046236;
  box-shadow: 0 0 0 var(--border-thickness) #046236;
}
```

#### Select Dropdown
```css
.select {
  appearance: none;
  width: 100%;
  min-height: 4.0rem;
  padding: var(--spacing-small) var(--spacing-2xlarge) var(--spacing-small) var(--spacing-medium);
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-regular);
  color: var(--color-text);
  background-color: var(--color-surface);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='rgba(0,0,0,0.75)' d='M12 16L5 9h14z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right var(--spacing-2xsmall) center;
  background-size: 2.4rem;
  border: var(--border-thickness) solid var(--color-border);
  border-radius: var(--radius-small);
  cursor: pointer;
}

.select:hover {
  border-color: var(--color-border-hover);
  background-color: var(--color-surface-tint);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-border-hover);
}

.select:focus {
  border-color: var(--color-border-active);
  box-shadow: 0 0 0 var(--border-thickness) var(--color-border-active);
}

.select:disabled {
  background-color: var(--color-canvas);
  border-color: var(--color-border);
  color: var(--color-text-disabled);
  cursor: not-allowed;
}
```

---

### Tabs

#### Tab Container
```css
.tabs {
  display: flex;
  flex-direction: column;
  position: relative;
}

.tab-list {
  display: flex;
  border-bottom: 1px solid var(--color-divider);
}
```

#### Tab Button
```css
.tab {
  display: flex;
  align-items: center;
  position: relative;
  padding: var(--spacing-medium) var(--spacing-large);
  min-height: 4.8rem;
  font-size: var(--font-size-large);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  white-space: nowrap;
}

.tab::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0;
}

.tab:hover {
  background-color: var(--color-surface-tint);
  color: var(--color-text);
}

.tab:active {
  background-color: var(--color-canvas);
  color: var(--color-text);
}

/* Selected State */
.tab.selected {
  color: var(--color-text);
  background-color: var(--color-surface);
}

.tab.selected::after {
  border-bottom: 0.2rem solid var(--color-primary);
}

.tab.selected:hover::after {
  border-bottom-color: var(--color-primary-hover);
}

.tab:disabled {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}
```

#### Tab Icon
```css
.tab-icon {
  margin-right: var(--spacing-xsmall);
  color: var(--color-text-secondary);
}

.tab.selected .tab-icon {
  color: var(--color-text);
}
```

---

### Tables

#### Base Table
```css
.table {
  width: 100%;
  min-width: 100%;
  border-collapse: collapse;
  background-color: var(--color-surface);
  color: var(--color-text);
}

.table tr {
  border-bottom: var(--border-thickness) solid var(--color-divider);
}
```

#### Table Header
```css
.table-header {
  background-color: var(--color-surface);
}

.table-header th {
  padding: var(--spacing-medium);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-secondary);
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}
```

#### Table Cells
```css
.table td {
  padding: var(--spacing-xsmall) var(--spacing-medium);
  vertical-align: middle;
  background-color: var(--color-surface);
}

/* Selectable Row Hover */
.table.selectable tr:hover td {
  background-color: var(--color-surface-tint);
}
```

#### Sticky Headers (600px+)
```css
@media (min-width: 600px) {
  .table-container.sticky-headers {
    position: relative;
    z-index: 0;
  }

  .table-container.sticky-headers thead {
    position: sticky;
    top: 0;
    z-index: 4;
  }

  .table-container.sticky-headers .table-header th {
    background-color: var(--color-surface);
  }

  /* Sticky first column */
  .table-container.sticky-headers td:first-child,
  .table-container.sticky-headers th:first-child {
    position: sticky;
    left: 0;
    z-index: 2;
    background-color: var(--color-canvas-tint);
  }

  .table-container.sticky-headers th:first-child {
    z-index: 4;
  }
}
```

#### Totals Row
```css
.table-totals {
  background-color: var(--color-surface-tint);
}

.table-totals th {
  font-weight: var(--font-weight-bold);
}
```

#### Sort Button
```css
.sort-button {
  display: inline-flex;
  align-items: center;
  background: transparent;
  border: none;
  padding: 0;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.sort-button:hover {
  color: var(--color-text);
}

.sort-button .sort-icon {
  margin-left: var(--spacing-2xsmall);
}
```

---

### Pagination

```css
.pagination {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-xsmall);
}

.pagination-indicators {
  display: flex;
  list-style: none;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-xsmall);
}

.pagination-indicator {
  appearance: none;
  min-width: 3.2rem;
  height: 3.2rem;
  padding: var(--spacing-2xsmall);
  font-size: var(--font-size-small);
  text-align: center;
  background-color: transparent;
  border: var(--border-thickness) solid transparent;
  border-radius: var(--radius-large);
  color: var(--color-text-secondary);
  cursor: pointer;
}

.pagination-indicator:hover {
  background-color: var(--color-surface-tint);
  border-color: var(--color-border);
}

.pagination-indicator.current {
  background-color: var(--color-primary);
  color: #FFFFFF;
  border-color: var(--color-primary);
}

.pagination-indicator.current:hover {
  background-color: var(--color-primary-hover);
  border-color: var(--color-primary-hover);
}
```

---

### Cards

```css
.card {
  background-color: var(--color-surface);
  border-radius: var(--radius-medium);
  /* LinkedIn uses flat design - no shadow by default */
  box-shadow: none;
}

/* Optional elevated card */
.card.elevated {
  box-shadow: 0 0 0 var(--border-thickness) var(--color-border);
}
```

---

### Status Badges

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-2xsmall) var(--spacing-xsmall);
  font-size: var(--font-size-xsmall);
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-small);
}

.badge-success {
  background-color: var(--color-success-light);
  color: var(--color-success);
}

.badge-error {
  background-color: var(--color-error-light);
  color: var(--color-error);
}

.badge-warning {
  background-color: var(--color-warning-light);
  color: var(--color-warning);
}

.badge-neutral {
  background-color: var(--color-canvas);
  color: var(--color-neutral);
}
```

---

## Accessibility

### Screen Reader Only Text
```css
.a11y-text {
  border: 0 !important;
  clip: rect(1px, 1px, 1px, 1px);
  height: 1px !important;
  width: 1px !important;
  overflow: hidden;
  padding: 0 !important;
  position: absolute !important;
  white-space: nowrap !important;
}
```

### Focus Indicators
```css
/* Ensure visible focus for keyboard users */
:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Remove default focus for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}

:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### High Contrast Mode
```css
@media (forced-colors: active) {
  .btn {
    border: var(--border-thickness) solid ButtonText;
  }

  .btn:disabled {
    color: GrayText;
  }

  .checkbox {
    appearance: auto;
  }

  .tab.selected {
    color: ActiveText;
    border-color: ActiveText;
  }

  .pagination-indicator.current {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
}
```

---

## Responsive Breakpoints

| Name | Min Width | Usage |
|------|-----------|-------|
| Mobile | 0 | Default styles |
| Tablet | 600px | Sticky headers, adjusted layouts |
| Desktop | 1024px | Full feature set |

```css
/* Mobile first approach */
.element {
  /* Mobile styles */
}

@media (min-width: 600px) {
  .element {
    /* Tablet styles */
  }
}

@media (min-width: 1024px) {
  .element {
    /* Desktop styles */
  }
}
```

---

## Utility Classes

### Display
```css
.u-display-flex { display: flex; }
.u-display-inline-flex { display: inline-flex; }
.u-display-block { display: block; }
.u-display-none { display: none; }
```

### Flexbox
```css
.u-flex-column { flex-direction: column; }
.u-flex-wrap { flex-wrap: wrap; }
.u-flex-nowrap { flex-wrap: nowrap; }
.u-items-center { align-items: center; }
.u-justify-start { justify-content: flex-start; }
.u-justify-center { justify-content: center; }
.u-justify-end { justify-content: flex-end; }
.u-justify-between { justify-content: space-between; }
.flex-fill { flex: 1 1 auto; }
```

### Spacing (Margin)
```css
.m1 { margin: var(--spacing-2xsmall); }
.m2 { margin: var(--spacing-xsmall); }
.m3 { margin: var(--spacing-small); }
.m4 { margin: var(--spacing-medium); }

.mt1 { margin-top: var(--spacing-2xsmall); }
.mr1 { margin-right: var(--spacing-2xsmall); }
.mb1 { margin-bottom: var(--spacing-2xsmall); }
.ml1 { margin-left: var(--spacing-2xsmall); }

/* Repeat for 2, 3, 4 with xsmall, small, medium */
```

### Spacing (Padding)
```css
.p1 { padding: var(--spacing-2xsmall); }
.p2 { padding: var(--spacing-xsmall); }
.p3 { padding: var(--spacing-small); }
.p4 { padding: var(--spacing-medium); }

.pt1 { padding-top: var(--spacing-2xsmall); }
.pr1 { padding-right: var(--spacing-2xsmall); }
.pb1 { padding-bottom: var(--spacing-2xsmall); }
.pl1 { padding-left: var(--spacing-2xsmall); }
```

### Text
```css
.u-text-left { text-align: left; }
.u-text-center { text-align: center; }
.u-text-right { text-align: right; }
.u-overflow-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

### Position
```css
.u-position-relative { position: relative; }
.u-position-absolute { position: absolute; }
```

### Layout
```css
.u-no-min-width { min-width: 0; }
```

---

## Tailwind Configuration

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        linkedin: {
          blue: '#0A66C2',
          'blue-hover': '#004182',
          'blue-active': '#07294B',
          'blue-light': '#E8F3FF',
        },
        success: {
          DEFAULT: '#057642',
          light: '#E6F2ED',
        },
        error: {
          DEFAULT: '#CC1016',
          light: '#FCEAE9',
        },
        warning: {
          DEFAULT: '#915907',
          light: '#FEF4E5',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          tint: '#F8FAFD',
        },
        canvas: {
          DEFAULT: '#F3F2EF',
          tint: '#FFFFFF',
        },
        text: {
          DEFAULT: '#191919',
          secondary: '#666666',
          disabled: '#8F8F8F',
        },
        border: {
          DEFAULT: '#E0E0E0',
        },
      },
      spacing: {
        '3xs': '0.2rem',
        '2xs': '0.4rem',
        'xs': '0.8rem',
        'sm': '1.2rem',
        'md': '1.6rem',
        'lg': '2.0rem',
        'xl': '2.4rem',
        '2xl': '3.2rem',
        '3xl': '4.0rem',
      },
      fontSize: {
        'xs': '1.2rem',
        'sm': '1.4rem',
        'md': '1.6rem',
        'lg': '2.0rem',
        'xl': '2.4rem',
      },
      borderRadius: {
        'sm': '0.4rem',
        'md': '0.8rem',
        'lg': '2.4rem',
      },
      transitionDuration: {
        'xfast': '100ms',
        'fast': '167ms',
        'moderate': '250ms',
      },
    },
  },
  plugins: [],
}
```

---

## Icons

- Use outline-style icons (not filled)
- Standard sizes: 16px (`1.6rem`) and 24px (`2.4rem`)
- Icon color should match adjacent text color
- Use SVG with `data-supported-dps` attribute for sizing:

```html
<svg data-supported-dps="16x16" viewBox="0 0 16 16">...</svg>
<svg data-supported-dps="24x24" viewBox="0 0 24 24">...</svg>
```

```css
svg[data-supported-dps='16x16'] {
  width: 1.6rem;
  height: 1.6rem;
}

svg[data-supported-dps='24x24'] {
  width: 2.4rem;
  height: 2.4rem;
}
```

---

## Charts (Recharts)

### Grid & Axes
```javascript
// Grid
strokeDasharray: "3 3"
stroke: "var(--color-border)"

// Axis
axisLine: { stroke: 'var(--color-border)' }
tickLine: false
tick: {
  fontSize: 12,
  fill: 'var(--color-text-secondary)'
}
```

### Tooltip
```javascript
contentStyle: {
  backgroundColor: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
}
```

### Chart Colors
| Purpose | Color |
|---------|-------|
| Primary data | `#0A66C2` |
| Secondary data | `#057642` |
| Negative/Critical | `#CC1016` |
| Neutral | `#8F8F8F` |
