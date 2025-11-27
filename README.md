# newsHUB

A simple two-part project (Backend + Frontend) for browsing news and basic user sign-in / registration.

This repository contains two folders:

- `Backend/` — an Express + Mongoose API that serves signup / signin routes and stores sample news in MongoDB.
- `Frontend/` — a React create-react-app front-end that consumes the backend API and provides navigation, signup/signin forms, and a news UI.

---

## Project structure (top-level)

- Backend/
  - index.js — Express server and routes (signup, signin, fetch news)
  - models/ — Mongoose models for users and news
  - package.json — backend scripts and dependencies

- Frontend/
  - src/ — React source
    - components/ — major UI components (Navbar.js, Signin.js, Signup.js, News.js, Profile.js, etc.)
    - context/ — (if present) authentication context files
  - package.json — frontend scripts and dependencies

---

## How authentication works (current implementation)

Important: THIS README documents the current, simple client-side authentication flow implemented in this repository. It intentionally does not modify source code.

- App-level state (in `Frontend/src/App.js`) controls whether the user is considered authenticated:
  - `isAuthenticated` (boolean) lives inside `App` state.
  - On successful signin the UI code calls `handleSignIn` (App) which sets `isAuthenticated` to true and stores `isAuthenticated` into `localStorage`.
  - On logout the UI calls `handleLogout` which clears `isAuthenticated` and removes it from `localStorage`.
  - On app load, `App` checks `localStorage.isAuthenticated` to restore the state.

- The backend (Backend/index.js) currently responds to `/api/signin` with a JSON message on a successful signin; it does not issue a JWT or similar token in the existing code.

- This is a lightweight auth flow intended for demonstration and local development. For production, migrating to real tokens (JWT) and secure cookie storage is recommended.

---

## Navbar behavior (UI-only summary)

The `Frontend/src/components/Navbar.js` implements a small, predictable UI policy:

- When the user is NOT authenticated:
  - The Navbar shows "Signin" and "Register" links.
  - If the user clicks the News link while unauthenticated, a small modal prompts them to sign in.

- When the user IS authenticated:
  - The Navbar stops showing the Signin/Register links and instead shows a single "Profile" link plus a Logout button.
  - Clicking Logout will call `onLogout()` (the existing app handler) and navigate to the root route. The logout process and any persisted state clearing remains handled by existing code.

Notes:
- This README is intentionally documenting the UI-only behavior — no changes in authentication or logout flow are present here.
- The `Profile` link is displayed in place of the user email/name (so the navbar remains uncluttered and consistent across the site).

---

## Running the project locally (Windows / PowerShell)

1. Start the backend server

```powershell
cd Backend
npm install
# Uses nodemon in package.json to restart on code changes
npm start
```

Default server URL: http://localhost:4000

2. Start the frontend app

```powershell
cd Frontend
npm install
npm start
```

Open the app at: http://localhost:3000

---

## Quick manual test checklist

1. Start both backend and frontend as shown above.
2. Visit http://localhost:3000 in your browser.
3. As an unauthenticated user you should see "Signin" and "Register" in the Navbar.
4. Sign in with an account that exists on the backend. After a successful sign-in:
   - The app should redirect you to `/news` (protected route) and show "Profile" + "Logout" in the Navbar.
   - Refresh the page — the app will use `localStorage` to rehydrate `isAuthenticated` so the Navbar remains in the logged-in state.
5. Click "Logout" — it should call the app-provided handler and the Navbar should return to its unauthenticated state.

---

## Notes & recommended improvements (future)

- Replace the lightweight client side auth + localStorage `isAuthenticated` boolean with a secure JWT flow issued by the backend.
- Store the access token in an HttpOnly cookie or use a refresh-token strategy instead of long-lived localStorage state.
- Add server-side route authentication middleware to protect API endpoints.
- Add more UI tests / e2e tests to ensure navbar/login/logout flows continue to work.

---

If you'd like, I can prepare a follow-up README expansion (e.g., development notes, how to add JWTs, common issues) or add e2e tests for the auth UI.
