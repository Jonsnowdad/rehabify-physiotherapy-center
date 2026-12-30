"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { buildPhoneUrl, buildWhatsAppUrl, clinicConfig } from "@/config/clinic";
import type { Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/BrandMark";

interface MobileMenuProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function MobileMenu({ locale, dictionary }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeMenu(restoreFocus = false) {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();

  const drawer =
    isOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={dictionary.accessibility.mobileNavLabel}
            className="fixed inset-0 z-50 flex justify-end"
          >
            {/* Opaque dimmed backdrop */}
            <div
              aria-hidden="true"
              onClick={() => closeMenu(true)}
              className="fixed inset-0 bg-deep-forest/60 backdrop-blur-[2px]"
            />

            {/* Solid Warm Ivory drawer surface mounted via portal outside sticky header */}
            <div className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-border bg-ivory px-6 py-5 shadow-2xl">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <BrandMark />
                  <button
                    ref={closeRef}
                    type="button"
                    aria-label={dictionary.accessibility.closeMenuLabel}
                    onClick={() => closeMenu(true)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-paper text-forest hover:bg-pale-sage"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label={dictionary.accessibility.mobileNavLabel}
                  className="mt-6 flex flex-col gap-1"
                >
                  {dictionary.nav.items.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => closeMenu(false)}
                      className="flex min-h-[48px] items-center rounded-xl px-3 text-lg font-semibold text-forest hover:bg-pale-sage"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <div className="flex flex-col gap-3">
                  <Button
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => closeMenu(false)}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{dictionary.nav.primaryCta}</span>
                  </Button>
                  <Button
                    href={phoneUrl}
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => closeMenu(false)}
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {dictionary.nav.callCta}:{" "}
                      {clinicConfig.contact.callPhone.value.display}
                    </span>
                  </Button>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {clinicConfig.address.value[locale]}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={dictionary.accessibility.openMenuLabel}
        onClick={() => setIsOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-paper text-forest hover:bg-pale-sage"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>
      {drawer}
    </div>
  );
}
