import { content } from "@/lib/content";
import { Logo } from "@/components/brand/logo";

/** Enamad trust seal, the two public values of the granted seal (enamad.ir). */
const ENAMAD_SEAL = { id: "9572579", code: "NrJjpAcaT4ECTJVCblYYH5tape36YR7v" };

/** Same markup as enamad.ir gives: Enamad checks the origin, and the picture carries its `code`. */
function EnamadSeal() {
  const query = `?id=${ENAMAD_SEAL.id}&Code=${ENAMAD_SEAL.code}`;
  const sealCode = { code: ENAMAD_SEAL.code };
  return (
    <a href={`https://trustseal.enamad.ir/${query}`} target="_blank" rel="noopener" referrerPolicy="origin">
      {/* eslint-disable-next-line @next/next/no-img-element -- Enamad serves the picture itself; next/image would need it whitelisted */}
      <img
        {...sealCode}
        src={`https://trustseal.enamad.ir/logo.aspx${query}`}
        alt="نماد اعتماد الکترونیکی"
        loading="lazy"
        referrerPolicy="origin"
        className="h-14 w-28 object-contain"
      />
    </a>
  );
}

/** Footer — Figma 48:2 / 48:22 */
export function Footer() {
  const { footer } = content;
  return (
    <footer className="border-t border-border bg-bg-alt pt-14 pb-8">
      <div className="container flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-start">
            <a href="#hero" aria-label="راینو">
              <Logo tone="theme" />
            </a>
            <nav className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {footer.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[14px] font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <p className="text-[14px] leading-[26px] text-text-secondary">{footer.description}</p>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-border pt-[22px] sm:flex-row sm:justify-between">
          <p className="text-[13px] text-text-muted">{footer.copyright}</p>
          <div className="flex items-center gap-4">
            <EnamadSeal />
            <span dir="ltr" className="text-[13px] text-text-muted">
              {footer.domain}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
