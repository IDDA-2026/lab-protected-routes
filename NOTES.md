# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

**Option B** — I added a `requiredRole` prop to `ProtectedRoute` so any page that needs both auth and a role check is one wrapper: `<ProtectedRoute requiredRole="ADMIN">`. The rule lives in one place, which scales better if the app grows to many admin pages. I would switch to Option A if only one page ever needed a role gate and I wanted to keep `ProtectedRoute` as simple as possible with no extra props.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

That moment comes from `AuthContext`: on first load `user` is `null` and `loading` is `true` while `GET /api/me` is still in flight. Until the backend answers, we do not know if the cookie is valid. The **spinner** shows during `loading` so protected content is never rendered while auth is unresolved. After loading, if the user is not authenticated, **`return null`** keeps the page blank while `useEffect` redirects to `/login`, so there is no flash of the protected page before navigation.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

The decision lives in `app/posts/page.js` with a conditional: `user?.role === "ADMIN"`. Only when that is true is the Delete button rendered. A normal `USER` sees the same post cards (title and body) but **no delete button at all** — the button is not in the DOM, not just hidden with CSS.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

**Logged out:** Posts and Admin links, plus a Login button. **Logged in as USER:** Posts and Admin links, the user's name, a `USER` role badge, and a Sign Out button. **Logged in as ADMIN:** Same layout but the role badge shows `ADMIN`. The single value that drives the difference is **`isAuthenticated`** from `useAuth()` — it switches between the Login link and the name/role/Sign Out block.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

I would add **redirect after login** (`/login?redirect=/admin`) so a bounced user lands back where they intended, highlight the **active navbar link** with `usePathname()`, and wire delete to a real backend endpoint instead of local state only.
