# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

Option A (checking the role inside the page).Because it is small and we have only 1 admin for now I think.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

happens when waiting for the backend response to the /api/me. We are doing cookie based authentication so frontend doesn't know who is who until request completes (which takes some time)

ProtectedRoute prevents unauthorized rendering in two ways: (AI answer)
The Spinner: While loading is true, it renders only a loading state, ensuring the back-office UI remains completely unmounted.

The return null: If authentication fails, the useEffect fires router.replace("/login"). Returning null during this transition block ensures that absolutely zero protected content leaks onto the screen before the redirect takes place.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

For a regular USER sees absolutely nothing in the actual HTML markup

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?


Logged out: a "Login" button.

Logged in as USER: the user’s name accompanied by a "USER" role badge, and a "Sign Out" button

Logged in as ADMIN: Same looking as a user, but switches the text to an "ADMIN" badge.


## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)


 Access Denied UI: I would upgrade the current static error container on the admin page with a "Return to Feed" utility button.
 And with more research maybe used other hooks that work best for that case.