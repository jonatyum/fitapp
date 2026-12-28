import type { Lang } from "../languages";

export type WorkoutKey =
  | "workoutTitle"
  | "freeWorkout"
  | "finish"
  | "discardConfirm"
  | "addSet"
  | "removeSet"
  | "removeSetAria"
  | "setCol"
  | "repsCol"
  | "weightCol"
  | "notesLabel"
  | "notesPlaceholder"
  | "emptyWorkout"
  | "elapsed"
  | "viewExercise"
  | "setsDone"
  | "autosaved"
  | "discard"
  | "minutesCol"
  | "minutesRange"
  | "lastTime"
  | "firstTime"
  | "adviceUp"
  | "adviceHold"
  | "adviceDown"
  | "adviceReps"
  | "adviceLessHelp"
  | "adviceMoreHelp"
  | "restTitle"
  | "restLess"
  | "restMore"
  | "restSkip"
  | "restDone"
  | "swapToday"
  | "swapTodayNote"
  | "workoutSaved"
  | "workoutFailed"
  | "continueWorkout"
  | "replaceWorkout"
  | "replaceConfirm";

export const workout: Record<Lang, Record<WorkoutKey, string>> = {
  en: {
    workoutTitle: "Workout",
    freeWorkout: "Free workout",
    finish: "Finish",
    discardConfirm: "Discard this workout?",
    addSet: "One more",
    removeSet: "Remove",
    removeSetAria: "Remove an unfinished set of {name}",
    setCol: "Set",
    repsCol: "Reps",
    weightCol: "kg",
    notesLabel: "Notes",
    notesPlaceholder: "How did it go?",
    emptyWorkout: "Log at least one set before finishing.",
    elapsed: "Elapsed",
    viewExercise: "View exercise",
    setsDone: "{n} of {total} sets",
    autosaved: "Saved on this device as you go. You can leave and come back.",
    discard: "Discard",
    minutesCol: "Minutes",
    minutesRange: "{a}–{b} min",
    lastTime: "Last time:",
    firstTime: "First time: pick a weight that leaves you 2 reps in the tank.",
    adviceUp: "Go up to {n} kg today",
    adviceHold: "Stay at {n} kg and aim for {r} reps",
    adviceDown: "Drop to {n} kg and own the technique",
    adviceReps: "Aim for {r} reps per set",
    adviceLessHelp: "Lower the assistance to {n} kg today",
    adviceMoreHelp: "Raise the assistance to {n} kg",
    restTitle: "Rest",
    restLess: "Take off 15 seconds",
    restMore: "Add 15 seconds",
    restSkip: "Skip the rest",
    restDone: "Rest is over. On to the next one.",
    swapToday: "Swap just for today",
    swapTodayNote: "This swap is just for today. Your plan stays the same.",
    workoutSaved: "Workout saved.",
    workoutFailed: "We could not save it. Your sets are still on this device: try again.",
    continueWorkout: "Resume workout",
    replaceWorkout: "You have an unfinished workout. Discard it and start another?",
    replaceConfirm: "Start another",
  },
  es: {
    workoutTitle: "Entrenamiento",
    freeWorkout: "Entrenamiento libre",
    finish: "Terminar",
    discardConfirm: "¿Descartar este entrenamiento?",
    addSet: "Una más",
    removeSet: "Quitar",
    removeSetAria: "Quitar una serie sin hacer de {name}",
    setCol: "Serie",
    repsCol: "Reps",
    weightCol: "kg",
    notesLabel: "Notas",
    notesPlaceholder: "¿Cómo fue?",
    emptyWorkout: "Registra al menos una serie antes de terminar.",
    elapsed: "Tiempo",
    viewExercise: "Ver ejercicio",
    setsDone: "{n} de {total} series",
    autosaved: "Se guarda solo en este dispositivo. Puedes salir y volver.",
    discard: "Descartar",
    minutesCol: "Minutos",
    minutesRange: "{a}–{b} min",
    lastTime: "Última vez:",
    firstTime: "Primera vez: elige un peso con el que podrías hacer 2 repeticiones más.",
    adviceUp: "Hoy sube a {n} kg",
    adviceHold: "Repite {n} kg y busca {r} repeticiones",
    adviceDown: "Baja a {n} kg y cuida la técnica",
    adviceReps: "Busca {r} repeticiones por serie",
    adviceLessHelp: "Hoy baja la ayuda a {n} kg",
    adviceMoreHelp: "Sube la ayuda a {n} kg",
    restTitle: "Descanso",
    restLess: "Quitar 15 segundos",
    restMore: "Añadir 15 segundos",
    restSkip: "Saltar el descanso",
    restDone: "Descanso terminado. Vamos con la siguiente.",
    swapToday: "Cambiar solo por hoy",
    swapTodayNote: "El cambio vale solo para hoy. Tu plan queda igual.",
    workoutSaved: "Entrenamiento guardado.",
    workoutFailed: "No pudimos guardarlo. Tus series siguen en este dispositivo: vuelve a intentar.",
    continueWorkout: "Seguir entrenando",
    replaceWorkout: "Tienes un entrenamiento a medias. ¿Lo descartas y empiezas otro?",
    replaceConfirm: "Empezar otro",
  },
};
