# Fix Plan - Dashboard Improvements

## Overview
Implementing user feedback to enhance the dashboard with proper design references, routing, and functionality improvements.

## 1. User Profile Settings Route & Page
**Reference**: `account-settings.png`
**Tasks**:
- [ ] Create `/dashboard/profile` or `/dashboard/settings` route
- [ ] Design profile settings page matching account-settings.png layout
- [ ] Implement form sections: Personal Info, Account Settings, Security
- [ ] Add profile avatar upload/change functionality
- [ ] Include save/cancel buttons with proper form handling
- [ ] Update sidebar navigation to include Profile/Settings link

## 2. Licensing Route Body Redesign
**Reference**: `licensing.png`
**Tasks**:
- [ ] Analyze licensing.png design layout
- [ ] Redesign licensing page body to match reference image
- [ ] Keep existing header and sidebar unchanged
- [ ] Update plan cards, pricing layout, features display
- [ ] Implement proper spacing, typography, and visual hierarchy
- [ ] Ensure responsive design compatibility

## 3. Tenant Settings Route Redesign
**Reference**: `tenant.png`
**Tasks**:
- [ ] Analyze tenant.png design layout
- [ ] Completely redesign tenant configuration page
- [ ] Implement sections shown in reference image
- [ ] Add proper form fields, settings panels
- [ ] Include tenant-specific configurations
- [ ] Maintain consistent design system usage

## 4. Sites Dashboard Enhancements
**Tasks**:
- [ ] Add template preview images to existing site cards
- [ ] Display template name below each image
- [ ] Show tenant URL for each site
- [ ] Make site cards clickable (navigate to template page)
- [ ] Create template preview pages/routes
- [ ] Implement proper hover states and interactions
- [ ] Ensure responsive grid layout is maintained

## 5. Sidebar Footer Removal
**Tasks**:
- [ ] Remove "ShortPoint Standalone v1.0" footer text from sidebar
- [ ] Clean up sidebar layout spacing
- [ ] Ensure sidebar height and alignment remain proper

## Implementation Priority
1. **High Priority**: Sidebar footer removal (quick fix)
2. **High Priority**: Sites dashboard template images and clickability
3. **Medium Priority**: Licensing page body redesign
4. **Medium Priority**: Tenant settings page redesign
5. **Medium Priority**: User profile settings route and page

## Technical Considerations
- Maintain existing Zustand state management
- Keep current routing structure intact
- Preserve design system consistency
- Ensure all changes are responsive
- Update mock data as needed for new features
- Add proper TypeScript types for new interfaces

## Files to Modify
### Core Layout
- `apps/web/src/components/layout/sidebar.tsx` (remove footer)
- `apps/web/src/app/dashboard/page.tsx` (add template images, clickability)

### New Routes & Pages
- `apps/web/src/app/dashboard/profile/page.tsx` (new)
- `apps/web/src/app/dashboard/licensing/page.tsx` (redesign)
- `apps/web/src/app/dashboard/tenant-config/page.tsx` (redesign)

### Components & Types
- Site card components (add template images)
- Mock data updates for templates
- New TypeScript interfaces as needed

## Success Criteria
- [ ] All reference designs accurately implemented
- [ ] Site cards are fully interactive and navigable
- [ ] User can access profile settings
- [ ] Licensing page matches reference image
- [ ] Tenant settings page matches reference image
- [ ] Sidebar footer is removed
- [ ] All functionality works without breaking existing features
- [ ] Responsive design is maintained across all changes
