import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { initGoogle, loadGoogleScript } from "../auth/google";
import { useI18n } from "../i18n/I18nContext";
import { useTheme } from "../theme";

const SCALE = 1.2;
const HIDDEN_EDGE = 4;

/** Google renders its own button, so it needs an explicit pixel width. */
const clampWidth = (w: number) =>
  Math.min(400, Math.max(200, Math.ceil((w + HIDDEN_EDGE) / SCALE)));

export function GoogleButton({
  clientId,
  mode,
  onCredential,
  onError,
}: {
  clientId: string;
  mode: "in" | "up";
  /** stable reference — the button is re-rendered whenever this changes */
  onCredential: (credential: string) => void;
  onError: () => void;
}) {
  const { lang } = useI18n();
  const { theme } = useTheme();
  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setWidth(clampWidth(el.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;
    let cancelled = false;

    loadGoogleScript()
      .then(() => {
        const el = host.current;
        if (cancelled || !el || !window.google) return;

        initGoogle(clientId, onCredential);

        el.innerHTML = ""; // renderButton appends, so clear on re-render
        window.google.accounts.id.renderButton(el, {
          theme: theme === "dark" ? "filled_black" : "outline",
          size: "large",
          shape: "rectangular",
          logo_alignment: theme === "dark" ? "left" : "center",
          text: mode === "up" ? "signup_with" : "signin_with",
          width,
          locale: lang,
        });
      })
      .catch(() => {
        if (!cancelled) onError();
      });

    return () => {
      cancelled = true;
    };
  }, [clientId, mode, lang, theme, width, onCredential, onError]);

  return (
    <div className="gbtn" ref={box}>
      <div className="gbtn-host" ref={host} />
    </div>
  );
}
