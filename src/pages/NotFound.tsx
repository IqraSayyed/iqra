import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";

export default function NotFound() {
  const { pathname } = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      pathname,
    );
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[hsl(30,25%,95%)]">
      <Navbar />
      <div className="flex min-h-[calc(100vh-44px)] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-serif text-6xl md:text-8xl text-[hsl(30,10%,15%)] mb-4">
            404
          </h1>
          <p className="mb-8 font-sans text-lg text-[hsl(30,10%,40%)]">
            Oops! Page not found
          </p>
          <Link
            to="/"
            className="font-sans text-sm tracking-wide text-[hsl(42,70%,45%)] hover:text-[hsl(42,70%,40%)] transition-colors"
          >
            Return to Home →
          </Link>
        </div>
      </div>
    </div>
  );
}
