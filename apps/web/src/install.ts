import { useSyncExternalStore } from "react";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

let pending: InstallPromptEvent | null = null;
const subscribers = new Set<() => void>();

const publish = (event: InstallPromptEvent | null) => {
  pending = event;
  subscribers.forEach((notify) => notify());
};

export function listenForInstall() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    publish(event as InstallPromptEvent);
  });
  window.addEventListener("appinstalled", () => publish(null));
}

const subscribe = (notify: () => void) => {
  subscribers.add(notify);
  return () => {
    subscribers.delete(notify);
  };
};

export const useInstallPrompt = () => useSyncExternalStore(subscribe, () => pending);

export async function install() {
  const event = pending;
  publish(null);
  await event?.prompt();
}

const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches;
const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

export const needsManualInstall = () => isIos() && !isStandalone();
