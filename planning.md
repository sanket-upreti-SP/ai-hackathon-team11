# ShortPoint Standalone - Dashboard Implementation Plan

Based on the `dashboard.svg` design reference and specifications, here's my detailed plan focusing on the admin dashboard with Zustand state management:

## Dashboard Design Analysis

From the specifications and design references, the dashboard should have:

**Layout Structure (1440x980px reference):**
- **Fixed Left Sidebar**: 230px width, white background with subtle border (#DEEFFF)
- **Main Content Area**: Fluid width with light gray background (#F5F6FA)  
- **Top Header**: Full width with white background, search, user profile, notifications
- **Card Grid**: Responsive layout displaying site collections as cards

**Key Visual Elements:**
- ShortPoint logo (128x22px) in sidebar header
- Site collection cards with shadows and spacing
- Primary blue (#3161D1) for branding and actions
- Secondary blue (#5774A8) for navigation text
- Light blue (#E7F5FF) for active states

## Detailed Implementation Plan

### Phase 1: Foundation & State Management

**1. Zustand Setup** ⚡ *Starting with this*
- Install Zustand for client-side state management
- Create stores for:
  - `auth-store.ts` - User authentication state
  - `tenant-store.ts` - Current tenant and sites data
  - `dashboard-store.ts` - Dashboard-specific state (selected sites, filters)
  - `ui-store.ts` - UI state (sidebar collapsed, modals, notifications)

**2. ShortPoint Theme Configuration**
- Extend Tailwind config with ShortPoint design system colors
- Set up CSS custom properties for consistent theming
- Configure Inter font family and typography scales
- Add design system utilities for spacing and shadows

**3. Mock Data Structure**
```typescript
// Mock data for development
interface Tenant {
  id: string;
  name: string;
  slug: string;
  sites: Site[];
}

interface Site {
  id: string;
  name: string;
  department: string;
  status: 'active' | 'draft' | 'archived';
  lastModified: Date;
  pageCount: number;
  teamMembers: number;
}
```

### Phase 2: Core Layout Components

**4. Dashboard Layout Foundation**
```
src/
├── components/
│   ├── layout/
│   │   ├── dashboard-layout.tsx     # Main layout wrapper
│   │   ├── sidebar.tsx              # Fixed left navigation
│   │   ├── header.tsx               # Top header bar
│   │   └── main-content.tsx         # Content area wrapper
```

**5. Sidebar Navigation**
- ShortPoint logo (clickable, links to dashboard)
- Navigation menu items:
  - **Sites** (with active indicator)
  - **Tenant Configuration**
  - **Licensing Configuration** 
  - **Support**
- Active state styling: light blue background (#E7F5FF), no borders
- Hover states with 50% opacity light blue

**6. Header Component**
- Left: Breadcrumb navigation
- Center: Global search functionality
- Right: Notifications bell, user profile dropdown
- Consistent with 1440px design width

### Phase 3: Dashboard Content

**7. Site Collections Cards**
- Responsive CSS Grid layout (auto-fit, minmax)
- Each card displays:
  - Department name and icon
  - Site status indicator
  - Last modified date
  - Quick action buttons (Edit, View, Settings)
- Card hover effects and shadows
- "Create New Site" card with plus icon

**8. Dashboard Routes Setup**
```
app/
├── (tenant)/
│   ├── dashboard/
│   │   ├── page.tsx              # Main dashboard
│   │   ├── sites/
│   │   │   └── page.tsx          # Sites overview
│   │   ├── tenant-config/
│   │   ├── licensing/
│   │   └── support/
│   └── layout.tsx                # Tenant-level layout
```

### Phase 4: Interactive Features

**9. Site Management**
- Create site modal with form validation
- Site settings dropdown menus
- Bulk actions for multiple sites
- Search and filter functionality

**10. Responsive Implementation**
- Mobile: Sidebar collapses to hamburger menu
- Tablet: Condensed card layout
- Desktop: Full layout as per design
- Touch-optimized controls for mobile

## Key Implementation Details

**Zustand Stores Structure:**
```typescript
// dashboard-store.ts
interface DashboardState {
  sites: Site[];
  selectedSites: string[];
  searchQuery: string;
  filterBy: 'all' | 'active' | 'draft' | 'archived';
  viewMode: 'cards' | 'list';
  isLoading: boolean;
}

// ui-store.ts  
interface UIState {
  sidebarCollapsed: boolean;
  activeModal: string | null;
  notifications: Notification[];
  theme: 'light' | 'dark';
}
```

**Component Architecture:**
- Atomic design approach with shadcn/ui base components
- Custom ShortPoint-themed components
- Proper TypeScript interfaces for all props
- Accessibility considerations (ARIA labels, keyboard navigation)

**Styling Approach:**
- Tailwind CSS with custom ShortPoint theme extension
- CSS Grid for responsive card layouts
- CSS custom properties for dynamic theming
- Mobile-first responsive design

## PRIORITY: Design Fixes Required

**URGENT: Dashboard layout doesn't match dashboard.svg reference**

### Issues to Fix:
1. **Header Layout**: Search bar, notification icon, and avatar positioning/styling incorrect
2. **Sidebar**: Height, footer, and content placement off from reference design  
3. **Body/Main Content**: Completely different layout from dashboard.svg
4. **Overall Structure**: Need to match exact design from dashboard.svg

### Next Steps:
1. **Fix header design** - Match search bar, notifications, user avatar layout from dashboard.svg
2. **Fix sidebar design** - Correct height, footer positioning, content spacing
3. **Fix main content area** - Match the exact layout and spacing from reference
4. **Create individual route pages** - Each route (/dashboard/sites, /dashboard/tenant-config, etc.) with same sidebar but different active states
5. **Ensure design consistency** across all routes

## Current TODO List

- [x] Create detailed implementation plan
- [x] Install Zustand and set up state management stores  
- [x] Set up ShortPoint design system theme configuration
- [x] Create comprehensive mock data for dashboard
- [x] Build core dashboard layout components
- [x] Create left sidebar with navigation
- [x] Build top header bar
- [x] Implement card-based site collections layout
- [x] Set up Next.js App Router structure
- [ ] **PRIORITY: Fix design to match dashboard.svg exactly**
- [ ] Create individual route pages with proper active states
- [ ] Create site management interfaces
- [ ] Implement responsive design breakpoints
