# Sesay Family Website — Design Spec

## Overview

A hybrid family website for the Sesay family (Abass, Adama Binturabi Sesay, and Ayah Mayillah Sesay). Public pages showcase family heritage, history, and a family tree. Private pages behind a shared password provide photo sharing, blog, recipes, event calendar, and real-time chat.

**Aesthetic:** Modern & bold — "Deep Ocean" theme (dark navy base, blue-to-purple gradients, clean typography, Magic UI animations).

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, deployed on Vercel — static for public pages, client-side SPA for private pages) |
| UI Components | shadcn/ui |
| Animations | Magic UI |
| Styling | Tailwind CSS |
| Family Tree | reactflow (zoomable/pannable canvas) |
| Family Tree Data | FamilyEcho export → parsed JSON |
| Blog/Recipes/Memorials | MDX via next-mdx-remote |
| Backend Services | Firebase (Firestore, Storage, Realtime Database) |
| E2E Testing | Playwright |
| Deployment | Vercel (free tier) |
| CI | GitHub Actions (Playwright on PR, deploy on merge to main) |

## Site Architecture

### Public Pages

1. **Home / Landing** (`/`)
   - Hero section with family photo, tagline, animated intro (Magic UI particles, text shimmer)
   - Quick-link cards to main sections (Tree, Timeline, Gallery)
   - Compact immediate family tree component (Abass + Adama → Ayah)

2. **About Us** (`/about`)
   - Individual family member profiles with photos and bios
   - shadcn cards with Magic UI animated borders

3. **Family Tree** (`/tree`)
   - Full interactive zoomable/pannable canvas (reactflow)
   - 60+ members across 5+ generations, imported from FamilyEcho
   - Search bar to find members by name
   - Zoom controls and mini-map
   - Click member → shadcn Dialog with photo, name, dates, relationship info
   - Immediate family nodes highlighted with glow effect

4. **Timeline** (`/timeline`)
   - Vertical alternating timeline of family milestones
   - Blue-to-purple gradient line with glowing dots at each event
   - Events alternate left/right with scroll-triggered animations (Magic UI blur fade)
   - Dashed "future" placeholder at the bottom
   - Data sourced from `content/timeline.json`

5. **Memorials** (`/memorials`, `/memorials/[slug]`)
   - Tribute pages for passed family members
   - MDX content with photo, bio, and memory wall
   - Respectful, subdued variant of the Deep Ocean theme

### Private Pages (Password Protected)

All routes under `/private/*` are gated by a shared family password.

6. **Photo Gallery** (`/private/gallery`)
   - Album grid with cover images, photo counts, dates
   - Click album → masonry grid of photos with lightbox view
   - Upload photos to Firebase Storage
   - Album metadata (name, description, date) in Firestore

7. **Family Blog** (`/private/blog`, `/private/blog/[slug]`)
   - MDX blog posts for family updates and stories
   - Static content committed to the repo
   - Rendered with shadcn typography components

8. **Recipes & Traditions** (`/private/recipes`)
   - MDX recipe files with categories (breakfast, dinner, dessert, etc.)
   - Traditions journal — documenting family traditions as they're built
   - Searchable and filterable

9. **Event Calendar** (`/private/calendar`)
   - Birthdays, anniversaries, reunions, gatherings
   - Events stored in Firestore (CRUD operations)
   - Monthly calendar view with event details on click

10. **Family Chat** (`/private/chat`)
    - Real-time messaging via Firebase Realtime Database
    - Simple persistent chat room for the family
    - Message history with timestamps and sender names

## Family Tree: Dual View

### Compact View (Home / About page)
- Small, decorative component showing just the immediate family
- Hardcoded layout (no canvas), styled as a "Meet the Family" card
- Magic UI shimmer effects on connection lines
- "View Full Family Tree →" link to `/tree`

### Full View (`/tree` page)
- reactflow canvas with full FamilyEcho import
- Zoomable, pannable, searchable
- 60+ members across 5+ generations
- Immediate family nodes highlighted within the larger tree

## Authentication / Password Gate

- `private/layout.tsx` acts as the auth gate wrapper — purely client-side React component (no server middleware or API routes)
- On access, renders a password form (shadcn Input + Button)
- Correct password → SHA-256 hash compared against `NEXT_PUBLIC_FAMILY_PASSWORD_HASH` using the Web Crypto API (`crypto.subtle.digest`). No external dependencies needed.
- On success, stores a session token in `localStorage`
- Subsequent visits check `localStorage` for valid token
- Not cryptographically secure — appropriate deterrent for a family site (hash is embedded in client bundle)

### Chat User Identity

- On first visit to `/private/chat`, user is prompted for a display name (shadcn Dialog)
- Display name stored in `localStorage`
- Each chat message includes the display name and timestamp
- User can change their name via a settings button in the chat header

## Deployment Model

All private pages are **client-side SPAs** served as static HTML shells. Dynamic features (gallery uploads, calendar CRUD, real-time chat) use the Firebase JS SDK directly from the browser — no API routes, no server middleware, no server components in private sections. Public pages are fully static and pre-rendered at build time.

MDX content (blog, recipes, memorials) is statically generated at build time using `generateStaticParams` + `next-mdx-remote` for serialization/rendering.

## Firebase Security Rules

Since there is no Firebase Auth (just a client-side password gate), Firebase security is handled as follows:

- **Firestore rules:** Use Firebase Anonymous Auth. After passing the password gate, the client signs in anonymously via `signInAnonymously()`. Firestore rules allow read/write only for authenticated (anonymous) users.
- **Storage rules:** Same pattern — require anonymous auth for uploads/reads.
- **Realtime Database rules:** Allow read/write for authenticated anonymous users.
- **Accepted risk:** Anyone who reverse-engineers the Firebase config could sign in anonymously. This is acceptable for a family site — the password gate is a UX deterrent, not a security boundary.

```json
// Firestore rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Visual Design: Deep Ocean Theme

### Color Palette
| Role | Color | Hex |
|---|---|---|
| Background (deep) | Dark navy | `#0c1222` |
| Background (mid) | Navy | `#162447` |
| Background (accent) | Dark indigo | `#1a1a3e` |
| Primary | Blue | `#60a5fa` |
| Secondary | Purple | `#a78bfa` |
| Success/Accent | Emerald | `#34d399` |
| Text (primary) | Light slate | `#e2e8f0` |
| Text (secondary) | Slate | `#94a3b8` |
| Text (muted) | Dark slate | `#64748b` |
| Border | White 4% | `#ffffff0a` |

### Typography
- Headings: bold/extrabold, tight letter-spacing, `#e2e8f0`
- Body: regular weight, `#94a3b8`
- Accents: uppercase, wide letter-spacing, primary blue

### Magic UI Effects
- Particle background on hero section
- Text shimmer on main headings
- Animated borders on cards (hover)
- Number ticker on stats (e.g., "60+ family members")
- Blur fade on scroll-revealed timeline entries
- Shimmer on family tree connection lines (compact view)

## Data Storage

| Content | Storage | Rationale |
|---|---|---|
| Blog posts | MDX files in `content/blog/` | Static, version-controlled |
| Recipes & traditions | MDX files in `content/recipes/` | Static, version-controlled |
| Memorial pages | MDX files in `content/memorials/` | Sensitive, version-controlled |
| Timeline milestones | `content/timeline.json` | Static, changes rarely |
| Family tree data | `data/family-tree.json` | Parsed once from FamilyEcho export |
| Photos | Firebase Storage | Dynamic uploads, binary files |
| Album metadata | Firestore | Dynamic CRUD |
| Calendar events | Firestore | Dynamic CRUD |
| Chat messages | Firebase Realtime Database | Real-time sync required |

## Project Structure

```
src/
├── app/
│   ├── page.tsx                  # Home / Landing
│   ├── about/page.tsx            # About Us
│   ├── tree/page.tsx             # Full Family Tree
│   ├── timeline/page.tsx         # Timeline
│   ├── memorials/page.tsx        # Memorials listing
│   ├── memorials/[slug]/page.tsx # Individual memorial
│   ├── not-found.tsx             # 404 page
│   ├── error.tsx                 # Error boundary
│   ├── private/
│   │   ├── layout.tsx            # Password gate wrapper
│   │   ├── gallery/page.tsx      # Photo Gallery
│   │   ├── blog/page.tsx         # Blog listing
│   │   ├── blog/[slug]/page.tsx  # Blog post
│   │   ├── recipes/page.tsx      # Recipes & Traditions
│   │   ├── calendar/page.tsx     # Event Calendar
│   │   └── chat/page.tsx         # Family Chat
│   └── layout.tsx                # Root layout, nav, footer
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── magicui/                  # Magic UI animation components
│   ├── tree/
│   │   ├── compact-tree.tsx      # Immediate family display
│   │   ├── full-tree.tsx         # reactflow canvas
│   │   └── member-node.tsx       # Tree node component
│   ├── timeline/
│   │   ├── timeline.tsx          # Main timeline layout
│   │   └── timeline-event.tsx    # Individual event card
│   └── shared/
│       ├── navbar.tsx            # Site navigation
│       ├── footer.tsx            # Site footer
│       ├── auth-gate.tsx         # Password form component
│       └── page-header.tsx       # Reusable page header
├── lib/
│   ├── firebase.ts               # Firebase client initialization
│   ├── familyecho-parser.ts      # FamilyEcho format → JSON parser
│   └── auth.ts                   # Password gate logic (localStorage)
├── content/
│   ├── blog/                     # MDX blog posts
│   ├── recipes/                  # MDX recipe files
│   ├── memorials/                # MDX memorial pages
│   └── timeline.json             # Timeline milestone data
└── data/
    └── family-tree.json          # Parsed FamilyEcho export
```

## Playwright E2E Tests

| Test Suite | Coverage |
|---|---|
| `navigation.spec.ts` | All public pages load, nav links work, responsive menu |
| `auth-gate.spec.ts` | Password form on private routes, correct/wrong password, session persistence |
| `family-tree.spec.ts` | Compact tree on home, full tree zoom/pan, search, detail popup |
| `timeline.spec.ts` | Milestones render in order, scroll animations, future placeholder |
| `gallery.spec.ts` | Albums render, lightbox, upload flow (mocked Firebase) |
| `chat.spec.ts` | Messages render, send message (mocked Firebase Realtime DB) |

## Responsive Design

- **Navigation:** Collapses to hamburger menu on mobile (< 768px)
- **Timeline:** Stacks to single-column on mobile (events all left-aligned)
- **Family Tree (full):** Touch gestures for pan/zoom on mobile, pinch-to-zoom
- **Gallery:** Masonry grid → 2-column on tablet, single-column on mobile
- **Chat:** Full-width layout on mobile, sticky input at bottom
- **General:** Mobile-first Tailwind breakpoints (`sm`, `md`, `lg`, `xl`)

## FamilyEcho Import

FamilyEcho exports family data via a proprietary URL-encoded format. The `familyecho-parser.ts` utility is a **build-time script** that runs once to convert the FamilyEcho export into `data/family-tree.json` (nodes + edges format compatible with reactflow). This is not a runtime parser — it runs during initial setup and whenever the tree data is updated.

## Error Handling

- **Firebase unreachable:** shadcn Toast notification with retry option
- **Photo upload failure:** Progress indicator with error state and retry button
- **Chat connection drop:** "Reconnecting..." indicator in chat header, auto-reconnect
- **General errors:** `error.tsx` and `not-found.tsx` in the app directory for graceful fallbacks

## Deployment

- **Hosting:** Vercel (free tier)
- **Build:** `next build` deployed on Vercel (static for public pages, client-side Firebase for dynamic features)
- **Domain:** Custom domain via Vercel (e.g., sesayfamily.com)
- **CI:** GitHub Actions → Playwright on PR → deploy on merge to `main`
- **Firebase:** Free Spark plan to start (1GB storage, 50K reads/day). Photo-heavy usage may require upgrading to Blaze (pay-as-you-go) plan. Consider client-side image compression before upload to extend free tier.

## Environment Variables

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_FIREBASE_DATABASE_URL
NEXT_PUBLIC_FAMILY_PASSWORD_HASH
```
