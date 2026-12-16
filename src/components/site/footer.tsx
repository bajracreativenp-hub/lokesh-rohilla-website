import { Container } from "@/components/ui/layout";
import { PENDING } from "@/lib/content";

const WHATSAPP_URL =
  "https://wa.me/9779714639963?text=Hi%20Lokesh%20Sir%2C%20I%27d%20like%20to%20inquire%20about%20the%203-Day%20Business%20Summit.";

const ON_THIS_PAGE = [
  { label: "Diagnostic Reels", href: "/businessdoctor#reels" },
  { label: "Client Video Stories", href: "/businessdoctor#reviews" },
  { label: "About Lokesh", href: "/businessdoctor#about" },
  { label: "Summit Q&A", href: "/businessdoctor#faq" },
  { label: "Office & Map", href: "/businessdoctor#location" },
  { label: "Reserve Your Seat", href: "/businessdoctor#contact" },
] as const;

/**
 * Dark editorial footer scoped to landing-page sections while other pages are
 * temporarily hidden.
 */
export function Footer() {
  return (
    <footer className="band-dark">
      <Container className="section-y">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex max-w-md flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-white text-[0.8125rem] font-extrabold text-canvas"
              >
                LR
              </span>
              <span className="text-[0.9375rem] font-extrabold">Lokesh Rohilla</span>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              Business Doctor &amp; Transformation Leader. Helping founders and organizations
              turn operational complexity into systems that hold.
            </p>
            <div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#B2C5FF] px-6 text-sm font-semibold text-[#1A1C1C] transition-opacity duration-150 hover:opacity-90"
              >
                Contact Us on WhatsApp
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav aria-label="Footer On This Page">
              <p className="eyebrow mb-4">On This Page</p>
              <ul className="flex flex-col gap-3">
                {ON_THIS_PAGE.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-ink-muted transition-colors duration-200 ease-brand hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="eyebrow mb-4">Direct Contact</p>
              <ul className="flex flex-col gap-3 text-sm text-ink-muted">
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 ease-brand hover:text-accent"
                  >
                    WhatsApp: +977 971-4639963
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:connect@lokeshrohilla.com"
                    className="transition-colors duration-200 ease-brand hover:text-accent"
                  >
                    connect@lokeshrohilla.com
                  </a>
                </li>
                <li>Khumaltar Height, Civil Homes, Phase IV, Lalitpur</li>
                <li>Mon&ndash;Sat &middot; 10:00 AM &ndash; 6:00 PM</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-1.5 rounded-card bg-surface px-5 py-4 sm:flex-row sm:items-center sm:gap-3">
          <span className="eyebrow shrink-0">Contact</span>
          <p className="text-xs leading-relaxed text-ink-muted">{PENDING.contact}</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-hairline pt-8 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 Lokesh Rohilla, Business Doctor. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
