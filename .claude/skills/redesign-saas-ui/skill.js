#!/usr/bin/env node

/**
 * Redesign SaaS UI Skill
 * Transforms Vue 3 apps into modern SaaS-style interfaces with sidebar navigation
 */

const args = process.argv.slice(2);
const hasPreview = args.includes('--preview');
const hasDarkMode = args.includes('--dark-mode');

// Output instructions for Claude
console.log('SKILL: redesign-saas-ui');
console.log('');
console.log('Options:');
console.log(`  Preview Mode: ${hasPreview ? 'YES' : 'NO'}`);
console.log(`  Dark Mode: ${hasDarkMode ? 'YES' : 'NO'}`);
console.log('');
console.log('Instructions for Claude:');
console.log('');
console.log('You are tasked with redesigning this Vue 3 application into a modern SaaS-style interface.');
console.log('Follow these steps carefully:');
console.log('');
console.log('## Phase 1: Analysis & Planning');
console.log('');
console.log('1. Read the current App.vue file to understand the layout structure');
console.log('2. Identify all routes by reading the router configuration (main.js or router.js)');
console.log('3. List all view components that will need updates');
console.log('4. Note the current navigation structure (likely top nav bar)');
console.log('');

if (hasPreview) {
  console.log('## Phase 2: Generate Design Preview');
  console.log('');
  console.log('Before making changes, create a design preview document showing:');
  console.log('- ASCII mockup of the new sidebar layout');
  console.log('- Color palette with hex codes');
  console.log('- Spacing specifications');
  console.log('- Typography scale');
  console.log('- Component style examples');
  console.log('');
  console.log('Present this to the user for approval before proceeding.');
  console.log('');
}

console.log('## Phase 3: Create Sidebar Component');
console.log('');
console.log('DELEGATE TO vue-expert: Create client/src/components/SidebarNav.vue with:');
console.log('- Dark sidebar background (#1a1d21)');
console.log('- Width: 240px');
console.log('- Logo/brand section at top');
console.log('- Navigation items with icons (use inline SVG or Heroicons)');
console.log('- Active route highlighting (3px left border + background)');
console.log('- User profile section at bottom');
console.log('- Smooth hover transitions');
console.log('');
console.log('Navigation items should match existing routes:');
console.log('- Extract route names from router configuration');
console.log('- Add appropriate icons for each route');
console.log('- Use router-link for navigation');
console.log('');
console.log('## Phase 4: Create Layout Wrapper');
console.log('');
console.log('DELEGATE TO vue-expert: Create client/src/components/MainLayout.vue with:');
console.log('- CSS Grid layout: sidebar (240px) | content (1fr)');
console.log('- Responsive: collapse sidebar on mobile (<768px)');
console.log('- Mobile hamburger menu');
console.log('- Slot for main content');
console.log('');
console.log('## Phase 5: Update Root App.vue');
console.log('');
console.log('DELEGATE TO vue-expert: Update client/src/App.vue:');
console.log('1. Import MainLayout and SidebarNav components');
console.log('2. Replace top nav structure with sidebar layout');
console.log('3. Add CSS variables for design system in <style>:');
console.log('   - Colors (backgrounds, text, borders, accent, status)');
console.log('   - Spacing scale (xs:4px, sm:8px, md:16px, lg:24px, xl:32px, 2xl:48px)');
console.log('   - Typography (font families, sizes)');
console.log('   - Border radius (4px, 6px, 8px)');
console.log('   - Shadows (subtle elevation)');
console.log('4. Remove old top nav styles');
console.log('5. Update router-view container styling');
console.log('');

if (hasDarkMode) {
  console.log('6. Add dark mode CSS variables in [data-theme="dark"] selector');
  console.log('7. Add theme toggle functionality');
  console.log('');
}

console.log('## Phase 6: Create Breadcrumbs Component (Optional but Recommended)');
console.log('');
console.log('DELEGATE TO vue-expert: Create client/src/components/Breadcrumbs.vue:');
console.log('- Show current route hierarchy');
console.log('- Home icon + route segments');
console.log('- Clickable navigation');
console.log('- Use router meta data for labels');
console.log('');
console.log('## Phase 7: Update All View Components');
console.log('');
console.log('For EACH view component (Dashboard.vue, Inventory.vue, Orders.vue, etc.):');
console.log('');
console.log('DELEGATE TO vue-expert for each file:');
console.log('1. Wrap template content in <div class="content-container">');
console.log('2. Add <div class="page-header"> with page title and breadcrumbs');
console.log('3. Wrap content sections in <div class="card">');
console.log('4. Update existing styles to use CSS variables:');
console.log('   - Replace hardcoded colors with var(--color-name)');
console.log('   - Replace hardcoded spacing with var(--space-size)');
console.log('   - Add border-radius: 8px to cards');
console.log('   - Add subtle shadows: box-shadow: 0 1px 3px rgba(0,0,0,0.1)');
console.log('5. Update table styles with modern design:');
console.log('   - Border-collapse');
console.log('   - Striped rows');
console.log('   - Hover effects');
console.log('6. Update button styles to be consistent');
console.log('7. Add smooth transitions (transition: all 0.2s ease)');
console.log('');
console.log('## Phase 8: Mobile Responsiveness');
console.log('');
console.log('DELEGATE TO vue-expert: Update SidebarNav.vue and MainLayout.vue:');
console.log('1. Add media query for mobile (<768px):');
console.log('   - Sidebar: position: fixed, transform: translateX(-100%), z-index: 50');
console.log('   - Show hamburger menu button');
console.log('   - Sidebar slides in when menu opened');
console.log('   - Add backdrop overlay');
console.log('2. Add media query for tablet (768px - 1024px):');
console.log('   - Adjust spacing');
console.log('   - Optimize layout');
console.log('');
console.log('## Phase 9: Remove Old Navigation');
console.log('');
console.log('1. Remove old top navigation component files (if separate)');
console.log('2. Clean up unused CSS in App.vue');
console.log('3. Remove old navigation-related imports');
console.log('');
console.log('## Phase 10: Testing & Refinement');
console.log('');
console.log('1. Start the dev server: npm run dev');
console.log('2. Use Playwright to navigate and screenshot each route:');
console.log('   - Test sidebar navigation works');
console.log('   - Verify active route highlighting');
console.log('   - Test mobile menu');
console.log('   - Check responsive breakpoints');
console.log('3. Verify visual consistency across all pages');
console.log('4. Check for any console errors');
console.log('5. Test hover states and transitions');
console.log('');
console.log('## Quality Checklist');
console.log('');
console.log('Verify before completing:');
console.log('- [ ] All routes accessible from sidebar');
console.log('- [ ] Active route visually indicated');
console.log('- [ ] Mobile hamburger menu functional');
console.log('- [ ] All pages use consistent spacing (CSS variables)');
console.log('- [ ] All pages use consistent colors (CSS variables)');
console.log('- [ ] Cards have consistent styling');
console.log('- [ ] Typography hierarchy is clear');
console.log('- [ ] Hover states are smooth');
console.log('- [ ] No layout shifts');
console.log('- [ ] Responsive at all breakpoints');

if (hasDarkMode) {
  console.log('- [ ] Dark mode toggle works');
  console.log('- [ ] Dark mode colors are readable');
}

console.log('');
console.log('## Implementation Notes');
console.log('');
console.log('- Use vue-expert subagent for ALL .vue file modifications');
console.log('- Make changes incrementally (one component at a time)');
console.log('- Test after each major phase');
console.log('- Keep existing functionality intact (only visual changes)');
console.log('- Use the existing FilterBar if present, but restyle it');
console.log('- Maintain all existing computed properties and methods');
console.log('- Only modify template and style sections, not script logic');
console.log('');
console.log('## Color Palette to Use');
console.log('');
console.log('Backgrounds:');
console.log('  --bg-primary: #ffffff');
console.log('  --bg-secondary: #f8f9fa');
console.log('  --bg-sidebar: #1a1d21');
console.log('  --bg-hover: #f3f4f6');
console.log('');
console.log('Text:');
console.log('  --text-primary: #111827');
console.log('  --text-secondary: #6b7280');
console.log('  --text-tertiary: #9ca3af');
console.log('  --text-inverse: #ffffff');
console.log('');
console.log('Borders:');
console.log('  --border-color: #e5e7eb');
console.log('  --border-color-dark: #d1d5db');
console.log('');
console.log('Accent:');
console.log('  --accent-primary: #3b82f6');
console.log('  --accent-hover: #2563eb');
console.log('  --accent-light: #dbeafe');
console.log('');
console.log('Status:');
console.log('  --success: #10b981');
console.log('  --warning: #f59e0b');
console.log('  --error: #ef4444');
console.log('  --info: #3b82f6');
console.log('');
console.log('Spacing:');
console.log('  --space-xs: 4px');
console.log('  --space-sm: 8px');
console.log('  --space-md: 16px');
console.log('  --space-lg: 24px');
console.log('  --space-xl: 32px');
console.log('  --space-2xl: 48px');
console.log('');
console.log('BEGIN REDESIGN NOW.');
console.log('Report progress after each phase.');
