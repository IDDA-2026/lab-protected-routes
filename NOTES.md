# Design log

---

## 1. The role check: which option did you pick?

I picked **Option B** — I added a `requiredRole` prop to `ProtectedRoute`
(`<ProtectedRoute requiredRole="ADMIN">`) instead of checking the role inside
the admin page itself.

The reason is that the rule "only ADMIN can see this" stays in one place
(`ProtectedRoute.js`). So every page that needs this check just becomes one
line, instead of writing `user.role === "ADMIN" ? <Panel /> : <AccessDenied />`
again and again in every page. If this app had ten admin pages, Option A
means copying that same check ten times. With Option B I just write
`requiredRole="ADMIN"` ten times and the real logic stays in one file.

I would switch to Option A only if one specific page needed a different
"access denied" design (for example, showing a small preview instead of a
plain message) — that kind of special case doesn't fit well inside a
reusable component.

## 2. The flash problem

When the page loads for the first time, `useAuth()` is still waiting for an
answer from `GET /me`. That request takes a moment, so for a short time the
app doesn't actually know yet if the user is logged in, even if they have a
valid cookie.

`ProtectedRoute` handles this with the `loading` flag. While `loading` is
true, it shows a spinner instead of the real content or a redirect. Only
after `loading` becomes `false` do we check `isAuthenticated`. If the check
fails, we call `router.push("/login")` and also `return null` in that same
render. The `null` is what stops the protected page from flashing on screen
for that short moment before the redirect actually happens.

## 3. Gating the delete button

This decision is made directly in `app/posts/page.js`, right next to the
button itself:

```jsx
{user?.role === "ADMIN" && (
  <button onClick={() => handleDelete(post.id)}>Delete</button>
)}
```

A normal `USER` doesn't see a disabled button or a hidden one — the button
is simply not there in the markup at all. Since React never renders it, it's
not even in the DOM, so it can't be found in devtools or clicked by mistake.

## 4. The navbar in each state

- **Logged out:** only shows the "Login" button.
- **Logged in as USER:** shows the user's name, a role badge ("USER"), and a
  "Sign Out" button.
- **Logged in as ADMIN:** same as USER, but the role badge says "ADMIN".

The one value that controls all of this is `isAuthenticated` (which comes
from `!!user` in `AuthContext`) for switching between Login and
Name/Sign-Out, and `user.role` for what text shows inside the badge.

## 5. If I had another hour

- Add the "redirect after login" stretch goal — pass the path the user
  wanted as `/login?redirect=/admin`, so someone bounced from `/admin` goes
  back to `/admin` after logging in, instead of always going to `/posts`.
- Highlight the active nav link using `usePathname()`.
- Add a short "Signing out..." state on the Sign Out button so it doesn't
  feel too sudden.
- Save deleted posts somewhere (like localStorage) so they don't come back
  after a refresh, since jsonplaceholder doesn't actually delete them on
  their server.