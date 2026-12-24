import type { ServiceSlug } from "@/types/content";

type IconProps = { className?: string; strokeWidth?: number };

export function CheckIcon({ className = "h-4 w-4", strokeWidth = 2.4 }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function InfoIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
    </svg>
  );
}

const serviceIconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ServiceIcon({ slug }: { slug: ServiceSlug }) {
  if (slug === "akademik") {
    return (
      <svg {...serviceIconProps}>
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" />
        <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
      </svg>
    );
  }
  if (slug === "web") {
    return (
      <svg {...serviceIconProps}>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 8.5h18M8.5 12l-1.8 2 1.8 2M15.5 12l1.8 2-1.8 2" />
      </svg>
    );
  }
  if (slug === "data") {
    return (
      <svg {...serviceIconProps}>
        <path d="M4 20V9M9.3 20V5M14.7 20v-8M20 20V3M2.5 20h19" />
      </svg>
    );
  }
  if (slug === "desain") {
    return (
      <svg {...serviceIconProps}>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M7.5 13.5h5M7.5 16.5h9" />
      </svg>
    );
  }
  return (
    <svg {...serviceIconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M10 9.2l5 2.8-5 2.8z" />
    </svg>
  );
}
