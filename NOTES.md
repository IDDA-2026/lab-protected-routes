# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

_your answer_
I picked Option B: `ProtectedRoute` accepts a `requiredRole` prop. The app only
has one admin page today, but if it grew to several admin pages I would rather
write `<ProtectedRoute requiredRole="ADMIN">` in each one than repeat the same
role check everywhere. I would switch to Option A if a page needed a very custom
permission message or a more complex per-section permission layout.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

_your answer_
That moment comes from the first `/me` request. The browser may have a valid
httpOnly cookie, but React does not know who the user is until the backend
answers. `ProtectedRoute` shows a spinner while `loading` is true, so protected
content is hidden during that uncertainty. If loading finishes and there is no
user, the component starts the redirect and returns `null`, which prevents a
flash of the protected page while the router moves to `/login`.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

_your answer_
The posts page checks `user?.role === "ADMIN"` from `useAuth()`. That decision
lives beside the post cards because it only affects this page's card actions.
A normal `USER` does not get a hidden or disabled delete button; the conditional
rendering means the delete button is not rendered for them at all.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

_your answer_
Logged out users see the normal Posts and Admin links plus a Login button.
Logged in `USER`s see their name, a `USER` role badge, and a Sign Out button.
Logged in `ADMIN`s see their name, an `ADMIN` role badge, and the same Sign Out
button. The single value driving the difference is the authenticated `user`
from `AuthContext`.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

_your answer_
I added redirect-after-login so a user bounced from `/admin` returns there after
signing in. With another hour, I would highlight the active navbar link with
`usePathname()`, add a small signing-out state, and eventually replace the fake
post delete with a real backend endpoint.
