# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

**Option B** — I added a `requiredRole` prop to `ProtectedRoute`. If the user is
authenticated but their role does not match, the wrapper renders an Access Denied
screen instead of the page content. That keeps every protected-and-role-gated route
to one line (`<ProtectedRoute requiredRole="ADMIN">`) and puts auth + role logic in
one place.

I would switch to Option A if the app only ever had one admin page and the role
rules were very page-specific (e.g. different messages or partial content for
different roles). Inline checks can be clearer when the gate is a one-off.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

On first load, `AuthContext` starts with `user = null` and `loading = true` while
`GET /api/me` is in flight. Until that request finishes, the app does not know if
the cookie is valid, so `isAuthenticated` is false even for logged-in users.

`ProtectedRoute` handles this in two ways:

1. **Spinner** — While `loading` is true, we show a spinner instead of the protected
   content, so the user never sees posts or admin UI before auth is resolved.
2. **`return null`** — Once loading finishes, if the user is not authenticated we
   trigger a redirect to `/login` but return `null` so nothing flashes on screen
   during the navigation.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

In `PostsContent`, I read `user` from `useAuth()` and set `isAdmin = user?.role === "ADMIN"`.
The delete button is wrapped in `{isAdmin && (...)}`, so it only renders for admins.
A normal `USER` sees the same post cards (title and body) with no delete button — that
element is not in the DOM at all for them, not just hidden with CSS.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

- **Logged out:** Posts and Admin links, plus a Login button.
- **Logged in as USER:** Posts and Admin links, the user's name, a `USER` role badge,
  and a Sign Out button.
- **Logged in as ADMIN:** Same as USER, but the badge shows `ADMIN`.

While auth is still loading, a small skeleton placeholder appears instead of Login
or user info.

The main driver is `isAuthenticated` from `useAuth()` (derived from whether `user`
is set). Name, role badge, and Sign Out vs Login all branch on that. Active link
styling uses `usePathname()` separately.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

Redirect-after-login, active nav links, and a signing-out state are already in.
Next I would wire delete to a real backend endpoint, add a link back to posts on
the Access Denied screen, and maybe hide the Admin nav link for non-admins so
USERs are not teased with a page they cannot use.
