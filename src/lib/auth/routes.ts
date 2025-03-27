/**
 * The default redirect path after a successful login
 */
export const AUTH_SUCCESS_REDIRECT = "/dashboard";

/**
 * Routes that are accessible to the public, these routes do not require authentication
 */
export const publicRoutes = ["/", "/verify-email"];

/**
 * Routes that are used for authentication, these routes will redirect logged in users to /dashboard
 */
export const authRoutes = ["/login", "/register", "/error", "/reset-password", "/forgot-password"];
