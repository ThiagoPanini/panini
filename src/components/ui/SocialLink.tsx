import type { SocialLink as SocialLinkType } from "@/types/content";

interface SocialLinkProps {
  link: SocialLinkType;
}

const platformIcons: Record<string, string> = {
  GitHub: "GH",
  LinkedIn: "LI",
  Twitter: "TW",
  Bluesky: "BS",
};

export function SocialLink({ link }: SocialLinkProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-sm font-medium text-[var(--color-muted)] transition-all duration-[var(--duration-fast)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
    >
      {platformIcons[link.platform] || link.platform.slice(0, 2).toUpperCase()}
    </a>
  );
}
