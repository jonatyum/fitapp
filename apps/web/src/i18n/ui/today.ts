import type { Lang } from "../languages";

export type TodayKey =
  | "todayTitle"
  | "todayGreeting"
  | "todayNext"
  | "todayDone"
  | "todayTrainAgain"
  | "todayAboutMin"
  | "todayHeroTitle"
  | "todayHeroText"
  | "todayHeroCta"
  | "todayExplore"
  | "todayNoPlanText"
  | "todayWeekVolume"
  | "todaySeeProgress"
  | "todaySeePlan"
  | "todayGoal"
  | "todayGoalDone"
  | "todayGoalValue";

export const today: Record<Lang, Record<TodayKey, string>> = {
  en: {
    todayTitle: "Today",
    todayGreeting: "Hi, {name}",
    todayNext: "Up next",
    todayDone: "Trained today",
    todayTrainAgain: "Train again",
    todayAboutMin: "≈ {n} min",
    todayHeroTitle: "Your week's plan, built for you",
    todayHeroText:
      "Answer five questions and we build it around the machines in your gym.",
    todayHeroCta: "Build my plan",
    todayExplore: "Browse exercises",
    todayNoPlanText: "Build one and today's workout shows up right here.",
    todayWeekVolume: "Volume this week",
    todaySeeProgress: "See progress",
    todaySeePlan: "See the full plan",
    todayGoal: "Weekly goal",
    todayGoalDone: "Goal reached",
    todayGoalValue: "{n} of {total}",
  },
  es: {
    todayTitle: "Hoy",
    todayGreeting: "Hola, {name}",
    todayNext: "Te toca",
    todayDone: "Ya entrenaste hoy",
    todayTrainAgain: "Entrenar otra vez",
    todayAboutMin: "≈ {n} min",
    todayHeroTitle: "Tu plan de la semana, hecho para ti",
    todayHeroText:
      "Responde cinco preguntas y lo armamos con las máquinas de tu gimnasio.",
    todayHeroCta: "Crear mi plan",
    todayExplore: "Ver ejercicios",
    todayNoPlanText: "Crea uno y aquí mismo aparecerá lo que toca hoy.",
    todayWeekVolume: "Volumen de la semana",
    todaySeeProgress: "Ver progreso",
    todaySeePlan: "Ver el plan completo",
    todayGoal: "Meta de la semana",
    todayGoalDone: "Meta cumplida",
    todayGoalValue: "{n} de {total}",
  },
};
