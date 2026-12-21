import { useState } from "react";
import "./ConsentBanner.css";

// Bump this when you change the banner wording, so everyone is asked again
const CONSENT_VERSION = 1;
const CONSENT_KEY = "nc_news_consent";

function getSavedConsent() {
    try {
        const saved = JSON.parse(localStorage.getItem(CONSENT_KEY));
        return saved?.version === CONSENT_VERSION ? saved : null;
    } catch {
        return null;
    }
}

export default function ConsentBanner() {
    const [showBanner, setShowBanner] = useState(() => getSavedConsent() === null);

    function saveConsent(analytics) {
        const choice = analytics ? "granted" : "denied";

        try {
            localStorage.setItem(
                CONSENT_KEY,
                JSON.stringify({
                    choice,
                    timestamp: new Date().toISOString(),
                    version: CONSENT_VERSION,
                })
            );
        } catch {
            // Storage blocked (e.g. some private modes): the choice still applies for this visit
        }

        // Only analytics is asked about, so only analytics changes
        window.gtag?.("consent", "update", { analytics_storage: choice });
        setShowBanner(false);
    }

    if (!showBanner) return null;

    return (
        <section className="consent-banner" aria-label="Cookie consent">
            <p>
                NC News uses Google Analytics cookies to understand how people use the
                site, like which articles get read. Nothing is tracked unless you
                accept.{" "}
                <a
                    href="https://business.safety.google/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    How Google uses this data
                </a>
            </p>
            <div className="consent-banner__buttons">
                <button type="button" onClick={() => saveConsent(true)}>
                    Accept analytics
                </button>
                <button type="button" onClick={() => saveConsent(false)}>
                    Reject analytics
                </button>
            </div>
        </section>
    );
}
