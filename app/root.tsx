import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { useState, useEffect } from "react";
import type { Route } from "./+types/root";
import { SnackbarProvider } from "notistack";
import "./app.css";
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Environment } from "~/utils/config/environment.config";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
  {
    rel:"stylesheet",
    href:"https://fonts.googleapis.com/css2?family=Madimi+One&display=swap"
  },
  {
    rel:"stylesheet",
    href:"https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
  }
];
export function HydrateFallback() {
  return (
    <div className="flex items-center justify-center h-screen w-screen bg-white">
      <div className="text-gray-700 text-lg font-medium animate-pulse">
        Loading your experience...
      </div>
    </div>
  );
}
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
       <GoogleOAuthProvider clientId={"37012528428-qpn0b0bbrup6jvkkmk7s2sa9ffq6vjeh.apps.googleusercontent.com"}>
        <SnackbarProvider
          dense
          anchorOrigin={{ horizontal: "center", vertical: "top" }}
        >
          {children}
        </SnackbarProvider>
       </GoogleOAuthProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // 👇 This is the first-time mount loader (optional)
    return <HydrateFallback />;
  }

  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
