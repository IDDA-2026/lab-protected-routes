# Design log

We grade the *thinking*, not the length. Short, honest answers beat padding.
Write these as you build, not at the end.

---

## 1. The role check: which option did you pick?

I chose **Option B (teaching `ProtectedRoute` about roles)**. Centralizing the authorization logic in the `ProtectedRoute` component keeps page components highly declarative and DRY. If the application grows to have 10 admin pages, we can secure them with a single prop (`requiredRole="ADMIN"`) and keep the "Access Denied" view styling consistent. I would switch to Option A if different admin pages needed wildly different, page-specific layout integrations or custom redirect targets for unauthorized users.

## 2. The flash problem

The moment comes from the initial network roundtrip: on mount, the auth provider sends a `GET /me` request to the backend. While this request is in flight, the local client state starts with `loading = true` and `user = null`. 

To prevent content flashing:
1. While `loading` is true, the `ProtectedRoute` returns a clean centered spinner matching the dashboard design instead of the children.
2. If `isAuthenticated` is false once loading finishes, the component returns `null` immediately. This ensures that during the redirect to `/login` (which takes a fraction of a second), no protected UI elements ever get rendered to the DOM.

## 3. Gating the delete button

The decision to show the delete button is driven by conditional React evaluation (`user?.role === "ADMIN" && <button>...</button>`) in `app/posts/page.js`. Since the role is checked against the authenticated user object from the context, a normal `USER` will have this condition evaluate to `false`. As a result, **nothing is rendered to the DOM**—there is no hidden HTML element or inactive button in the markup, ensuring the client-side markup remains clean and secure.

## 4. The navbar in each state

- **Logged out**: Renders the brand logo ("PostHub"), followed by a skeleton/loading placeholder (during load) or a primary indigo **Login** button.
- **Logged in as USER**: Renders the logo, the link to **Posts** (highlighted if active), the user's name, a gray role badge showing **USER**, and a **Sign Out** button.
- **Logged in as ADMIN**: Renders the logo, links to **Posts** and **Admin** (highlighted if active), the user's name, a red/border-red badge showing **ADMIN**, and a **Sign Out** button.

The single driving value is the `user` state (specifically `user` presence for authentication, and `user.role` for authorization) fetched from `useAuth()`.

## 5. If I had another hour

I would:
1. Implement real API-level delete routing in the Spring Boot backend (`DELETE /api/posts/{id}`), complete with backend Role-based security (`@PreAuthorize("hasRole('ADMIN')")`) so API requests cannot be spoofed.
2. Add smooth micro-animations for card deletion (e.g. using CSS transition/scale) and toast notifications for sign-in, sign-out, and delete operations.
3. Cache the posts or fetch them SSR with revalidation to speed up load time.
