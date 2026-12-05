import type { ReactNode } from "react";

interface EditorialLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export function EditorialLink({
  href,
  children,
  className = "",
  external = false,
}: EditorialLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-block group ${className}`}
    >
      <span className="font-serif text-2xl md:text-3xl text-[hsl(30,10%,50%)] group-hover:text-[hsl(42,70%,50%)] transition-colors">
        {children}
      </span>
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[hsl(42,70%,50%)] transform origin-left transition-transform duration-300" />
    </a>
  );
}
