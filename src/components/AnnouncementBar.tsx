import { useState } from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#0F0F0F] text-white border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="hidden sm:block w-5" aria-hidden="true" />
        <p className="text-center font-normal tracking-wide text-white/95 truncate">
          Cash on Delivery inside Kathmandu Valley{" "}
          <span className="mx-2 text-white/40" aria-hidden="true">
            ·
          </span>{" "}
          Free Valley delivery over Rs. 5,000{" "}
          <span className="mx-2 text-white/40 hidden md:inline" aria-hidden="true">
            ·
          </span>{" "}
          <Link
            to="/shop?category=New+Arrivals"
            className="hidden md:inline underline underline-offset-4 hover:text-[#EAE3D9] transition-colors"
          >
            Explore New Arrivals
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="shrink-0 p-1 text-white/70 hover:text-white transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
