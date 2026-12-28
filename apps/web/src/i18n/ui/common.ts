import type { Lang } from "../languages";

export type CommonKey =
  | "tagline"
  | "close"
  | "language"
  | "theme"
  | "loading"
  | "cancel"
  | "save"
  | "delete"
  | "back"
  | "next"
  | "errGeneric"
  | "navToday"
  | "navPlan"
  | "navExercises"
  | "navMe"
  | "navProgress"
  | "navPlans"
  | "viewMode"
  | "viewList"
  | "viewBody"
  | "appName"
  | "skipToContent"
  | "themeToLight"
  | "themeToDark"
  | "account"
  | "mainNav"
  | "loadError"
  | "installTitle"
  | "installLead"
  | "installIos"
  | "installAction";

export const common: Record<Lang, Record<CommonKey, string>> = {
  en: {
    tagline: "Last one? One more.",
    close: "Close",
    language: "Language",
    theme: "Theme",
    loading: "Loading…",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    back: "Back",
    next: "Next",
    errGeneric: "Something went wrong. Try again.",
    navToday: "Today",
    navPlan: "Plan",
    navExercises: "Exercises",
    navMe: "Me",
    navProgress: "Progress",
    navPlans: "Plans",
    viewMode: "View",
    viewList: "List",
    viewBody: "Body",

    appName: "Una Más",
    skipToContent: "Skip to content",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    account: "Account",
    mainNav: "Main",
    loadError: "We couldn't load this. Try again.",
    installTitle: "Keep Una Más on your home screen",
    installLead: "It opens like an app, no page to look for.",
    installIos: "In Safari, tap Share and then “Add to Home Screen”.",
    installAction: "Install",
  },
  es: {
    tagline: "¿La última? Una más.",
    close: "Cerrar",
    language: "Idioma",
    theme: "Tema",
    loading: "Cargando…",
    cancel: "Cancelar",
    save: "Guardar",
    delete: "Eliminar",
    back: "Atrás",
    next: "Siguiente",
    errGeneric: "Algo salió mal. Inténtalo de nuevo.",
    navToday: "Hoy",
    navPlan: "Plan",
    navExercises: "Ejercicios",
    navMe: "Yo",
    navProgress: "Progreso",
    navPlans: "Planes",
    viewMode: "Vista",
    viewList: "Lista",
    viewBody: "Cuerpo",

    appName: "Una Más",
    skipToContent: "Saltar al contenido",
    themeToLight: "Cambiar a tema claro",
    themeToDark: "Cambiar a tema oscuro",
    account: "Cuenta",
    mainNav: "Principal",
    loadError: "No pudimos cargar esto. Vuelve a intentar.",
    installTitle: "Lleva Una Más en tu pantalla de inicio",
    installLead: "Se abre como una app, sin buscar la página.",
    installIos: "En Safari, toca Compartir y luego «Agregar a inicio».",
    installAction: "Instalar",
  },
};
