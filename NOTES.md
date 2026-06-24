# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

In step 4 you chose between checking the role inside the admin page (Option A) or
teaching `ProtectedRoute` a `requiredRole` prop (Option B). Which one did you
pick, and why? What would make you switch to the other one?

I went with Option B (putting requiredRole in ProtectedRoute). It just feels cleaner to handle both login and roles in one place. If we add more admin pages later we just reuse the component instead of copying the check everywhere. Maybe I'd use option A if it was just one tiny button to hide instead of a whole page.

## 2. The flash problem

There is a moment when the page first loads where the user *looks* logged out
even though they have a valid session cookie. Where does that moment come from, and what
in your `ProtectedRoute` prevents the user from seeing the wrong thing during it?
(Mention both the spinner and the `return null`.)

That flash is because the GET /me fetch request takes a second to finish, so the app doesn't know who we are yet. 
To fix it, ProtectedRoute looks at the `loading` state from useAuth. If it's true, it returns a spinner. Then if we aren't logged in, it redirects and returns `null` so it doesn't render the protected HTML while it redirects.

## 3. Gating the delete button

How did you decide whether to show the delete button? Where does that decision
live, and what does a normal `USER` actually see in the markup?

I got the user from useAuth and did `{user?.role === "ADMIN" && <button>...}` in the post map inside `app/posts/page.js`. A normal user doesn't see anything in the markup because React just ignores it and doesn't put it in the DOM at all.

## 4. The navbar in each state

Describe what the navbar renders in each of these cases: logged out, logged in as
a `USER`, logged in as an `ADMIN`. What single value drives the difference?

It uses the `isAuthenticated` flag from useAuth.
- Logged out: just shows the Login link.
- Logged in (USER): shows the user name, a little USER badge, and a Sign Out button.
- Logged in (ADMIN): shows the admin's name, an ADMIN badge, and the Sign Out button.

## 5. If I had another hour

What would you add or clean up next? (Redirect after login, active link
highlighting, real delete against a backend, nicer access-denied page...)

I'd probably figure out the redirect after login thing. It's annoying to get sent back to posts when you tried to go to /admin. Also maybe make the active link bold in the navbar so you know where you are. And actually make the delete button call the API.
