/**
 * The default redirect path after a successful login
 */
export const AUTH_SUCCESS_REDIRECT = "/dashboard";

/**
 * Routes that are accessible to the public, these routes do not require authentication
 */
export const publicRoutes = ["/"];

/**
 * Routes that are used for authentication, these routes will redirect logged in users to /dashboard
 */
export const authRoutes = ["/sign-in", "/sign-up", "/reset-password", "/forgot-password"];

/**
 * Routes that are accessible to authenticated users, with admin role
 */
export const adminRoutes = ["/admin"];
