const publicRoutes = [
  "/",
  "/products",
  "/categories",
  "/blog",
  "/about",
  "/contact",
];

export function isPublicRoute(pathname: string): boolean {
  return publicRoutes.some((route) => {
    if (route === "/") {
      return pathname === "/";
    }

    return pathname === route || pathname.startsWith(`${route}/`);
  });
}
