"use client";

import { translate, type Locale } from "../i18n";

export default function BackToTop({ locale }: { locale: Locale }) {
  return (
    <>
      <a
        className="whatsapp-float"
        href="https://wa.me/212693525933"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={locale === "fr" ? "Nous contacter sur WhatsApp" : "Contact us on WhatsApp"}
        title={locale === "fr" ? "Nous contacter sur WhatsApp" : "Contact us on WhatsApp"}
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path d="M16 3.5a12.3 12.3 0 0 0-10.5 18.7L4 28l6-1.6A12.3 12.3 0 1 0 16 3.5Z" />
          <path d="m11.1 9.3-1.3 1.2c-.5.5-.6 1.2-.3 2 1.4 3.5 4.1 6.2 7.6 7.6.8.3 1.5.2 2-.3l1.2-1.3-3.1-2.2-1.3 1.2a10.7 10.7 0 0 1-3.8-3.8l1.2-1.3-2.2-3.1Z" />
        </svg>
      </a>
      <button
        type="button"
        className="back-to-top"
        aria-label={translate(locale, "Back to top")}
        title={translate(locale, "Back to top")}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 19V5m-6 6 6-6 6 6" />
        </svg>
      </button>
    </>
  );
}