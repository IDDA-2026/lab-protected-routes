# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

**We chose Option B (teaching `ProtectedRoute` a `requiredRole` prop).**
- **Why**: It centralizes routing logic and keeps the admin page thin and focused solely on its content. Adding ten more admin pages is as simple as wrapping them with `<ProtectedRoute requiredRole="ADMIN">` rather than duplicating checks and "Access Denied" UIs in every single page.
- **Why switch**: We would switch to Option A if each restricted page needed radically different "Access Denied" screens (e.g. customized upgrade options, multi-step validation prompts, or specific redirects dependent on the current route).

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

- **Where it comes from**: On initial load, the React client starts with `user = null` and `loading = true`. Since cookie auth is handled by the browser sending the cookie to `/api/me` asynchronously, we don't know if the user is logged in until the fetch completes.
- **Prevention**: While `loading` is true, `ProtectedRoute` renders a loading spinner. If the response comes back unauthorized, it schedules a redirect inside `useEffect` and immediately returns `null` to avoid rendering any child components. This guarantees no protected content is flashed to the user.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

- **Where it lives**: Directly in `app/posts/page.js`, utilizing the `user` object obtained from `useAuth()`.
- **Decision & Markup**: We conditionalize the button rendering: `{user?.role === "ADMIN" && <button ...>}`. For a normal `USER`, this conditional evaluates to false, so the button is completely excluded from the React render tree. The final HTML sent to the DOM contains no markup or trace of the button whatsoever, so the user cannot inspect/bypass it.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

- **Logged Out**: Renders PostHub brand, navigation links, and a blue "Login" button.
- **USER**: Renders brand, links, name ("Demo User"), a gray/indigo badge displaying "(USER)", and a white/gray "Sign Out" button.
- **ADMIN**: Renders brand, links, name ("Ada Admin"), a badge displaying "(ADMIN)", and a "Sign Out" button.
- **Driving Value**: The `user` object from `useAuth()` (and the helper `isAuthenticated = !!user` derived from it).

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

We have already completed the stretch goals of **redirect after login** and **active link highlighting** using `usePathname`.
If we had another hour, we would:
1. Wire the delete button to send a `DELETE /api/posts/:id` request to the backend database to actually persist deletions.
2. Implement skeleton loaders for posts cards instead of a spinner to make page loading look modern.
3. Show a toast notification when a post is deleted.

