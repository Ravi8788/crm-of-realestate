🎨 ImpulseCRM — Figma AI Master Prompt
Real Estate CRM & Field Sales Management Platform
Client: ImpulseMacro Innovation Private Limited
---
> **How to use:**
> Open Figma → Use "Figma AI" or any AI design plugin (Galileo AI, Diagram, Magician, etc.)
> Paste one FRAME PROMPT at a time.
> Start with the Design System frame first — it anchors every other screen.
---
🎨 MASTER STYLE PROMPT
> Paste this as the base context before every individual prompt.
```
Design style: Premium enterprise SaaS dashboard. Clean, modern, data-dense but not cluttered.
Inspired by: Salesforce Lightning, HubSpot CRM, Linear, Notion, and modern PropTech platforms.

Brand: ImpulseCRM by ImpulseMacro Innovation Private Limited
Tagline: Manage Leads. Track Sales. Close Deals.

COLOR SYSTEM:
- Primary: #1E3A8A (deep navy blue)
- Accent / Interactive: #3B82F6 (electric blue)
- Light blue tint: #EFF6FF (page background)
- White: #FFFFFF (cards)
- Sidebar bg: #0F1F4B (deep navy)
- Success: #10B981
- Warning: #F59E0B
- Danger: #EF4444
- Purple accent: #8B5CF6
- Text primary: #0F172A
- Text secondary: #64748B
- Border: #E2E8F0

TYPOGRAPHY:
- Display / Headings: Plus Jakarta Sans — Bold, SemiBold
- Body / Labels: DM Sans — Regular, Medium
- Codes / IDs / Numbers: JetBrains Mono — Regular

COMPONENT STYLE:
- Border radius: 12px (cards), 8px (buttons/inputs), 6px (badges/chips)
- Card shadow: 0px 4px 24px rgba(30, 58, 138, 0.08)
- Glassmorphism cards: white 70% opacity, backdrop blur, subtle white border
- Buttons: rounded pill shape (border-radius: 100px) for primary CTAs
- Icons: Lucide icon set — 20px, stroke-width 1.5

LAYOUT GRID:
- Frame size: 1440 x 900px (desktop), 375 x 812px (mobile)
- Columns: 12-column grid, 24px gutters, 32px margins
- Sidebar: 260px fixed left
- Top navbar: 64px height
- Content area: remaining space after sidebar

VISUAL LANGUAGE:
- Glassmorphism for KPI hero cards
- Gradient fills for icon containers and accent elements
- Subtle dot/grid pattern on page backgrounds
- Depth through layered shadows (not flat design)
- White space used generously — breathable layouts
- Colored left-border accents on active sidebar items
- Data tables with alternating row shading (#F8FAFC every other row)
```
---
📐 FRAME 1 — Design System / Component Library Page
```
Create a Figma design system page titled "ImpulseCRM — Design System".

Layout this page with clearly labeled sections:

SECTION 1 — COLOR PALETTE
Show swatches in a horizontal row with hex labels:
- Primary Navy #1E3A8A
- Electric Blue #3B82F6
- Sky Blue #60A5FA
- Light Blue bg #EFF6FF
- Success Green #10B981
- Warning Amber #F59E0B
- Danger Red #EF4444
- Purple #8B5CF6
- Text Dark #0F172A
- Text Muted #64748B
- Border #E2E8F0
- White #FFFFFF
- Sidebar Dark #0F1F4B

Show 5 gradient swatches:
- Blue gradient: #1E3A8A → #3B82F6 (135deg)
- Green gradient: #059669 → #10B981
- Amber gradient: #D97706 → #F59E0B
- Red gradient: #DC2626 → #EF4444
- Purple gradient: #6D28D9 → #8B5CF6

SECTION 2 — TYPOGRAPHY SCALE
Show text samples for each style:
- H1: Plus Jakarta Sans Bold 32px — "Real Estate CRM"
- H2: Plus Jakarta Sans SemiBold 24px — "Lead Management"
- H3: Plus Jakarta Sans SemiBold 18px — "Today's Performance"
- H4: Plus Jakarta Sans Medium 16px — "Active Leads"
- Body Large: DM Sans Regular 15px — "Manage your real estate sales pipeline..."
- Body: DM Sans Regular 14px — "Last activity 2 hours ago"
- Label: DM Sans Medium 12px — "LEAD STATUS"
- Caption: DM Sans Regular 11px — "Created on 12 June 2025"
- Mono: JetBrains Mono Regular 13px — "#LD-00234 | +91-98765-43210"

SECTION 3 — BUTTON COMPONENTS
Show variants:
- Primary button (blue gradient fill, white text, pill shape, 40px height)
- Secondary button (blue border, blue text, white fill)
- Ghost button (no border, blue text)
- Danger button (red gradient)
- Icon + label button (with left icon)
- Icon-only button (square, 36px)
- Loading state button (spinner inside)
Each in: Default / Hover / Pressed / Disabled states

SECTION 4 — INPUT COMPONENTS
- Text input (label above, placeholder, focus state with blue ring)
- Search input (search icon inside left)
- Select/Dropdown input
- Textarea (3 rows)
- Date picker input
- Phone number input (with +91 prefix)
States: Default / Focused / Error / Disabled

SECTION 5 — STATUS BADGE CHIPS
Show all lead status chips (pill shaped, 24px height):
- New: #DBEAFE bg, #1E40AF text
- Contacted: #E0E7FF bg, #4338CA text
- Interested: #CFFAFE bg, #0E7490 text
- Site Visit: #FEF3C7 bg, #92400E text
- Negotiation: #FFEDD5 bg, #9A3412 text
- Closed: #D1FAE5 bg, #065F46 text
- Lost: #FEE2E2 bg, #991B1B text

Also show:
- Source badges: Meta Ads (blue), IVR (purple), Walk-in (green), Reference (amber), Website (indigo)
- Priority badges: High (red), Medium (amber), Low (green)
- Salesman status: Online (green dot), Offline (grey dot), In Meeting (amber dot), On Visit (blue dot)

SECTION 6 — CARD COMPONENTS
Show 4 card variants:
- Standard white card (12px radius, shadow)
- Glass card (semi-transparent, blur effect)
- KPI metric card (gradient icon left, metric right)
- Stat card (number large, trend indicator, sparkline)

SECTION 7 — DATA TABLE ROW
Show a table with 3 rows:
- Header row (grey bg, uppercase label, 12px)
- Default data row (white bg)
- Hover row state (light blue tint)
- Selected row state (blue left border)

SECTION 8 — ICON LIBRARY
Show a grid of 30 Lucide icons used in the app, labeled:
LayoutDashboard, Users, Building2, MapPin, CalendarCheck, Phone, MessageSquare,
BarChart3, TrendingUp, Bell, Settings, Search, Plus, ChevronRight, Eye,
Download, Upload, Filter, SortAsc, MoreVertical, Check, X, AlertCircle,
Clock, Star, Briefcase, UserCheck, Home, Map, Activity

SECTION 9 — NAVIGATION COMPONENTS
- Sidebar item: default state (grey icon + text)
- Sidebar item: active state (blue left border, blue icon, white text, blue tinted bg)
- Sidebar item: hover state
- Tab bar: active + inactive tabs
- Breadcrumb component
- Pagination component (prev/next + page numbers)
```
---
📐 FRAME 2 — Sidebar + Top Navbar (Master Layout)
```
Design a 1440x900px frame titled "App Shell — Sidebar + Navbar".

LEFT SIDEBAR (260px wide, full height, bg #0F1F4B):

TOP SECTION:
- ImpulseCRM logo area (32px from top, 24px from left):
  - Blue lightning bolt icon (20x20px, electric blue)
  - "ImpulseCRM" text: Plus Jakarta Sans Bold 18px, white
  - Below: "Manage Leads. Track Sales." DM Sans 11px, #64748B

- Divider line (1px, rgba white 10%, 24px margin top/bottom)

NAVIGATION (with section labels):
Section label style: DM Sans Medium 10px, #475569, uppercase, letter-spacing 1px

OVERVIEW section label
  → Dashboard (LayoutDashboard icon) — show as ACTIVE state
    Active: left border 3px #3B82F6, bg rgba(59,130,246,0.15), text white, icon blue

SALES section label
  → Lead Management (Users icon) — default state
  → Customers (UserCheck icon)
  → Sales Team (Briefcase icon)

OPERATIONS section label
  → Live Tracking (MapPin icon) — show "LIVE" badge (red pulsing dot + text)
  → Attendance (CalendarCheck icon)
  → Site Visits (Building2 icon)
  → Call Logs (Phone icon)

MARKETING section label
  → WhatsApp Automation (MessageSquare icon) — show "3" badge (green circle)
  → Meta Ads (BarChart3 icon)

MANAGEMENT section label
  → Properties (Home icon)
  → Reports & Analytics (TrendingUp icon)
  → Notifications (Bell icon) — show "12" badge (red circle, white number)
  → Settings (Settings icon)

Nav item specs: 40px height, 16px horizontal padding, icon 18px, text DM Sans Medium 14px
Default text: #94A3B8, default icon: #64748B

BOTTOM of sidebar:
  - Divider
  - User profile card:
    - Avatar circle (36px, initials "RS", blue gradient bg)
    - "Rahul Sharma" — DM Sans Medium 14px, white
    - "Super Admin" — pill badge (#3B82F6 bg, white text, 10px)
    - Logout icon button (right side, LogOut icon, #64748B)

---

TOP NAVBAR (full width minus sidebar, 64px height, white bg, bottom border #E2E8F0):

LEFT: 
  - Page title "Dashboard" — Plus Jakarta Sans SemiBold 18px, #0F172A
  - Breadcrumb below: "ImpulseCRM / Dashboard" — DM Sans 12px, #64748B

CENTER:
  - Search bar (400px wide, rounded 8px, border #E2E8F0, bg #F8FAFC)
  - Search icon inside (left, #94A3B8)
  - Placeholder: "Search leads, properties, customers..." 
  - Right side of search: "⌘K" keyboard shortcut badge (grey pill)

RIGHT SIDE (items spaced 16px apart):
  - "+ New Lead" button (blue gradient fill, white, pill, 36px height, Plus icon + text)
  - Notification bell icon (Bell, 20px, #64748B) with red dot (8px) top-right
  - Dark mode toggle (sun/moon icon, 32px circle button)
  - Divider (1px vertical, #E2E8F0)
  - User avatar (32px circle, initials "RS", gradient) with chevron-down
    Hovering shows dropdown: Profile / Settings / Logout

Annotate all spacing values and component names.
```
---
📐 FRAME 3 — Dashboard Page
```
Design a 1440x900px frame titled "Dashboard — Home".
Use the sidebar and navbar from Frame 2. Content area starts at x:260, y:64.

PAGE HEADER (content area top, 32px padding):
- "Good Morning, Rahul 👋" — Plus Jakarta Sans Bold 24px
- "Monday, 9 June 2025 · Here's what's happening with your sales today." — DM Sans 14px muted

---ROW 1: KPI CARDS (6 equal columns, 16px gap)---
Each card: white bg, 12px radius, shadow, 20px padding, 100px height

Card anatomy:
LEFT: gradient icon square (40x40px, 8px radius) with white Lucide icon inside
RIGHT: 
  - Metric label: DM Sans Medium 12px, #64748B, uppercase
  - Large number: Plus Jakarta Sans Bold 28px, #0F172A
  - Trend badge below: small pill — green "▲ 12.5%" or red "▼ 2.4%", 11px

Design all 6 cards:
1. Total Leads | 847 | ▲ 12.5% | Blue gradient icon (Users)
2. New Leads Today | 24 | ▲ 8.3% | Purple gradient icon (UserPlus)
3. Active Leads | 312 | ▲ 5.1% | Cyan gradient icon (Activity)
4. Site Visits | 38 | ▼ 2.4% | Amber gradient icon (Building2)
5. Bookings | 14 | ▲ 22% | Green gradient icon (CheckCircle)
6. Revenue | ₹2.4 Cr | ▲ 18.7% | Blue gradient icon (TrendingUp)

---ROW 2: CHARTS (2 columns)---

LEFT CHART (60% width): Revenue Overview Card
- Card with header: "Revenue Overview" (SemiBold 16px) + tab pills (Monthly/Quarterly/Yearly)
- Area chart visualization (drawn as a design mock):
  - Two line areas: solid blue "Actual" and dashed grey "Target"
  - Blue gradient fill under actual line (top #3B82F6, bottom transparent)
  - X axis: Jan–Dec labels
  - Y axis: ₹0 – ₹50L
  - Custom tooltip bubble: "March · ₹42.5L" white card with shadow
  - Chart legend bottom: colored dots + labels

RIGHT CHART (40% width): Lead Sources Card
- Card: "Lead Sources" header
- Donut/Pie chart in center (designed as graphic):
  - 6 colored segments
  - Center text: "847" (large) + "Total Leads" (small)
- Legend list below chart:
  - Colored dot + Source name + Percentage + Count
  - Meta Ads 35% — 297
  - Reference 20% — 169
  - IVR 15% — 127
  - Website 12% — 102
  - Walk-in 10% — 85
  - Others 8% — 67

---ROW 3: FUNNEL + TOP PERFORMERS---

LEFT (50%): "Lead Conversion Funnel" card
Design a visual funnel (top to bottom, getting narrower):
- Stage 1: Total Leads — 847 — 100% — widest, blue #1E3A8A
- Stage 2: Contacted — 623 — 73.6% — slightly narrower
- Stage 3: Interested — 412 — 48.6% — narrower
- Stage 4: Site Visit — 156 — 18.4% — narrower
- Stage 5: Negotiation — 89 — 10.5% — narrower
- Stage 6: Closed — 47 — 5.5% — narrowest, darkest blue
Each stage: trapezoid shape, lighter blue for higher stages, count + % on right side

RIGHT (50%): "Top Performers" card
Ranked list, 5 items:
- #1: Gold medal 🥇 | Avatar (RS) | Rahul Sharma | Progress bar 82% | ₹48.2L
- #2: Silver 🥈 | Avatar | Priya Patel | Progress bar 71% | ₹41.5L
- #3: Bronze 🥉 | Avatar | Amit Kumar | Progress bar 63% | ₹36.8L
- #4: Avatar | Sneha Joshi | Progress bar 54% | ₹31.2L
- #5: Avatar | Vikram Singh | Progress bar 45% | ₹26.5L
Bar colors: blue (#3B82F6), full width = ₹60L target

---ROW 4: THREE COLUMNS (Today's Followups + Site Visits + Activity)---

LEFT: "Today's Follow-ups" card (6 items)
Each item (48px height, border-bottom):
- Avatar initials circle + Name + Phone (mono) + Time badge + "Call" icon button (blue)
- Overdue items: red left-border tint
Items: Suresh M. | Kavita R. | Deepak S. | Anita P. | Rajan T. | Meera K.

CENTER: "Upcoming Site Visits" card
Each item: Property name (bold) + Customer name + Time + Salesman avatar + Status chip
Properties: Green Valley, Sky Tower, Lotus Heights (show 4 items)

RIGHT: "Recent Activity" vertical timeline
- Connecting dotted vertical line
- 6 activity items with icons:
  🔵 Amit assigned Lead #234 — 2 mins ago
  🟢 Raj completed Site Visit — 15 mins ago
  🟡 Booking confirmed — Green Valley — 1 hr ago
  🔵 Priya called Suresh Mehta — 2 hrs ago
  🟣 New Meta lead received — 3 hrs ago
  🔴 Lead lost — Budget mismatch — 4 hrs ago

Make this dashboard stunning. Use subtle dot pattern on bg. Every card has hover depth effect shown via shadow variation.
```
---
📐 FRAME 4 — Lead Management Page
```
Design a 1440x900px frame titled "Lead Management — CRM Table".

PAGE HEADER:
- "Lead Management" — H2 bold
- Badge: "847 Total Leads" (blue pill, right of title)
- Right side: [+ Add Lead] [Import CSV] [Export ↓] buttons

STATUS TABS (below header, horizontal):
All(847) | New(20) | Contacted(18) | Interested(22) | Site Visit(15) | Negotiation(12) | Closed(8) | Lost(5)
Active tab: blue underline + blue text. Others: muted.

FILTER BAR (below tabs, 48px height, light grey bg, rounded):
🔍 Search input | Source ▼ | Salesman ▼ | Budget Range ▼ | Date ▼ | [🔧 More Filters]

LEAD TABLE:
Header row: grey bg (#F8FAFC), 12px uppercase labels, #64748B
Columns widths (approximate):
□ | Lead ID | Name | Phone | Budget | Property | Source | Salesman | Status | Last Activity | ⋮

Show 8 data rows with realistic data:
Row 1: □ | #LD-001 | Suresh Mehta + avatar | +91-98765-43210 | ₹85L | 3BHK Apartment | Meta Ads badge | Rahul S. avatar | [Interested chip] | 2 hrs ago | ⋮
Row 2: □ | #LD-002 | Kavita Rao | +91-87654-32109 | ₹1.2Cr | Villa | Reference | Priya P. | [Site Visit chip] | 1 day ago | ⋮
Row 3: □ | #LD-003 | Deepak Singh | +91-76543-21098 | ₹45L | 2BHK | IVR | Amit K. | [New chip] | 3 hrs ago | ⋮
(continue with 5 more rows, varying all fields)

Row hover: light blue tint (#EFF6FF) with subtle row lift
Selected row: blue left border (3px)

BULK SELECTION BAR (show as floating bar when rows selected):
"3 leads selected" | [Assign] [Export] [Delete] | ✕ Deselect all

PAGINATION (bottom):
← Prev | 1 [2] 3 ... 50 | Next → | "Showing 21–40 of 847 leads" (right side)

---LEAD DETAIL DRAWER (show as overlay on right side)---
Sheet: 680px wide, slides from right, overlay dims left content 40% opacity

DRAWER HEADER:
- Lead ID badge #LD-042
- "Suresh Mehta" — H3 bold
- [Interested] status chip (editable, click to change)
- ✕ close button (top right)

QUICK ACTIONS ROW (5 icon+label buttons, 48px height bar):
[📞 Call] [💬 WhatsApp] [🗓 Schedule Visit] [👤 Assign] [📝 Add Note]
Blue outlined buttons with icon + label

TABS: Overview | Activity | Notes | Call History | Site Visits

TAB 1 — OVERVIEW (active):
Two column grid:
Left: 
  - Phone: +91-98765-43210 (mono)
  - Email: suresh@email.com
  - Budget: ₹85 Lakhs
  - Source: Meta Ads
Right:
  - Assigned to: Rahul Sharma (avatar + name)
  - Created: 3 June 2025
  - Last Contact: Today 2:15 PM
  - Next Followup: Tomorrow 11 AM

"Interested Properties" below (2 mini property cards side by side):
Each: small image, name, price, location

TAB 2 — ACTIVITY (visible in tab, don't expand):
Show vertical timeline preview (3 items):
- Status changed to Interested — Today
- Call made (4m 23s) — Yesterday  
- Lead assigned to Rahul — 3 days ago
```
---
📐 FRAME 5 — Property Management Page
```
Design a 1440x900px frame titled "Property Management — Grid View".

HEADER:
- "Property Management" — H2
- Right: [Grid view icon (active)] [List view icon] [Map view icon] | [+ Add Property]

FILTER BAR:
Type ▼ | Location ▼ | Price Range ▼ | Status ▼ | Bedrooms ▼

PROPERTY GRID (4 columns, 16px gap):
Design 8 property cards:

Card design (each card, 12px radius, shadow, white bg):
TOP: Property image (full width, 180px height, object-cover, rounded-t-xl)
  - Top-left badge: "Ready to Move" — green pill
  - Top-right badge: "₹1.2 Cr" — dark pill, white text Bold

CARD BODY (16px padding):
  - Property name: "Green Valley Residency" — Plus Jakarta Sans SemiBold 15px
  - Location: 📍 Hinjewadi Phase 2, Pune — DM Sans 13px, muted
  - Stats row: 🛏 3 BHK  |  🛁 2 Bath  |  📐 1,250 sqft
  - Amenities chips (small pills): Pool | Gym | Parking | +2 more

CARD FOOTER (border-top, 12px padding):
  - 👁 234 · 🔍 45 · 🏠 8 (views/enquiries/bookings in muted text)
  - "View Details →" text link (blue, right side)

8 Properties with different statuses:
- Green Valley Residency | Hinjewadi | ₹1.2Cr | Ready to Move | 3BHK
- Sky Tower Apartments | Baner | ₹85L | Under Construction | 2BHK
- Lotus Heights | Wakad | ₹1.8Cr | New Launch | 4BHK
- Sun Shine Villa | Kharadi | ₹2.4Cr | Ready to Move | 5BHK
- Metro View Residency | Hadapsar | ₹65L | Ready to Move | 2BHK
- Orchid Bay | Viman Nagar | ₹1.5Cr | Under Construction | 3BHK
- Palm Springs | Bavdhan | ₹95L | Sold Out | 3BHK — show overlay "Sold Out" on image
- Emerald Park | Punawale | ₹72L | Coming Soon | 2BHK — show "Coming Soon" badge
```
---
📐 FRAME 6 — Sales Team + Live Tracking
```
Design TWO frames:

=== FRAME 6A: Sales Team (1440x900) ===

HEADER: "Sales Team" + [+ Add Member] button
FILTER: Role ▼ | Status ▼ | Sort by ▼

TEAM GRID (3 columns, 20px gap):
Design 6 salesman cards (cards 220px height):

CARD TOP: Gradient banner (unique gradient per card, 80px height)
- Avatar (52px circle, centered, overlapping banner by half, white border 3px)
- Online status dot on avatar (green/amber/grey)

CARD BODY (center aligned):
- Name: Plus Jakarta Sans Bold 15px
- Designation: DM Sans 12px, muted
- Status pill: "Online" green | "In Meeting" amber | "On Visit" blue | "Offline" grey

2x2 METRIC BOXES (grey bg, rounded, 8px):
[Leads: 42]  [Calls: 187]
[Visits: 28] [Bookings: 9]

Revenue bar: "₹18.4L / ₹25L Target" label + progress bar (blue, 74% fill)

[View Profile] button — outlined blue, full width, bottom of card

6 cards with unique gradient banners:
1. Rahul Sharma | Sr. Sales Executive | Online | blue gradient
2. Priya Patel | Sales Executive | On Visit | purple gradient
3. Amit Kumar | Team Lead | In Meeting | green gradient
4. Sneha Joshi | Sales Executive | Online | indigo gradient
5. Vikram Singh | Telecaller | Offline | amber gradient
6. Neha Gupta | Sales Executive | Online | rose gradient

=== FRAME 6B: Live GPS Tracking (1440x900) ===

SPLIT LAYOUT:
LEFT (70%): MAP AREA
- Dark themed map background (#1A2035)
- Subtle city grid lines (lighter dark lines simulating roads and blocks)
- Major road labels: "Hinjewadi Rd", "Baner Rd", "NH-48"
- 10 salesman markers (colored avatar circles with name tooltip)
  - Online markers: pulsing green ring animation (design as 3 concentric circles)
  - Offline markers: grey, no pulse
- Marker popup (show 1 active): white card above marker
  - Salesman name + photo | Status chip | "Green Valley Residency" location
  - "10 mins ago" last ping
- Map controls (top-right): + / - zoom buttons + locate me button

ROUTE HISTORY (bottom strip, 100px height, white bg):
Horizontal scrollable timeline for selected salesman:
📍 Office (9:00 AM) → 📍 Baner Site (10:30 AM) → 📍 Client Meeting (12:00 PM) → 📍 Hinjewadi (2:30 PM)
Each stop: location chip + time, connected by dotted line

RIGHT PANEL (30%, white bg, border-left):
HEADER: "Live Team Status" + "Auto Refresh ON" toggle + last updated "2 mins ago"

FILTER TABS: All(10) | Online(6) | In Meeting(2) | On Visit(1) | Offline(1)

LIST OF ALL 10 SALESMEN (scrollable):
Each row (56px height):
- Avatar (32px) + Name + Status dot
- Current task (smaller text): "Site Visit — Green Valley"
- Last location: "Hinjewadi Phase 2"
- 🔋 72% | Last check-in: 2:45 PM
- [Track] small button (blue outline)

Rows alternate bg (#F8FAFC every other)
```
---
📐 FRAME 7 — Attendance + Site Visits
```
Design TWO frames:

=== FRAME 7A: Attendance Management (1440x900) ===

HEADER: "Attendance Management"
Left: Employee selector dropdown (showing "All Team Members")
Right: Month selector "< June 2025 >"

SUMMARY CARDS (4 in a row):
- Present Days: 22 — green gradient icon
- Absent Days: 3 — red gradient icon
- Late Entries: 4 — amber gradient icon
- Avg Check-in: 9:14 AM — blue gradient icon

MAIN CALENDAR (white card, full width):
7-column grid, Mon–Sun header row (grey bg, bold labels)
Show full June 2025 calendar:
- Weekday cells (48px height):
  - Date number (top-left, bold)
  - Status dot (bottom): green (Present), red (Absent), amber (Late)
  - Mini time "9:02 AM" (if present, tiny)
- Weekend cells: grey bg, "WK" label
- Today (9 June): blue border ring
- Holidays: light purple bg, "Holiday" label
- Clicked cell popover (show 1): white popup with Check-in, Check-out, Break, Total Hours

BELOW CALENDAR: Attendance Detail Table (5 rows preview)
Date | Day | Status chip | Check In | Check Out | Total Hours

=== FRAME 7B: Site Visit Verification (1440x900) ===

HEADER: "Site Visit Verification" + [+ Schedule Visit] button

KPI STRIP (4 cards, light bg):
Total: 156 | Completed: 128 | Scheduled: 22 | Cancelled: 6

FILTER BAR: Status ▼ | Property ▼ | Salesman ▼ | Date Range ▼

SITE VISIT TABLE (8 rows):
Visit ID | Customer | Property | Salesman | Date | Time | Status | Actions

Rows:
#SV-001 | Suresh Mehta | Green Valley | Rahul S. | 10 Jun | 11:00 AM | [Completed] | 👁 ⋮
#SV-002 | Kavita Rao | Sky Tower | Priya P. | 10 Jun | 2:30 PM | [Scheduled] | 👁 ⋮
#SV-003 | Deepak Singh | Lotus Heights | Amit K. | 11 Jun | 10:00 AM | [Scheduled] | 👁 ⋮
(continue 5 more rows)

VISIT DETAIL DRAWER (right side overlay, 640px):
Header: #SV-001 | "Suresh Mehta — Green Valley Residency"

SECTIONS:

VISIT INFO GRID:
Customer | Property | Salesman | Scheduled | Actual Check-in | Check-out | Duration

VERIFICATION SECTION:
Left: GPS Location card
  - Map placeholder (small dark box with pin icon)
  - Coordinates: 18.5562° N, 73.7769° E (mono font)
  - Address: "Green Valley Residency, Hinjewadi Phase 2"

Right: Selfie Verification
  - Photo placeholder (person silhouette)
  - "✓ Identity Verified" — green badge
  - Timestamp: "10:58 AM, 10 Jun 2025"

CUSTOMER INTEREST:
Interest Level visual: Cold 🔵 ——●—— Warm 🟡 — Hot 🔴
Current: Warm (dot at 65%)
"Interested in Booking" toggle: ON (green)

VISIT NOTES:
Note text block (grey bg, rounded): "Customer liked the 3BHK unit on 7th floor. Concerned about parking..."

PROPERTY PHOTOS GRID: 4 placeholder photo boxes (2x2)
```
---
📐 FRAME 8 — Call Logs + WhatsApp + Meta Ads
```
Design THREE frames:

=== FRAME 8A: Call Log Management (1440x900) ===

HEADER: "Call Log Management"
FILTERS: Date Range | Salesman ▼ | Sentiment ▼ | Duration ▼

KPI STRIP:
Total Calls: 1,247 | Avg Duration: 4m 32s | Interested: 312 | Not Interested: 189

CALL TABLE (8 rows):
# | Customer | Phone | Salesman | Duration | Date & Time | Sentiment | Actions

Sentiments shown as:
😊 Interested — green pill | 😐 Neutral — grey pill | 😞 Not Interested — red pill

CALL DETAIL DRAWER (640px from right):
Customer header: Suresh Mehta | +91-98765-43210 | 10 Jun 2025, 2:15 PM

AUDIO PLAYER UI (custom styled card):
- Waveform visualization (bars of varying heights, blue color)
- Progress bar (60% played, blue fill)
- Time: 2:45 / 4:32
- Controls: ← 10s | ⏮ | ▶ (play) | ⏭ | → 10s
- Speed: 1x ▼
- Download icon (right)

TABS: AI Summary | Sentiment Analysis | Call Notes | Next Action

AI SUMMARY TAB (active):
Grey bg text block:
"The customer expressed strong interest in a 3BHK apartment under ₹85 lakhs in Hinjewadi. He mentioned he has already visited 2 other projects but found this location more convenient. Primary concern was about the possession timeline and parking availability. Recommended follow-up in 2 days with floor plan PDF."

SENTIMENT ANALYSIS TAB:
Three horizontal bars:
- Interested: 68% — blue fill
- Neutral: 22% — grey fill  
- Not Interested: 10% — red fill
Overall verdict: "😊 Likely Interested" — green badge

=== FRAME 8B: WhatsApp Automation (1440x900) ===

LEFT SIDEBAR (280px, light grey bg):
Header: WhatsApp icon + "WhatsApp Business"
Green online indicator: "Connected ✓"

NAV ITEMS (active: Templates):
Templates | Campaigns | Scheduled | Automations | Analytics

MESSAGE PREVIEW LIST (below nav):
3 conversation previews (like WhatsApp sidebar):
- Suresh Mehta | "Thanks for the brochure!" | 2m
- Kavita Rao | "When is the site visit?" | 1h
- (New badge) 3 Leads Campaign | "Delivered" | 3h

STATS BAR (full width, top of main area):
Sent: 8,421 | Delivered: 8,109 | Read: 6,234 | Responses: 1,847

TEMPLATES GRID (3 columns):
Template cards:
Card 1: "Welcome Message"
  - Category badge: Welcome (blue)
  - Preview: "Hi {{name}}, Welcome to ImpulseCRM! We received your enquiry for {{property}}..."
  - Status: Active ✓
  - [Edit] [Duplicate] [Delete] buttons

Card 2: "Follow-up Reminder"
  - Category: Follow-up (amber)
  - Preview: "Hi {{name}}, Just checking in about your interest in {{property}}. Shall we schedule..."
  - Status: Active ✓

Card 3: "Site Visit Confirmation"
  - Category: Booking (green)
  - Preview: "Your site visit for {{property}} is confirmed for {{date}} at {{time}}..."

Card 4: "+ Create New Template" — dashed border card, centered plus icon

=== FRAME 8C: Meta Ads Dashboard (1440x900) ===

HEADER: 
Facebook "f" logo (blue) + Instagram gradient icon + "Meta Ads Lead Integration"
Right: [Sync Leads] button + "Last synced: 5 mins ago"

KPI CARDS (4 in a row, gradient backgrounds):
- Total Spend: ₹1,24,500 — blue gradient
- Leads Generated: 847 — purple gradient
- Avg CPL: ₹147 — green gradient
- Conversion Rate: 4.2% — amber gradient

CAMPAIGN TABLE:
Platform icon | Campaign Name | Spend | Leads | CPL | CTR | Status

Rows:
FB | Hinjewadi 3BHK June | ₹28,400 | 194 | ₹146 | 3.8% | [Active]
IG | Luxury Villa Pune | ₹35,200 | 212 | ₹166 | 4.2% | [Active]
FB | First Home Buyers | ₹18,900 | 156 | ₹121 | 5.1% | [Active]
IG | Weekend Property Fair | ₹22,000 | 143 | ₹154 | 3.4% | [Paused]
FB | Investor Special | ₹20,000 | 142 | ₹141 | 4.8% | [Completed]

Row expansion (show 1 expanded): sub-rows for ad sets within campaign

CHARTS (2 columns):
Left: "Leads Per Day" AreaChart — 30 days — blue gradient fill
Right: "FB vs Instagram Performance" grouped BarChart — 6 campaigns

BOTTOM: "Recent Leads from Meta Ads" table (5 rows):
Name | Phone | Campaign | Ad Set | Date | Status | [Assign] button
```
---
📐 FRAME 9 — Reports + Notifications + Settings
```
Design THREE frames:

=== FRAME 9A: Reports & Analytics (1440x900) ===

HEADER: "Reports & Analytics"
TIMEFRAME TABS: This Week | This Month | This Quarter | This Year | Custom
RIGHT: [📄 Export PDF] [📊 Export Excel] buttons (outline style)

2x2 CHART GRID:

TOP LEFT: "Revenue Trend" card
AreaChart — 12 months — two lines: Target (dashed grey) + Actual (solid blue, gradient fill)
Y-axis: ₹0–₹60L. Show tooltip bubble.

TOP RIGHT: "Lead Conversion Rate" card
LineChart — 12 months — Leads In (blue) vs Leads Closed (green)
Show conversion % annotation at peak months

BOTTOM LEFT: "Salesman Performance" card
HorizontalBarChart — all 10 salesmen — sorted by revenue descending
Color: blue bars, gold/silver/bronze accent for top 3

BOTTOM RIGHT: "Property Performance" card
GroupedBarChart — top 6 properties — grouped bars: Enquiries (blue) + Bookings (green)

EXECUTIVE SUMMARY TABLE (below charts):
"Monthly Summary — June 2025"
Columns: # | Salesman | Leads | Calls | Visits | Bookings | Revenue | Conversion%
10 rows + Grand Total row (bold, blue-tinted bg)
Top performer row: subtle green tint
Bottom performer row: subtle red tint

=== FRAME 9B: Notifications Center (1440x900) ===

HEADER: "Notification Center"
Badge: "12 Unread" (blue pill)
Right: [Mark All Read] [Clear All] buttons

FILTER TABS: All(47) | Leads(18) | Visits(12) | Bookings(8) | System(9)

NOTIFICATIONS LIST (grouped by day):

DAY LABEL: "Today" — DM Sans SemiBold 12px, muted, uppercase

NOTIFICATION CARDS (unread: blue tinted bg #EFF6FF, left blue border 3px):
Each card (64px height, white bg, border-bottom):

Left: Colored icon circle (40px):
  - 🔵 New Lead: blue bg, bell icon
  - 🟡 Followup: amber bg, clock icon
  - 🟢 Site Visit: green bg, building icon
  - 🟣 Booking: purple bg, star icon
  - ⚫ System: grey bg, settings icon

Center:
  - Title: DM Sans SemiBold 14px, dark — "New Lead from Meta Ads"
  - Description: DM Sans 13px, muted — "Suresh Mehta enquired about 3BHK in Hinjewadi. Assign to a salesman."
  - Time: "2 minutes ago" — tiny, muted

Right:
  - Blue dot (8px) for unread
  - ⋮ menu icon

Show 8 notifications, 4 unread + 4 read (no blue tint, normal bg)

DAY LABEL: "Yesterday"
Show 4 more notifications (all read)

=== FRAME 9C: Settings Page (1440x900) ===

TWO COLUMN LAYOUT:
Left settings sidebar (220px, light grey bg): vertical nav with icons
- 🏢 Company Profile (active)
- 👥 User Management
- 🔐 Roles & Permissions
- 🔗 Integrations
- 🔔 Notifications
- 💳 Billing

RIGHT CONTENT: "Company Profile" (active section)

SECTION 1: Company Logo
- Dashed border upload area (200x80px): Upload zone with image icon + "Upload Logo" + "PNG, JPG max 2MB"
- ImpulseMacro logo preview beside it

SECTION 2: Company Details Form (2-column grid)
- Company Name: ImpulseMacro Innovation Private Limited
- Address: 4th Floor, Tech Park, Hinjewadi, Pune
- Phone: +91-20-1234-5678
- Email: contact@impulsemacro.com
- Website: www.impulsemacro.com
- GSTIN: 27AAAAA0000A1Z5
[Save Changes] blue button at bottom of form

SECTION 3 (show below as preview): INTEGRATIONS section
4 integration cards in 2x2 grid:

Card design: white, border, 12px radius:
Left: Platform logo area (colored square, 40px)
Center: Platform name + description
Right: Status chip + [Connect] or [Connected ✓] button

Cards:
- Meta / Facebook — "Import leads from Facebook & Instagram ads" — [Connected ✓] green
- WhatsApp Business — "Send automated messages to leads" — [Connected ✓] green
- Google Maps — "Enable GPS tracking and location services" — [Connect] blue
- Twilio IVR — "Record and manage inbound/outbound calls" — [Connect] blue
```
---
📐 FRAME 10 — Mobile Responsive Screens
```
Design 4 mobile frames (375x812px each):

=== MOBILE FRAME 1: Dashboard (375x812) ===

TOP: Mobile header bar (56px):
- Hamburger menu icon (left) | "ImpulseCRM" (center, bold) | Bell icon + Avatar (right)

GREETING: "Good Morning, Rahul 👋" — 18px bold
Date: "Monday, 9 June 2025" — 12px muted

KPI CARDS (horizontal scroll strip, 2 cards visible):
Each card: 160px wide, gradient, icon + number + label
→ Total Leads: 847 | New Today: 24 (scroll to see more)

REVENUE CHART: full width card, 200px height chart

TODAY'S FOLLOWUPS: vertical list (3 items with Call button)

BOTTOM NAVIGATION BAR (fixed, 64px, white, shadow-top):
5 icons: Dashboard | Leads | Properties | Visits | More
Active: blue icon + label, others grey icon only

=== MOBILE FRAME 2: Lead List (375x812) ===

HEADER: "Lead Management" + search icon + filter icon
HORIZONTAL STATUS FILTER SCROLL:
All | New | Contacted | Interested | Visit | Closed (pills, scrollable)

LEAD CARDS (replace table on mobile):
Each card (white, 12px radius, shadow, 16px padding):
- Row 1: Lead name (bold) + Status chip (right)
- Row 2: Phone (mono) + Budget
- Row 3: Source badge + Salesman avatar + name
- Row 4: Last activity (muted) + action icons: 📞 💬 👁

Tap card → full screen lead detail

=== MOBILE FRAME 3: Site Visit Map (375x812) ===

FULL SCREEN MAP (top 60% of screen):
Dark themed with salesman markers

BOTTOM SHEET (slides up, 40% of screen):
"6 Active Salesmen"
Horizontal scrollable salesman cards (120px wide each):
Avatar + Name + Status dot + Location

=== MOBILE FRAME 4: Notifications (375x812) ===

Standard header + full width notification list
Same card design as desktop but full width
Bottom navigation bar

---

EXPORT NOTE:
After designing all 10 frames + 4 mobile frames in Figma:
- Set up Auto Layout on all components
- Use Figma Variables for color tokens
- Create a Component Library page with all reusable components
- Add Prototype connections: Sidebar links → correct frames
- Set overflow to "Scroll" on tables and long content frames
- Export as PDF for client presentation
```
---
🎯 Figma AI Plugin Tips
Plugin	Best For
Figma AI (native)	Generating layouts from prompts, auto-fill content
Galileo AI	Full screen generation from text — paste Frame prompts here
Magician	Icon suggestions, copy generation, image fills
Diagram	Auto-layout and flowchart creation
Anima	Export Figma → React code
Content Reel	Fill tables with realistic Indian name/phone data
Recommended Workflow:
Start with Frame 1 (Design System) — set up all colors as Figma Variables
Build Frame 2 (App Shell) — create sidebar + navbar as reusable components
Build Frame 3 (Dashboard) — most complex, takes longest
Use "Apply to all" when updating component colors
Use CMD+K → "Fill with AI content" to populate table rows
Final step: Add Prototype connections for investor demo
---
🏆 Deliverable Summary
Frame	Screen	Size
F1	Design System	Full page
F2	App Shell	1440x900
F3	Dashboard	1440x900
F4	Lead Management	1440x900
F5	Properties	1440x900
F6A	Sales Team	1440x900
F6B	Live Tracking	1440x900
F7A	Attendance	1440x900
F7B	Site Visits	1440x900
F8A	Call Logs	1440x900
F8B	WhatsApp	1440x900
F8C	Meta Ads	1440x900
F9A	Reports	1440x900
F9B	Notifications	1440x900
F9C	Settings	1440x900
M1-M4	Mobile Screens	375x812
Total: 15 desktop screens + 4 mobile screens + 1 design system page
Prototype-ready for investor and client presentations