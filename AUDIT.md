# ONE — Production Repository Audit

Date: 2026-12-10
Repository under audit: `C:\Users\josin\projects\one\ONE`
Declared remote: https://github.com/josephnyori895-hash/ONE
Scope: audit only. No feature code was written. No commit, deploy or branch change was made.

---

## 0. Summary

ONE is currently a **stock Expo starter app**. It has 943 lines of TypeScript/TSX in `src/` and no product code. There is no authentication, no backend, no database, no social feed, no messaging and no organization model. Two typecheck errors exist out of the box.

The good news: the foundation is modern and sound. Expo SDK 58, React Native 0.88, React 19.3, Expo Router with typed routes and the React Compiler. This is a fast base for the product, if the project keeps the stack and builds the missing layers on top.

The main risks are not code quality. They are:
1. No version control in this folder (`.git` is missing).
2. No identity, data model, authorization or API at all.
3. The UI is Expo's demo UI, so ONE has no brand or design system yet.

---

## 1. Repository overview

| Item | Value | Evidence |
|---|---|---|
| Path | `C:\Users\josin\projects\one\ONE` | shell |
| Git repository | **None.** `git log` fails with "not a git repository" | `git status` |
| Declared remote | `github.com/josephnyori895-hash/ONE` returns HTTP 404 to an anonymous request | web fetch |
| Tracked size | 943 lines of app code, about 1.4 MB of template assets | `wc -l`, `du` |
| `node_modules` | Present, 314 top-level entries (installed, not committed) | `ls node_modules` |
| Tests | None. No `tests/`, no `__tests__/`, no test runner | directory listing |
| CI/CD | None. No `.github/`, no `eas.json` | directory listing |
| Env files | None. No `.env`, no secrets in the tree | directory listing |
| Native folders | None. No `android/`, no `ios/`. This is correct for Expo CNG | `.gitignore` lines 33-34 |
| Docs | Only the template README and `AGENTS.md` | files |

Tree (max depth 2, no `node_modules`):

```
AGENTS.md  LICENSE  README.md  app.json  package.json  package-lock.json
tsconfig.json  .gitignore  .vscode/
assets/    images/, expo.icon/
scripts/   reset-project.js
src/       app/  components/  constants/  hooks/  global.css
```

**Verified:** the folder is a copy of a template, not a clone. It has no history, no remote, no branch and no author metadata. Cloning the declared remote would be the correct base for production work. This needs approval before any change.

**Note:** `C:\Users\josin\AndroidStudioProjects\ONE-Android` is a separate project. No relationship to this repository was found. This audit covers the production repository only.

---

## 2. Technology stack

All versions are read from `package.json` and `package-lock.json`.

| Layer | Choice | Version |
|---|---|---|
| Runtime | Expo SDK | ~58.1.2 |
| Framework | React Native | 0.88.2 |
| UI | React | 19.3.0 (also react-dom) |
| Routing | Expo Router (file-based) | ~58.0.35 |
| Language | TypeScript | ~6.0.3, `strict: true` |
| Animation | react-native-reanimated + worklets | 4.7.1 / 0.13.0 |
| Images | expo-image | ~58.0.19 |
| Icons | expo-symbols, PNG tab icons | ~58.0.5 |
| Native UI | @expo/ui, expo-glass-effect | ~58.1.1 / ~58.0.6 |
| Web | react-native-web | ~0.21.4 |
| Build | Expo CLI / EAS (EAS not configured) | — |

Not present: state manager, HTTP client, database client, auth SDK, form library, validation library, i18n, analytics, crash reporting, testing library.

**Verified fact:** there is no dependency that can store data or talk to a server. A grep for `supabase|firebase|auth|login|api|fetch(|axios|sqlite|realm|websocket|socket` in `src/`, `package.json` and `app.json` returns no matches.

**Assessment:** the stack is technically suitable and current. It is also a single-platform-agnostic choice: one codebase for Android, iOS and web. Keep it. Do not add a second framework.

---

## 3. Current architecture

- Entry: `"main": "expo-router/entry"` in `package.json`.
- Routes: every file in `src/app/` is a screen. Today there are two: `index.tsx` (path `/`) and `explore.tsx` (path `/explore`).
- Root layout: `src/app/_layout.tsx` (18 lines). It holds `SplashScreen.preventAutoHideAsync()`, a `ThemeProvider` that follows the system color scheme, the splash overlay and `AppTabs`.
- Navigation: two tabs only. `app-tabs.tsx` uses `NativeTabs` on native (lines 1-32). `app-tabs.web.tsx` uses `expo-router/ui` `Tabs` + `TabList` + `TabTrigger` with a custom pill bar (lines 1-118). This platform split is a good pattern and should be kept.
- Theming: `src/constants/theme.ts` defines 5 colors per mode, 7 spacing steps, 3 font families and one max width (800 px). `use-theme.ts` picks the palette. `ThemedText` and `ThemedView` apply it.
- Styling: `StyleSheet.create` per file, plus one web-only `global.css` that defines font variables only.
- No providers for auth, data, query cache, i18n or notifications. No error boundary. No route groups. No deep-link structure.

**Assessment:** clean and small. It has no place yet for the domains the product needs: identity, feed, media, organizations, messaging, notifications. The router layout must grow route groups (`(auth)`, `(app)`, `org/[id]`, `messages/[id]`) and shared context.

---

## 4. Existing features

Only template demo content exists.

1. **Splash animation.** `animated-icon.tsx` plays an Expo logo animation and hides the splash screen. Colors are Expo blue `#208AEF` (line 126 and `app.json` line 31).
2. **Home screen.** Shows the Expo logo, "Welcome to Expo" (`index.tsx:38`) and three hint rows: "Try editing", "Dev tools", "Fresh start". It is a tutorial screen.
3. **Explore screen.** Six collapsible panels that explain Expo Router, platform support, images, dark mode and animations (`explore.tsx`).
4. **Tab navigation.** Two tabs, Home and Explore. The web bar is labeled "Expo Starter" (`app-tabs.web.tsx:61`).
5. **Light and dark mode.** Follows the device setting only. No manual switch.
6. **Splash/status config.** `app.json` sets name `ONE`, slug `ONE`, scheme `one`, icon, adaptive icon.

**Verified:** no screen shows product data. No user can sign up, post, join an organization or send a message.

---

## 5. Missing features

Every product capability in the brief is missing. Grouped by domain:

**Identity and accounts**
- Registration, sign-in, sign-out, password reset, email/phone verification.
- Personal profile, avatar, bio, display name, handle.
- One account in multiple organizations.
- Session handling, token refresh, device management, account deletion.

**Social**
- Post composer with text, images and video.
- Feed (global, community, organization, following).
- Stories, short-form video.
- Comments and threaded replies.
- Reactions, share, repost.
- Follow, unfollow, discovery, search.
- Bookmarks.
- Notifications (in-app and push).
- Content moderation, reporting, blocking, mute.

**Messaging**
- Direct, group, organization, community and department conversations.
- Message history, attachments, reactions, replies.
- Unread counts, search.
- Real-time delivery, typing indicators, presence.

**Organizations**
- Creation, verification, branding, settings.
- Membership, invitations, join requests, removal.
- Departments and groups.
- Leadership and configurable roles/permissions.
- Announcements, events, organization feed, admin reports.
- Per-organization data isolation.

**Platform**
- Backend API, database schema, migrations.
- Media storage and delivery.
- Push notification service.
- Search index.
- Audit log, rate limiting, abuse controls.
- Analytics and crash reporting.
- Privacy policy, terms, data export.

---

## 6. Broken or incomplete features

1. **Typecheck fails.** `npx tsc --noEmit` reports two errors:
   - `src/components/animated-icon.web.tsx(5,21): TS2307: Cannot find module './animated-icon.module.css'`
   - `src/constants/theme.ts(6,8): TS2882: Cannot find module or type declarations for side-effect import of '@/global.css'`
   Cause: the generated file `expo-env.d.ts` and the `.expo/types` folder do not exist yet. Expo creates them on `expo start`. **The type gate is therefore red on a fresh checkout until the dev server runs once.** This is a real release-process problem, not an app bug.
2. **No version control.** `.git` is absent, so there is no branch to protect, no review flow and no rollback. The declared GitHub remote responds 404 to an anonymous request. The repo is either private or does not exist. **Unverified which.**
3. **Template identity in the UI.** The app title, icon, splash and web bar still show Expo branding. This is expected for a starter, but it must not ship.
4. **Web and native tab bars differ.** Native uses `NativeTabs` with PNG icons; web uses a custom pill bar with "Expo Starter" and a Docs link. Two implementations to maintain. Keep the split, but both must share the same five-destination model.
5. **Hard-coded brand colors.** Expo blue `#208AEF` and `#E6F4FE` sit in `app.json` and `animated-icon.tsx`, outside the theme file. They will not follow a rebrand.
6. **Placeholder dependencies.** `@expo/ui` and `expo-glass-effect` are installed but unused in `src/`. Native-only features will need a development build.

---

## 7. UI/UX assessment

**Verified state**
- Token set: 5 colors per theme, 7 spacing values, 3 type sizes plus 3 special styles. Radius values are hard-coded (12, 40, 24). No elevation, border, opacity or motion tokens.
- Type scale: 14/16/32/48 px. Body weight 500. No tabular numbers, no long-form reading style.
- Colors: pure `#000000`/`#ffffff` backgrounds with grey tints. No brand hue, no semantic colors (success, danger, warning, info), no focus ring.
- Layout: `MaxContentWidth = 800` on web, single column. No grid, no responsive breakpoints.
- States: only the demo screens. No empty, loading, error, offline or skeleton states.
- Motion: one splash animation, one 200 ms fade, one 60 s logo rotation. No shared motion rules, no reduced-motion check.
- Accessibility: text uses `<Text>` (accessible by default). No labels on icon-only buttons, no focus management, no dynamic type handling, no contrast test.
- Brand: none. The name "ONE" is in `app.json`, but no logo, palette, voice or layout identity exists.

**Assessment:** this is an Expo demo, not a design system. ONE needs an original identity. The brief forbids copying Instagram, Facebook or TikTok, and the current UI has no identity to protect. Start clean.

**Recommendation (not implemented)**
- Build a token layer first: color, type, space, radius, elevation, motion, breakpoints, in light and dark.
- Pick one distinctive direction. Example: warm paper light theme, deep ink dark theme, one saturated accent, a display serif or a strong grotesk for headings. The template already hints at Spline Sans in `global.css`.
- Use the five destinations as the only persistent shell. Context switching (global / community / organization) must change the header and feed, not the tab bar.
- Define the state kit: skeleton, empty, error, offline, permission-denied.
- Set accessibility rules: 4.5:1 text contrast, 44 px touch targets, labelled controls, focus order, reduced motion.

---

## 8. Security assessment

**Verified**
- No authentication and no authorization code exists.
- No user data, no API keys, no secrets in the tree. `app.json` holds no endpoint or key.
- External links open in an in-app browser through `expo-web-browser` (`external-link.tsx`).
- Typed routes and the React Compiler are on (`app.json:38-39`). Both are compile-time safety, not security.
- Web output is server-rendered (`app.json:23`), so any web deployment must run a server runtime.

**Risks for the build ahead**
- **Client-side permission checks.** In a social app, hiding a button is not authorization. Every read and write must be checked on the server, scoped to the user and the organization.
- **Organization isolation.** One account in many organizations means every query and every realtime channel needs an organization boundary. A missing filter leaks private data.
- **Media access.** Uploads need type and size checks, virus scanning, signed URLs and per-organization access rules. Public buckets will leak.
- **Messaging.** Direct and group conversations need membership checks on read, write and realtime subscribe.
- **Rate limits and abuse.** Posting, commenting, messaging, invites and search all need server-side limits.
- **Sessions.** Use short-lived access tokens with refresh rotation, revocable devices and secure storage (`expo-secure-store`).
- **Audit log.** Role changes, removals, announcements and admin actions need an append-only log.
- **Input validation.** Validate on the server with a shared schema. Never trust the client.
- **Web surface.** The SSR web build needs headers: CSP, HSTS, frame-ancestors, and CSRF protection for cookie sessions.

No finding above is a current vulnerability, because the app has no data or accounts. They are design requirements.

---

## 9. Database and backend assessment

**Verified:** there is no backend, no database, no schema, no migration, no API contract, no storage bucket and no realtime service. There is no `server/` folder and no HTTP dependency.

**Assessment:** this is the largest gap. The product cannot be built as a local-only app. The following choices are open and must be decided before feature work:

| Concern | Options | Notes |
|---|---|---|
| API | Managed backend (Supabase/Postgres) or custom Node/TypeScript service | Managed gives auth, storage, realtime and row-level security quickly. Custom gives control and fits complex org permissions. |
| Database | PostgreSQL | Relational fits users, organizations, memberships, roles, posts, threads. |
| Media | S3-compatible object storage with signed URLs | Video needs transcoding and thumbnails. |
| Realtime | WebSocket service or a managed channel product | Needed for messaging, presence, typing, notifications. |
| Push | Expo Notifications + APNs/FCM | Requires a development build, not Expo Go. |
| Search | Postgres full-text first, dedicated index later | Avoid premature complexity. |

**Recommendation (not implemented):** PostgreSQL with explicit organization scoping, an API layer that enforces authorization, a policy/role table, append-only audit tables and signed media URLs. Keep the client thin and stateless apart from a cached session.

---

## 10. Technical risks

1. **No git history.** No rollback, no review, no CI hooks. Highest process risk. Fix before any feature work.
2. **Red typecheck on fresh checkout.** Generated types are missing from the repo. Add a `prepare` step or commit the generated types, and gate PRs on `tsc`.
3. **No tests, no CI.** Every change is unguarded. A social app with roles and messaging needs contract tests at minimum.
4. **Template drift.** The repo is unmodified `create-expo-app` output. Rebasing on a newer template later means manual reconciliation. Decide the structure now.
5. **Cross-platform divergence.** Native and web tab bars are separate files. Adding five destinations doubles the work. Define one navigation model with a shared config.
6. **Feature scope.** The brief spans social, messaging and organization management. That is three products. A phased plan is required or the codebase will sprawl.
7. **Expo Go limits.** Native modules (`@expo/ui`, `expo-glass-effect`, push, video) need a development build. Plan EAS builds early.
8. **Web SSR.** `web.output: "server"` needs a Node host. Static export would be simpler for a first web release.
9. **No error or performance tooling.** No Sentry, no analytics, no bundle budget.
10. **Folder confusion.** The repo sits inside `projects/one`, and a separate Android Studio project uses the same product name. All production work must stay inside `projects/one/ONE`.

---

## 11. Recommended architecture (recommendation only)

**Client**
- Keep Expo Router + TypeScript. Keep the platform split for tabs.
- Route groups: `(auth)` for sign-in flows, `(app)` for the five destinations, `org/[orgId]` for organization context, `messages/[threadId]` for conversations.
- A session provider, a data layer (typed API client + cache), and a realtime provider behind one interface.
- Feature folders: `features/feed`, `features/orgs`, `features/messages`, `features/profile`, `features/notifications`.
- Design tokens in `src/theme`, consumed by primitives (`Text`, `Surface`, `Button`, `Avatar`, `Field`). Replace `ThemedText`/`ThemedView` with these primitives over time.

**Server**
- PostgreSQL as the source of truth.
- One API service with typed endpoints, request validation and a permission check per operation.
- Role model: platform role, organization role, department role. Permissions as data, not code branches.
- Media: upload intent → signed PUT → virus scan → public/private variant.
- Realtime: authenticated channels scoped by conversation and organization.
- Notifications: event queue → fan-out worker → push and in-app inbox.
- Audit: append-only table for admin and role actions.

**Non-functional**
- Rate limits per user, per organization and per IP.
- Idempotency keys for posts, messages and payments if added later.
- Pagination by cursor on every list.
- Soft delete plus retention rules for compliance.

---

## 12. Recommended design direction (recommendation only)

- **Positioning:** a calm, premium, global community space. Not a clone of any consumer feed app.
- **Palette:** one deep neutral (ink), one warm paper tone, one saturated accent used only for action and presence. Semantic colors for states.
- **Type:** one display face for names and headings, one text face for body, tabular numerals for counts. The template already loads Spline Sans on web.
- **Shape:** consistent radii scale, restrained elevation, no glass everywhere.
- **Navigation:** the five destinations stay fixed. The header and context chip change between Global, Community and Organization.
- **Motion:** 150-250 ms, ease-out, only for state change and navigation. Respect reduced motion.
- **Density:** comfortable on phones, wider reading column on web, organization admin screens in a two-pane layout.
- **Accessibility:** WCAG 2.2 AA as the bar. Contrast, focus, labels, touch targets, dynamic type, screen-reader order.
- **Content:** original illustration and iconography. Replace all Expo assets.

---

## 13. Phased roadmap (recommendation only)

**Phase 0 — Foundation (1-2 weeks)**
- Recover the git remote and make a clean first commit. Protect `main`.
- Fix the typecheck gate and add CI: install, typecheck, lint.
- Set up EAS profiles (development, preview, production).
- Define tokens, primitives and the five-destination shell with placeholder screens.
- Decide hosting and the backend model.

**Phase 1 — Identity (2-3 weeks)**
- Sign-up, sign-in, verification, sessions, profile, avatar, handle.
- Server-side authorization baseline and audit log.

**Phase 2 — Social core (3-4 weeks)**
- Posts with text and images, feed, comments, reactions, follow, search, bookmarks.
- Media pipeline, moderation basics, reporting.

**Phase 3 — Organizations (3-4 weeks)**
- Organization creation, membership, invitations, departments, configurable roles.
- Organization feed, announcements, events, admin reporting.

**Phase 4 — Messaging (3-4 weeks)**
- Direct and group threads, history, attachments, reactions, replies, unread counts, search.
- Realtime delivery, typing, presence.

**Phase 5 — Scale and launch (2-3 weeks)**
- Notifications, performance, caching, offline handling.
- Security review, penetration test, privacy policy, store assets.
- Staged rollout.

Total: about 14-20 weeks for a small team. This is an estimate, not a commitment.

---

## 14. Testing and release strategy (recommendation only)

**Testing**
- Unit: token logic, permission rules, formatting. Use `jest-expo`.
- Contract: every API endpoint with valid, invalid and unauthorized input.
- Component: primitives and key screens with React Native Testing Library.
- End-to-end: Maestro flows for sign-in, post, join organization, send message.
- Type and lint gates on every pull request. No merge on red.
- Accessibility checks: automated contrast and label checks, plus manual screen-reader passes.

**Release**
- EAS Build for Android and iOS. EAS Update for JavaScript-only fixes.
- Three environments: development, preview (internal), production. Separate projects, keys and databases.
- Crash reporting and analytics before public beta.
- Staged rollout: internal → 5% → 25% → 100%.
- Web: decide SSR or static export, then pick a host. Add security headers and CSP.
- Backups: nightly database dumps with restore drills. Media versioning on.

---

## 15. Verified facts vs recommendations

**Verified by file inspection or command**
- The folder is a template app with 943 lines in `src/`, two routes, two tab bars, 5 colors per theme.
- No auth, backend, database, storage, realtime, tests, CI, env files or git history.
- `tsc --noEmit` reports two module-resolution errors.
- GitHub remote returns HTTP 404 anonymously.
- Expo SDK 58.1.2, RN 0.88.2, React 19.3.0, TypeScript 6.0.3, Expo Router 58.0.35.

**Assumptions**
- The GitHub repository is private, and the local folder came from a template rather than a clone.
- The separate Android Studio project has no shared code with this repo.
- The team size and timeline in the roadmap are estimates.

**Recommendations** are in sections 7, 9, 11, 12, 13 and 14. None are implemented.

---

## 16. Stop point

The audit is complete. No source file was changed. No dependency was added. No commit, push or deploy was made.

Await approval before Phase 0 work.
