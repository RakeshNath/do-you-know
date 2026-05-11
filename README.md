# Do You Know - Quiz Portal

A modern, responsive quiz portal built with React. Join live quizzes with a game code or host your own quiz room. Features glassmorphic UI, real-time session management, and comprehensive test coverage.

## Features

- **Join by Code** — Enter a game code to instantly join a live quiz
- **Host Account** — Create and manage quiz rooms with account login
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile devices
- **Persistent Sessions** — Auth state persists across page refreshes
- **Unified Navigation** — Shared header/nav adapts based on auth state
- **Profile Dropdown** — User menu with Profile, Settings, and Logout options
- **100% Test Coverage** — Comprehensive Jest tests for all components
- **Centralized Configuration** — Environment-aware config management

## Tech Stack

- **React** 19.2.6 — Component-based UI
- **React Router DOM** 6.28.2 — Client-side routing
- **React Scripts** 5.0.1 — CRA build tooling
- **Jest + React Testing Library** — Test automation
- **Vanilla CSS** — Custom styling with CSS Grid and animations

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.js          # Unified layout shell with context-aware nav
│   │   └── ProtectedRoute.js     # Route guard for auth
│   ├── pages/
│   │   ├── HomePage.js           # Public landing page
│   │   ├── JoinPage.js           # Code-based join flow
│   │   ├── LoginPage.js          # Host login page
│   │   ├── DashboardPage.js      # Auth landing page
│   │   ├── CreateQuizPage.js     # Quiz creation page
│   │   └── ActiveGamesPage.js    # Active quiz rooms page
│   ├── forms/
│   │   ├── LoginForm.js          # Host credentials form
│   │   └── JoinGameForm.js       # Game code entry form
│   ├── navigation/
│   │   └── ProfileDropdown.js    # User menu dropdown
│   └── ui/                       # Reusable UI components
├── auth/
│   ├── AuthContext.js            # Shared auth state provider
│   └── authSession.js            # Session persistence helpers
├── config/
│   └── config.js                 # Configuration loader (env + properties)
├── constants/
│   ├── content.json              # Centralized copy/text
│   └── properties.json           # Static app properties
├── App.js                        # Root router config
├── App.css                       # Global styles
└── index.js                      # React entry point

.env.example                      # Environment variables template
.env.local                        # Local environment values (git-ignored)
```

## Getting Started

### Prerequisites

- Node.js 14+ and npm installed

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd do-you-know

# Install dependencies
npm install
```

### Configuration

1. **Copy the env template:**
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local` for your environment:**
   ```env
   REACT_APP_API_URL=http://localhost:3001/api
   REACT_APP_DEMO_EMAIL=demo@doyouknow.app
   REACT_APP_DEMO_PASSWORD=QuizMaster@2026
   ```

The app merges `.env.local` values with `src/constants/properties.json` defaults via `src/config/config.js`.

### Running the App

```bash
# Start development server (http://localhost:3000)
npm start

# Run tests in watch mode
npm test

# Run tests once with coverage
npm run test:coverage

# Build for production
npm run build

# Run full quality gate (coverage + docs + config + structure)
npm run quality:gate
```

## Quality Gate

One command enforces the project standards before code is committed:

```bash
npm run quality:gate
```

This validates all required checks in a single step:

- 100% test coverage (threshold-enforced)
- README completeness checks
- Static value policy (no hardcoded protected literals outside config/constants)
- Directory structure checks and legacy unused file detection

Git hook integration:

- Husky pre-commit runs `npm run quality:gate`
- Any failing check blocks the commit automatically

## Routes

### Public Routes
- `/` — Home page with quiz overview and CTAs
- `/join` — Join a quiz by entering a game code
- `/host` — Host login page (alias: `/login`)

### Protected Routes (Auth Required)
- `/dashboard` — Dashboard landing page (shows user email)
- `/dashboard/create` — Create a new quiz
- `/dashboard/active` — View active quiz rooms

## Authentication Flow

1. **No Auth** — User sees public routes (Home, Join, Host)
2. **Login** — Enter demo credentials on `/host`:
   - Email: `demo@doyouknow.app`
   - Password: `QuizMaster@2026`
3. **Authenticated** — Redirected to `/dashboard`
   - Nav shows Dashboard, Create Quiz, Active Games, Profile dropdown
   - User email visible in header: "Signed in as {email}"
4. **Session Persists** — Auth state saved to `sessionStorage`
5. **Logout** — Click Logout in profile dropdown → redirected to home

## Configuration

### Environment Variables (`.env.local`)

```env
REACT_APP_API_URL              # Backend API base URL
REACT_APP_ENVIRONMENT          # dev, staging, production
REACT_APP_DEMO_EMAIL           # Demo login email
REACT_APP_DEMO_PASSWORD        # Demo login password
REACT_APP_LOGO_PATH            # Asset path to logo
REACT_APP_SESSION_STORAGE_KEY  # Session storage key
REACT_APP_ENABLE_PROFILE_PAGE  # Feature flag: profile page
REACT_APP_ENABLE_SETTINGS_PAGE # Feature flag: settings page
```

### Static Properties (`src/constants/properties.json`)

- `app` — App name, tagline, version
- `api` — API base URL, timeout, retry config
- `assets` — Logo and favicon paths
- `auth` — Demo credentials, session key, feature flags
- `ui` — UI timeouts, game code length
- `routes` — Public/protected routes, redirect paths

## Testing

**Test Coverage: 100%**

```bash
# Run all tests
npm test -- --watchAll=false

# Run with coverage report
npm run test:coverage

# Run specific test file
npm test -- LoginForm.test.js
```

### Test Suites

- `App.test.js` — Route rendering, auth gating, protected routes
- `LoginForm.test.js` — Credentials validation, autofill, login flow
- `JoinGameForm.test.js` — Game code validation, success flow
- `Button.test.js` — Button component variants
- UI component tests

## Styling

- **CSS Grid** — 4-pane layout (title, menu, main, footer)
- **Glassmorphism** — Backdrop blur effects with transparency
- **Responsive Breakpoints:**
  - Desktop: 1100px+ (no change)
  - Tablet: 960px
  - Mobile: 640px
  - Small phone: 420px
- **Animations** — Smooth transitions on hover, button ripple effects
- **Color Palette:**
  - Slate/teal gradient header
  - Coral accents for CTAs
  - Light background with shadow depth

## Key Components

### AppLayout
Unified layout shell that:
- Displays persistent header with logo and branding
- Shows context-aware nav (public vs. auth)
- Always displays user email when logged in
- Renders page content via `<Outlet />`
- Uses `useAuth()` for auth state

### ProfileDropdown
User menu (top-right, auth only):
- Profile (placeholder)
- Settings (placeholder)
- Logout (fully functional)
- Click outside to close

### ProtectedRoute
Route guard that:
- Checks `isAuthenticated` from `useAuth()`
- Redirects to `/host` if not authenticated
- Allows nested protected routes if authenticated

### AuthContext
Shared auth state via React Context:
- `useAuth()` hook available in all components
- `user` — Current user object (email, role)
- `isAuthenticated` — Boolean flag
- `login(user)` — Set user and persist to sessionStorage
- `logout()` — Clear user and session

## API Integration (Future)

Currently uses demo credentials. To connect to a backend:

1. Update `REACT_APP_API_URL` in `.env.local`
2. Modify `LoginForm.js` to call your authentication API
3. Update `config.enableRealAuth` to enable real auth flow

## Development Workflow

```bash
# Start dev server with hot reload
npm start

# Make changes to components
# Tests auto-run on save

# Verify all tests pass before committing
npm test -- --watchAll=false

# Push changes
git push
```

## License

MIT
