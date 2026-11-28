
type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="Innov Tech Solutions"
      width={800}
      height={319}
      className={`h-10 w-auto md:h-11 ${variant === "light" ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}
