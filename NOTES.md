# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

I picked **Option B** (teaching `ProtectedRoute` about roles). Centralizing the authorization rule makes the code much more scalable. If the application expands to multiple admin sub-pages, I can secure them with a single line of prop configuration rather than duplicating role-checking logic inside every new page component. 

I would only switch to **Option A** if the admin page required highly granular conditional rendering—such as allowing a normal user to see 80% of the page but hiding specific fields, rather than blocking access to the entire page layout itself.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

This moment occurs because the client application does not immediately know who the user is on mount. The frontend must asynchronously hit the backend `/api/me` endpoint to read the `httpOnly` cookie and verify the session. During this round-trip network request, `isAuthenticated` defaults to `false`.

To prevent unauthorized UI flashing:
1. While the state variable `loading` is `true`, `ProtectedRoute` intercepts the render and displays a **spinner**, blocking the actual page content from mounting prematurely.
2. If `loading` finishes and the user is unauthenticated, the component triggers a redirect hook and safely returns **`null`**. This ensures the restricted dashboard content is never returned or blinked on screen before the user is successfully pushed back to the `/login` page.



## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

The decision is driven by evaluating the user state via the `useAuth()` hook directly inside the `PostsPage` mapping loop. It uses inline short-circuit evaluation: `{user?.role === "ADMIN" && <button>...</button>}`. 

Because this condition evaluates to `false` for a normal `USER`, React does not emit the node to the Virtual DOM. In the actual browser markup (the inspected HTML), a normal user sees absolutely nothing—no hidden elements, no disabled styling, and no button tags. The element simply does not exist in their DOM tree.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

The Navbar dynamically adjusts its UI across three distinct states:
* **Logged Out:** Renders only the "PostHub" brand logo and a primary "Login" link button.
* **Logged in as USER:** Renders the logo, a link to the "Posts" feed, the user's explicit profile name alongside a muted "user" role badge, and a "Sign Out" action button.
* **Logged in as ADMIN:** Renders everything the regular user sees, plus an extra navigational link pointing directly to the restricted "/admin" panel.

The single value driving this entire structural variance is the global **`user` state object** (specifically its presence for `isAuthenticated` and its nested `user.role` property) provided by the `useAuth` context.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

If I had another hour, I would implement a **"redirect to original destination"** pattern. Right now, if an unauthenticated user attempts to visit `/posts` and gets intercepted, they are sent to `/login`. I would append the intended target as a query parameter (e.g., `/login?redirectTo=/posts`) so that upon successful authentication, the UX immediately routes them back to where they originally wanted to go, instead of dumping them onto a generic landing view.
