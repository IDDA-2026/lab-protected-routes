# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

**Option B** — `requiredRole` on `ProtectedRoute` (e.g. `<ProtectedRoute requiredRole="ADMIN">`).

To avoid duplicate role checks in pages, it is better to put the check in the route. That gives a clear separation of concerns: the route wrapper owns access, the page owns content. Each gated page is one line instead of repeating the same `user.role` logic everywhere.

I would switch to **Option A** only if the protection logic of pages differed a lot — e.g. each admin page needs its own custom Access Denied screen or different rules.

---

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

`AuthProvider` calls `GET /me` on mount. The cookie may already be there, but `user` stays `null` until the backend responds — so the app briefly looks logged out.

`ProtectedRoute` fixes this with:
- **Spinner** while `loading` — wait for `/me` before deciding anything.
- **`return null`** when not authenticated — redirect happens in `useEffect`, but nothing renders in the meantime, so protected content never flashes.

---

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

Delete is not a route gate — `USER`s are allowed on `/posts`. The check lives in `PostsContent`:

```js
{user?.role === "ADMIN" && <DeletePostButton ... />}
```

A `USER` sees post cards with title and body only. No delete button in the markup — not hidden, just not rendered.

---

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

- **Logged out:** Posts + Admin links, **Login** button.
- **Logged in (`USER` or `ADMIN`):** same links, user **name**, **role** badge, **Sign Out**.

The only difference between `USER` and `ADMIN` is the badge text — both are logged in.

**`isAuthenticated`** drives the Login vs. user-info switch. We also wait for `loading` to finish before reading `user`, so we do not crash on `null`.

---

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

I have already done: redirect after login, active nav links, signing in/out loading states.

Next: real delete API, nicer Access Denied page with a back link, validate redirect URLs, hide Admin nav link for non-admins.
