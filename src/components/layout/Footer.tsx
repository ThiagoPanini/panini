import { profile } from "@/data/profile";
import { SocialLink } from "@/components/ui/SocialLink";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] px-4 py-8 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-[var(--max-width-content)] flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="text-sm text-[var(--color-muted)]">
          &copy; {currentYear} {profile.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {profile.socialLinks.map((link) => (
            <SocialLink key={link.platform} link={link} />
          ))}
        </div>
      </div>
    </footer>
  );
}
