import type { Lang } from "../languages";

export type RoutineKey =
  | "newRoutine"
  | "wizGoal"
  | "wizDays"
  | "wizLevel"
  | "selectAll"
  | "clearSel"
  | "generateRoutine"
  | "generating"
  | "regenerate"
  | "saveRoutine"
  | "saveNeedsAccount"
  | "routineNameLabel"
  | "routineNamePlaceholder"
  | "daysValue"
  | "myRoutine"
  | "noRoutineTitle"
  | "noRoutineText"
  | "makeActive"
  | "activeBadge"
  | "otherRoutines"
  | "deleteConfirm"
  | "dayN"
  | "restN"
  | "startWorkout"
  | "exercisesN"
  | "perWeek"
  | "swapAction"
  | "swapAria"
  | "swapTitle"
  | "swapCurrent"
  | "swapFits"
  | "swapNeedsKit"
  | "swapNeedsKitHint"
  | "swapEmpty"
  | "swapFailed"
  | "swapDuplicate"
  | "swapDone"
  | "wizMinutes"
  | "minutesValue"
  | "wizGym"
  | "kitAll"
  | "kitAllDesc"
  | "kitSome"
  | "kitSomeDesc"
  | "kitEmpty"
  | "planMissing"
  | "reminderAction"
  | "reminderTitle"
  | "reminderLead"
  | "reminderDays"
  | "reminderTime"
  | "reminderGoogle"
  | "reminderFile"
  | "reminderHint"
  | "reminderEvent";

export const routine: Record<Lang, Record<RoutineKey, string>> = {
  en: {
    newRoutine: "New routine",
    wizGoal: "What's your goal?",
    wizDays: "How many days a week?",
    wizLevel: "What's your level?",
    selectAll: "Select all",
    clearSel: "Clear selection",
    generateRoutine: "Generate routine",
    generating: "Building your plan…",
    regenerate: "Generate again",
    saveNeedsAccount: "Saving your plan needs an account. It is free.",
    saveRoutine: "Save routine",
    routineNameLabel: "Routine name",
    routineNamePlaceholder: "e.g. Autumn block",
    daysValue: "{n} days",
    myRoutine: "My routine",
    noRoutineTitle: "You don't have a routine yet",
    noRoutineText: "Answer five questions and we'll build your plan around the machines in your gym.",
    makeActive: "Make active",
    activeBadge: "Active",
    otherRoutines: "Other routines",
    deleteConfirm: "Delete this permanently?",
    dayN: "Day {n}",
    restN: "{n}s rest",
    startWorkout: "Start workout",
    exercisesN: "{n} exercises",
    perWeek: "{n} days/week",
    swapAction: "Swap exercise",
    swapAria: "Swap {name} for another exercise",
    swapTitle: "Swap exercise",
    swapCurrent: "Right now:",
    swapFits: "In your gym",
    swapNeedsKit: "Needs other equipment",
    swapNeedsKitHint: "You can still pick these, but you will need gear your plan does not assume.",
    swapEmpty: "We found no other exercise for this slot.",
    swapFailed: "We could not load the alternatives. Try again.",
    swapDuplicate: "That exercise is already in this day. Pick a different one.",
    swapDone: "Exercise swapped.",
    wizMinutes: "How long is each session?",
    minutesValue: "minutes",
    wizGym: "What does your gym have?",
    kitAll: "It has everything",
    kitAllDesc: "Machines, cables, barbells and dumbbells",
    kitSome: "Pick what it has",
    kitSomeDesc: "Untick what is missing and we plan around the rest",
    kitEmpty: "Tick at least one option, or pick “It has everything”.",
    planMissing: "That equipment leaves us no exercise for: {list}.",
    reminderAction: "Set reminders",
    reminderTitle: "Training reminders",
    reminderLead: "Pick your days and your phone calendar will remind you.",
    reminderDays: "Days",
    reminderTime: "Time",
    reminderGoogle: "Add to Google Calendar",
    reminderFile: "For iPhone or another calendar",
    reminderHint: "Repeats every week. Change or remove it from your calendar.",
    reminderEvent: "Train with Una Más",
  },
  es: {
    newRoutine: "Nueva rutina",
    wizGoal: "¿Cuál es tu objetivo?",
    wizDays: "¿Cuántos días entrenas a la semana?",
    wizLevel: "¿Cuál es tu nivel?",
    selectAll: "Seleccionar todo",
    clearSel: "Quitar selección",
    generateRoutine: "Generar rutina",
    generating: "Armando tu plan…",
    regenerate: "Generar otra",
    saveNeedsAccount: "Guardar tu plan necesita una cuenta. Es gratis.",
    saveRoutine: "Guardar rutina",
    routineNameLabel: "Nombre de la rutina",
    routineNamePlaceholder: "p. ej. Bloque de otoño",
    daysValue: "{n} días",
    myRoutine: "Mi rutina",
    noRoutineTitle: "Todavía no tienes una rutina",
    noRoutineText: "Responde cinco preguntas y te armamos un plan con las máquinas de tu gimnasio.",
    makeActive: "Activar",
    activeBadge: "Activa",
    otherRoutines: "Otras rutinas",
    deleteConfirm: "¿Eliminar esto para siempre?",
    dayN: "Día {n}",
    restN: "{n}s de descanso",
    startWorkout: "Entrenar",
    exercisesN: "{n} ejercicios",
    perWeek: "{n} días/semana",
    swapAction: "Cambiar ejercicio",
    swapAria: "Cambiar {name} por otro ejercicio",
    swapTitle: "Cambiar ejercicio",
    swapCurrent: "Ahora mismo:",
    swapFits: "En tu gimnasio",
    swapNeedsKit: "Necesita otro equipo",
    swapNeedsKitHint: "Puedes elegirlos igual, pero necesitas material que tu plan no da por hecho.",
    swapEmpty: "No encontramos otro ejercicio para este hueco.",
    swapFailed: "No pudimos cargar las alternativas. Vuelve a intentar.",
    swapDuplicate: "Ese ejercicio ya está en este día. Elige otro.",
    swapDone: "Ejercicio cambiado.",
    wizMinutes: "¿Cuánto tiempo tienes por sesión?",
    minutesValue: "minutos",
    wizGym: "¿Qué hay en tu gimnasio?",
    kitAll: "Tiene de todo",
    kitAllDesc: "Máquinas, poleas, barras y mancuernas",
    kitSome: "Elegir lo que hay",
    kitSomeDesc: "Desmarca lo que falta y armamos el plan con el resto",
    kitEmpty: "Marca al menos una opción, o elige «Tiene de todo».",
    planMissing: "Con ese equipo no encontramos ejercicios para: {list}.",
    reminderAction: "Ponerme recordatorios",
    reminderTitle: "Recordatorios para entrenar",
    reminderLead: "Elige tus días y te avisa el calendario de tu teléfono.",
    reminderDays: "Días",
    reminderTime: "Hora",
    reminderGoogle: "Añadir a Google Calendar",
    reminderFile: "Para iPhone u otro calendario",
    reminderHint: "Se repite cada semana. Para cambiarlo o quitarlo, hazlo desde tu calendario.",
    reminderEvent: "Entrenar con Una Más",
  },
};
