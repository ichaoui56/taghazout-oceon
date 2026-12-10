"use client";

import { translate, type Locale } from "../i18n";

export default function BackToTop({ locale }: { locale: Locale }) {
  return (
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
  );
}