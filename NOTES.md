# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

**Option B** — `ProtectedRoute` accepts an optional `requiredRole` prop. If the
user is logged in but their role does not match, the wrapper renders an Access
Denied screen instead of the children. I picked this because the admin page stays
focused on admin UI, and any future admin-only route is one line:
`<ProtectedRoute requiredRole="ADMIN">`. I would switch to Option A if we only
ever had one role-gated page, or if different pages needed very different
denied-state UX that did not belong in a shared wrapper.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

That moment comes from `AuthProvider`'s initial `GET /me` call. On first paint,
`user` is `null` and `loading` is `true` even when a valid cookie exists — the
backend has not answered yet. `ProtectedRoute` shows a **spinner** while
`loading` is true, so protected content never renders during that check. If the
user is not authenticated after loading finishes, a `useEffect` sends them to
`/login`, and the component **returns `null`** so no protected markup flashes
on screen while the redirect is in flight.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

The decision lives in `app/posts/page.js`: `{user?.role === "ADMIN" && (...)}`.
Only when the logged-in user's role is exactly `"ADMIN"` does React render the
delete button. A normal `USER` sees the post title and body only — no delete
button element exists in the DOM for them, not a hidden or disabled one.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

- **Logged out:** Posts and Admin links, plus a Login button.
- **Logged in as USER:** Posts and Admin links, the user's name with a `USER`
  badge, and a Sign Out button.
- **Logged in as ADMIN:** Same layout, but the badge shows `ADMIN`.

While auth is still loading, a small skeleton placeholder appears instead of
Login or Sign Out. **`isAuthenticated`** (derived from whether `user` is set)
drives the main branch between Login and the signed-in block; `user.role` only
changes the badge text.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

Redirect-after-login, active nav links, and a signing-out state are already in.
Next I would add route-level middleware for an extra server-side guard, wire
delete to a real backend endpoint, and hide the Admin nav link for non-admins so
USERs are not teased with a page they cannot use.
