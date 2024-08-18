import { auth } from "@/auth";

export const LOGIN = "/login";
export const PUBLIC_ROUTES = ["/", "/login"];

export default auth((req) => {
  const { nextUrl } = req;
  const isAuthenticated = !!req.auth;
  const isPublicRoute = PUBLIC_ROUTES.includes(nextUrl.pathname);
  const isLoginPage = nextUrl.pathname === LOGIN;

  if (isAuthenticated && isLoginPage)
    return Response.redirect(new URL("/dashboard", nextUrl));

  if (!isAuthenticated && !isPublicRoute)
    return Response.redirect(new URL(LOGIN, nextUrl));
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
