interface StarProps {
  active?: boolean;
  className?: string;
}

export function Star({ active = false, className = "" }: StarProps) {
  return (
    <span
      aria-hidden="true"
      className={`transition-all duration-300 ${
        active ? "text-[hsl(42,70%,50%)]" : "text-[hsl(30,15%,75%)]"
      } ${className}`}
    >
      ✦
    </span>
  );
}
