import { useState } from "react";
import { Shirt } from "lucide-react";

interface ProductMediaProps {
  src: string;
  alt: string;
  focalClass?: string;
  className?: string;
  aspectClass?: string;
}

export function ProductMedia({
  src,
  alt,
  focalClass = "object-center",
  className = "",
  aspectClass = "aspect-[4/3]",
}: ProductMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F1EB] ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${focalClass}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F5F1EB] to-[#E6DFD3] p-4 text-center text-[#6B6966]">
          <Shirt className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
          <span className="text-xs font-medium tracking-wide text-[#0F0F0F]">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
