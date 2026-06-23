# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

I picked **Option B**: teach `ProtectedRoute` a `requiredRole` prop. This centralizes
auth + role logic so pages stay simple (`<ProtectedRoute requiredRole="ADMIN">`),
making it easy to add more role-gated pages. I'd switch to Option A if a page
needed a very custom UX for unauthorized users (different messages or actions),
or if role checks became highly page-specific.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

The flash happens while the app asks `/api/me` on first load: `loading` is true
until the backend responds, so the UI temporarily looks unauthenticated. The
`ProtectedRoute` avoids this by showing a spinner while `loading` is true and by
calling `router.push('/login')` only after `loading` is false; we return `null`
during the redirect to avoid rendering protected content.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

The delete button is shown only when `user.role === "ADMIN"` (checked via
`useAuth()` in the posts page). For normal `USER`s the delete button is not
rendered at all — the markup contains no button for them.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

- **Logged out**: shows a `Login` link.
- **Logged in (USER)**: shows the user's name, their `role`, and a `Sign Out` button.
- **Logged in (ADMIN)**: same as `USER` (name, role, Sign Out). The single values
	that drive the differences are `isAuthenticated` (presence of login vs user info)
	and `user.role` for admin-only UI elsewhere.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

Short improvements: implement redirect-after-login (`/login?redirect=...`),
highlight active navbar link with `usePathname()`, add a small "Signing out..."
state, improve the Access Denied page styling, and wire delete to a real backend
endpoint if available.
