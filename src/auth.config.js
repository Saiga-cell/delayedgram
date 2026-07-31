// src/auth.config.js
import { NextResponse } from "next/server";

export const authConfig = {
  pages: {
    signIn: "/",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      console.log("🔒 AUTHORIZED CALLED →", nextUrl.pathname, " | LoggedIn:", !!auth?.user);

      const isLoggedIn = !!auth?.user;
      const isOnProtectedRoute =
        nextUrl.pathname.startsWith("/posts") ||
        nextUrl.pathname.startsWith("/reels") ||
        nextUrl.pathname.startsWith("/inbox") ||
        nextUrl.pathname.startsWith("/search") ||
        nextUrl.pathname.startsWith("/profile") ||
        nextUrl.pathname.startsWith("/notifications") ||
        nextUrl.pathname.startsWith("/settings");

      const isOnAuthRoute =
        nextUrl.pathname.startsWith("/") || nextUrl.pathname.startsWith("/signup");

      // 1. If trying to access protected route (/posts)
      if (isOnProtectedRoute) {
        if (isLoggedIn) return true;
        return false; // redirect to login
      }

      // 2. If logged in and trying to access login/signup → redirect to /posts
      if (isLoggedIn && isOnAuthRoute) {
        return NextResponse.redirect(new URL("/posts", nextUrl));
      }

      // 3. Everything else is allowed
      return true;
    },
  },
  providers: [],
};
