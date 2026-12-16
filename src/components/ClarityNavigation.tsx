import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

type Consent = "granted" | "denied";
type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: Clarity;
  }
}

const projectId = import.meta.env.VITE_CLARITY_PROJECT_ID?.trim();
const configured = Boolean(projectId && /^[a-z0-9]+$/i.test(projectId));
const preferenceKey = "nexia_clarity_consent";
const OpenPreferences = createContext<(() => void) | null>(null);

function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(preferenceKey);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function signalConsent(consent: Consent) {
  window.clarity?.("consentv2", { analytics_Storage: consent, ad_Storage: "denied" });
}

function startClarity() {
  if (window.clarity) return;

  const queue: Clarity = (...args) => (queue.q ??= []).push(args);
  window.clarity = queue;
  signalConsent("granted");

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${projectId}`;
  document.head.append(script);
}

export default function ClarityNavigation({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const english = language === "en" || pathname.startsWith("/en/");
  const privatePage = /^\/(?:admin|auth|collaborateurs|portail-client)(?:\/|$)/i.test(pathname);
  const [consent, setConsent] = useState(readConsent);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const needsPrivateReload = configured && privatePage && Boolean(window.clarity);

  useEffect(() => {
    if (needsPrivateReload) {
      window.location.reload();
    } else if (configured && !privatePage && consent === "granted") {
      startClarity();
    }
  }, [consent, needsPrivateReload, privatePage]);

  function saveConsent(value: Consent) {
    try {
      window.localStorage.setItem(preferenceKey, value);
    } catch {
      // The current page still respects the selected preference.
    }
    if (value === "denied" && window.clarity) {
      signalConsent("denied");
      window.location.reload();
      return;
    }
    setConsent(value);
    setPreferencesOpen(false);
  }

  if (needsPrivateReload) return null;
  if (!configured || privatePage) return children;

  return (
    <OpenPreferences.Provider value={() => setPreferencesOpen(true)}>
      {children}
      {(consent === null || preferencesOpen) && (
        <aside aria-label={english ? "Navigation analytics" : "Mesure de la navigation"} className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-900 shadow-lg md:bottom-5">
          <p className="mb-3">
            {english
              ? "Allow Microsoft Clarity to measure clicks, scrolling and navigation on the public site? You can change your choice in the footer."
              : "Autorisez-vous Microsoft Clarity à mesurer les clics, le défilement et la navigation sur le site public ? Vous pouvez modifier ce choix en pied de page."}
            {" "}
            <a href="https://privacy.microsoft.com/privacystatement" className="underline">
              {english ? "Microsoft privacy statement" : "Confidentialité Microsoft"}
            </a>
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="rounded border border-gray-700 px-3 py-2" onClick={() => saveConsent("denied")}>
              {english ? "Decline" : "Refuser"}
            </button>
            <button type="button" className="rounded border border-gray-700 px-3 py-2" onClick={() => saveConsent("granted")}>
              {english ? "Allow" : "Autoriser"}
            </button>
          </div>
        </aside>
      )}
    </OpenPreferences.Provider>
  );
}

export function ClarityPreferencesButton() {
  const open = useContext(OpenPreferences);
  const { language } = useLanguage();
  const { pathname } = useLocation();
  if (!open) return null;

  return (
    <button type="button" className="text-left font-poppins text-nexia-primary underline" onClick={open}>
      {language === "en" || pathname.startsWith("/en/") ? "Navigation analytics settings" : "Préférences de mesure de navigation"}
    </button>
  );
}
