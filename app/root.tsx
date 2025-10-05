import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
    useRouteError,
    isRouteErrorResponse,
  } from '@remix-run/react';
  import type { LinksFunction } from '@remix-run/node';
  import tailwindStylesheet from './styles/tailwind.css?url';
  import appStylesheet from './styles/app.css?url';

  export const links: LinksFunction = () => [
    { rel: 'stylesheet', href: tailwindStylesheet },
    { rel: 'stylesheet', href: appStylesheet },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
    },
  ];
  
  export function Layout({ children }: { children: React.ReactNode }) {
    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <Meta />
          <Links />
        </head>
        <body className="font-sans antialiased">
          {children}
          <ScrollRestoration />
          <Scripts />
        </body>
      </html>
    );
  }
  
  export default function App() {
    return <Outlet />;
  }
  
  export function ErrorBoundary() {
    const error = useRouteError();
  
    if (isRouteErrorResponse(error)) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-slate-900 mb-4">{error.status}</h1>
            <p className="text-xl text-slate-600 mb-8">
              {error.status === 404 ? 'Page Not Found' : error.statusText}
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg shadow-blue-500/30"
            >
              Go Home
            </a>
          </div>
        </div>
      );
    }
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-xl text-slate-600 mb-8">Something went wrong. Please try again.</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg shadow-blue-500/30"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }