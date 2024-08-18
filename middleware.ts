import { auth } from "@/auth";
import { ADMIN_ROLES } from "./config/api";
import { getToken } from "next-auth/jwt";

export const LOGIN = "/login";
export const PUBLIC_ROUTES = ["/", "/login"];

export  default  auth(async (req) => {
  const { nextUrl } = req;

  const session = await auth();

  const isAuthenticated = !!req.auth;
  const isPublicRoute = PUBLIC_ROUTES.includes(nextUrl.pathname);
  const isLoginPage = nextUrl.pathname === LOGIN;
  const isAdmin = isAuthenticated && ADMIN_ROLES.includes(session?.user.role);

  if (isAuthenticated && isLoginPage)
    return Response.redirect(new URL("/app", nextUrl));

  if (!isAuthenticated && !isPublicRoute)
    return Response.redirect(new URL(LOGIN, nextUrl));
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
