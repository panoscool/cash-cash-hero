/**
 * The default redirect path after a successful login
 */
export const AUTH_SUCCESS_REDIRECT = "/dashboard";

/**
 * Routes that are used for authentication, these routes will redirect logged in users to /dashboard
 */
export const authRoutes = [
  "/sign-in",
  "/sign-up",
  "/reset-password",
  "/forgot-password",
];
