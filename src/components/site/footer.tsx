import { Container } from "@/components/ui/layout";
import { PENDING } from "@/lib/content";

const WHATSAPP_URL =
  "https://wa.me/9779714639963?text=Hi%20Lokesh%20Sir%2C%20I%27d%20like%20to%20inquire%20about%20the%203-Day%20Business%20Summit.";

const ON_THIS_PAGE = [
  { label: "Diagnostic Reels", href: "#reels" },
  { label: "Client Video Stories", href: "#reviews" },
  { label: "About Lokesh", href: "#about" },
  { label: "Summit Q&A", href: "#faq" },
  { label: "Office & Map", href: "#location" },
  { label: "Reserve Your Seat", href: "#contact" },
] as const;

/**
 * Dark editorial footer scoped to landing-page sections while other pages are
 * temporarily hidden.
 */
export function Footer() {
  return (
    <footer className="band-dark border-t border-white/10 !bg-[#0B1730]">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex max-w-md flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-md border border-white/20 bg-white/5 text-xs font-bold tracking-wider text-white"
              >
                LR
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-white">
                Lokesh Rohilla
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#B6C2D6]">
              Business Doctor &amp; Transformation Leader. Helping founders and organizations
              turn operational complexity into systems that hold.
            </p>
            <div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-white/25 bg-white px-5 text-[13px] font-semibold text-[#0B1730] transition-colors duration-150 hover:bg-[#E8EEFC]"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 sm:gap-16">
            <nav aria-label="Footer On This Page">
              <p className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-[#9DB8FF] uppercase">
                On This Page
              </p>
              <ul className="flex flex-col gap-2.5">
                {ON_THIS_PAGE.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-[#C7D2E4] transition-colors duration-150 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-[#9DB8FF] uppercase">
                Direct Contact
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-[#C7D2E4]">
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-white"
                  >
                    WhatsApp: +977 971-4639963
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:connect@lokeshrohilla.com"
                    className="transition-colors duration-150 hover:text-white"
                  >
                    connect@lokeshrohilla.com
                  </a>
                </li>
                <li>Mahalaxmisthan, Lalitpur, Kathmandu</li>
                <li>Mon&ndash;Sat &middot; 10:00 AM &ndash; 6:00 PM</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-[#A7B5CC] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Lokesh Rohilla, Business Doctor. All rights reserved.</p>
          <p className="text-[#A7B5CC]">{PENDING.contact}</p>
        </div>
      </Container>
    </footer>
  );
}
