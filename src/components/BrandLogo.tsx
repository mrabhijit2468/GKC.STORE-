interface BrandLogoProps {
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ inverted = false, size = "md" }: BrandLogoProps) {
  const colorClass = inverted ? "text-white" : "text-[#0F0F0F]";
  const borderClass = inverted ? "border-white/80" : "border-[#0F0F0F]";
  const textSize =
    size === "lg"
      ? "text-2xl sm:text-3xl tracking-[0.16em]"
      : size === "sm"
      ? "text-base tracking-[0.16em]"
      : "text-lg sm:text-xl tracking-[0.18em]";

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${colorClass}`}
    >
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center w-7 h-7 border ${borderClass} font-serif text-sm font-semibold tracking-tight`}
      >
        G
      </span>
      <span className={`font-serif font-semibold uppercase ${textSize}`}>
        GKC <span className="font-normal">STORE</span>
      </span>
    </span>
  );
}
