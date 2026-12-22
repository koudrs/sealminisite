import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Everything except the API, Next internals, metadata images and static files.
  matcher: ["/((?!api|_next|_vercel|apple-icon|.*\\..*).*)"],
};
