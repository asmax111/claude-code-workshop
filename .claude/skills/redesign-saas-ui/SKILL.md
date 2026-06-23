# Redesign SaaS UI

Redesign a Vue 3 application's UI into a modern SaaS-style interface with vertical sidebar navigation, consistent spacing, and polished professional aesthetics.

## Usage

```
/redesign-saas-ui [--preview] [--dark-mode]
```

**Options:**
- `--preview` - Show design preview before applying changes
- `--dark-mode` - Include dark mode support in the redesign

## What This Skill Does

This skill transforms a Vue 3 application from a traditional layout into a modern SaaS-style interface by:

1. **Navigation Redesign**
   - Replace top horizontal nav bar with vertical sidebar on the left
   - Add icons to navigation items
   - Implement collapsible sidebar (optional)
   - Add user profile section at bottom of sidebar

2. **Layout Structure**
   - Create responsive two-column layout (sidebar + main content)
   - Add consistent padding and margins throughout
   - Implement proper spacing system (4px, 8px, 16px, 24px, 32px, 48px)
   - Add breadcrumbs for navigation context

3. **Visual Design**
   - Modern color palette (neutral backgrounds, accent colors)
   - Consistent border radius (6px for cards, 4px for buttons)
   - Subtle shadows and elevation
   - Clean typography hierarchy
   - Professional spacing and whitespace

4. **Component Styling**
   - Card-based content containers
   - Consistent button styles
   - Modern form inputs
   - Professional table designs
   - Loading states and transitions

5. **Responsive Design**
   - Mobile-friendly sidebar (hamburger menu)
   - Tablet breakpoints
   - Desktop optimization

## Design Specifications

### Color Palette (Default)
```css
/* Backgrounds */
--bg-primary: #ffffff
--bg-secondary: #f8f9fa
--bg-sidebar: #1a1d21
--bg-hover: #f3f4f6

/* Text */
--text-primary: #111827
--text-secondary: #6b7280
--text-tertiary: #9ca3af
--text-inverse: #ffffff

/* Borders */
--border-color: #e5e7eb
--border-color-dark: #d1d5db

/* Accent */
--accent-primary: #3b82f6
--accent-hover: #2563eb
--accent-light: #dbeafe

/* Status */
--success: #10b981
--warning: #f59e0b
--error: #ef4444
--info: #3b82f6
```

### Spacing Scale
```css
--space-xs: 4px
--space-sm: 8px
--space-md: 16px
--space-lg: 24px
--space-xl: 32px
--space-2xl: 48px
--space-3xl: 64px
```

### Typography
```css
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
--font-mono: 'SF Mono', Monaco, 'Courier New', monospace

--text-xs: 12px
--text-sm: 14px
--text-base: 16px
--text-lg: 18px
--text-xl: 20px
--text-2xl: 24px
--text-3xl: 30px
```

### Sidebar Specifications
- **Width**: 240px (expanded), 64px (collapsed)
- **Background**: Dark (#1a1d21)
- **Icons**: 20px × 20px
- **Item Height**: 40px
- **Padding**: 16px horizontal
- **Active Indicator**: 3px left border + background highlight

## Implementation Steps

### Phase 1: Analyze Current Structure
1. Identify current navigation component location
2. Map all routes and navigation items
3. Find main layout component (typically App.vue)
4. List all color/spacing inconsistencies

### Phase 2: Create New Layout Components
Create these new components:

**`SidebarNav.vue`**
- Logo at top
- Navigation menu with icons
- Active route highlighting
- User profile section at bottom
- Collapsible functionality (optional)

**`MainLayout.vue`**
- Two-column grid layout
- Sidebar + content area
- Responsive breakpoints
- Mobile hamburger menu

**`Breadcrumbs.vue`**
- Route-based breadcrumb navigation
- Home icon + route segments
- Clickable navigation

### Phase 3: Update Root App Component
Modify `App.vue`:
- Replace top nav with sidebar layout
- Update router-view positioning
- Add CSS variables for design system
- Implement responsive behavior

### Phase 4: Apply Design System
1. **Create global CSS variables** in App.vue `<style>`
2. **Update all views** to use card containers
3. **Standardize spacing** using CSS variables
4. **Apply consistent colors** from palette
5. **Update buttons/forms** to match design system

### Phase 5: Component-Level Updates
For each view component:
- Wrap content in `.content-container` div
- Add `.page-header` for titles
- Use `.card` class for content sections
- Apply consistent padding/margins
- Update tables/charts with new styling

### Phase 6: Responsive & Polish
- Test on mobile (< 768px)
- Test on tablet (768px - 1024px)
- Add smooth transitions
- Optimize loading states
- Add hover effects
- Test dark mode (if enabled)

## Example Sidebar Navigation Structure

```vue
<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo">
        <h2>Company Name</h2>
      </div>
    </div>

    <nav class="sidebar-nav">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="nav-item"
        :class="{ active: $route.path === item.path }"
      >
        <span class="nav-icon" v-html="item.icon"></span>
        <span class="nav-label">{{ item.label }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <div class="user-profile">
        <div class="avatar">JD</div>
        <div class="user-info">
          <div class="user-name">John Doe</div>
          <div class="user-role">Admin</div>
        </div>
      </div>
    </div>
  </aside>
</template>
```

## Example Card-Based Content

```vue
<template>
  <div class="content-container">
    <div class="page-header">
      <h1>Dashboard</h1>
      <Breadcrumbs />
    </div>

    <div class="cards-grid">
      <div class="card">
        <div class="card-header">
          <h3>Section Title</h3>
        </div>
        <div class="card-body">
          <!-- Content here -->
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.content-container {
  padding: var(--space-xl);
  max-width: 1400px;
}

.page-header {
  margin-bottom: var(--space-xl);
}

.card {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: var(--space-lg);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
</style>
```

## Icons

Use these SVG icon paths (or integrate an icon library like Heroicons):

```javascript
const icons = {
  home: '<svg>...</svg>',
  inventory: '<svg>...</svg>',
  orders: '<svg>...</svg>',
  chart: '<svg>...</svg>',
  settings: '<svg>...</svg>',
}
```

Or install: `npm install @heroicons/vue`

## Quality Checklist

Before completing the redesign, verify:

- [ ] Sidebar navigation is functional on all routes
- [ ] Mobile responsive (hamburger menu works)
- [ ] All spacing uses CSS variables consistently
- [ ] Colors match design system palette
- [ ] Active route is visually indicated
- [ ] Cards have consistent border-radius and shadows
- [ ] Typography hierarchy is clear
- [ ] Hover states are smooth and visible
- [ ] No layout shifts or jarring transitions
- [ ] All views have been updated
- [ ] Breadcrumbs are accurate
- [ ] User profile section is visible
- [ ] Logo/branding is prominent

## Testing in Browser

After applying changes:
1. Start dev server: `npm run dev`
2. Test each route in sidebar
3. Resize browser to test responsive breakpoints
4. Check hover states and transitions
5. Verify mobile menu functionality
6. Test with different content lengths
7. Check for visual consistency across all pages

## Common Pitfalls to Avoid

1. **Inconsistent spacing** - Always use CSS variable scale
2. **Hardcoded colors** - Use CSS variables for all colors
3. **Missing mobile menu** - Sidebar must work on mobile
4. **Poor contrast** - Ensure text is readable on backgrounds
5. **Broken routes** - Test all navigation links
6. **Layout shifts** - Use consistent heights for nav items
7. **Forgotten views** - Update ALL view components
8. **No loading states** - Add skeleton loaders where needed

## Dark Mode Implementation (Optional)

If `--dark-mode` flag is used:

```css
[data-theme="dark"] {
  --bg-primary: #0f1117;
  --bg-secondary: #1a1d25;
  --bg-sidebar: #0a0c10;
  --text-primary: #e5e7eb;
  --text-secondary: #9ca3af;
  --border-color: #2d3748;
}
```

Add theme toggle button in sidebar footer.

## Expected Outcome

A professionally redesigned Vue 3 application featuring:
- ✅ Modern vertical sidebar navigation with icons
- ✅ Consistent spacing throughout (using 8px base scale)
- ✅ Card-based content layout
- ✅ Professional color palette
- ✅ Smooth transitions and hover effects
- ✅ Mobile-responsive design
- ✅ Clean typography hierarchy
- ✅ Polished, production-ready UI

## Notes

- This skill uses the **vue-expert** subagent for Vue file modifications
- Backup your work before running (create a git branch)
- The redesign maintains all existing functionality
- Only the visual layer is modified, no business logic changes
- Icons can be customized per project needs
- Color palette can be adjusted to match brand guidelines
