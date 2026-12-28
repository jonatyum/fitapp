/**
 * Lo que el generador manda de cada ejercicio. El plan lleva hasta 48 y las
 * instrucciones van en dos idiomas, así que el catálogo entero no cabe en la
 * respuesta: la ficha completa se pide por id al abrirla.
 */
export interface ExercisePreview {
  id: string;
  name: string;
  bodyPart: string;
  equipment: string;
  target: string;
  primaryMuscle?: string | null;
  secondaryMuscles: string[];
  image: string;
  gifUrl: string;
}

export interface Exercise extends ExercisePreview {
  category: string;
  muscleGroup: string;
  instructions: Record<string, string>;
  instructionSteps: Record<string, string[]>;
  mediaId: string;
  attribution: string;
}

export interface ExerciseList {
  total: number;
  limit: number;
  offset: number;
  items: Exercise[];
}

export interface Meta {
  bodyParts: string[];
  equipment: string[];
  targets: string[];
}

// ── Phase 2 — account, routines, workout logging ───────────────────────────

export interface User {
  id: string;
  email: string;
  name: string;
  /** Google profile picture, when the account is linked to Google */
  avatarUrl: string | null;
  /** "client" | "admin". Sólo decide qué se enseña; autoriza el servidor. */
  role: string;
  /** false en las cuentas que solo entran con Google: aún no tienen ninguna. */
  hasPassword: boolean;
}

export type Goal = "strength" | "hypertrophy" | "endurance" | "fatloss";
export type Level = "beginner" | "intermediate" | "advanced";

export interface Prescription {
  sets: number;
  repsMin: number;
  repsMax: number;
  restSec: number;
}

/** An exercise inside a generated (not yet saved) plan. */
export interface GeneratedExercise extends Prescription {
  slot: string;
  exercise: ExercisePreview;
}

export interface GeneratedDay {
  label: string;
  focus: string[];
  exercises: GeneratedExercise[];
}

export interface GeneratedRoutine {
  name: string;
  goal: Goal;
  level: Level;
  daysPerWeek: number;
  split: string;
  equipment: string[];
  place: Place;
  minutes?: number;
  missing?: string[];
  days: GeneratedDay[];
}

/** An exercise inside a saved routine. */
export interface RoutineExercise extends Prescription {
  id: string;
  position: number;
  slot: string;
  exerciseId: string;
  exercise: Exercise;
}

export interface RoutineDay {
  id: string;
  position: number;
  label: string;
  focus: string[];
  exercises: RoutineExercise[];
}

export interface Routine {
  id: string;
  name: string;
  goal: Goal;
  level: Level;
  daysPerWeek: number;
  split: string;
  equipment: string[];
  place: Place | null;
  active: boolean;
  createdAt: string;
  days: RoutineDay[];
}

/** Where a plan is meant to be trained; drives the generator's equipment pool. */
export type Place = "gym" | "home";

/**
 * A candidate to take over a slot. Carries only what the swap list renders,
 * plus whether it can be done with the kit the plan was built for.
 */
export interface Alternative extends ExercisePreview {
  fitsKit: boolean;
}

export interface RoutineSummary extends Omit<Routine, "days"> {
  _count: { days: number; sessions: number };
}

export interface SetLog {
  id: string;
  exerciseId: string;
  setNumber: number;
  reps: number;
  weight: number;
}

export interface WorkoutSession {
  id: string;
  routineId: string | null;
  dayId: string | null;
  startedAt: string;
  finishedAt: string | null;
  notes: string | null;
  sets: SetLog[];
  day: { id: string; label: string; position: number } | null;
  routine: { id: string; name: string } | null;
  /** only present on the history list */
  volume?: number;
  setCount?: number;
}

/**
 * Lo que la home necesita para "cómo voy". Va aparte de `Stats` porque el panel
 * completo es Pro y la racha nunca se cobra.
 */
export interface StatsSummary {
  isPro: boolean;
  totalSessions: number;
  sessionsThisWeek: number;
  weekVolume: number;
  streakWeeks: number;
  lastSessionAt: string | null;
}

export interface Stats {
  totalSessions: number;
  totalVolume: number;
  totalSets: number;
  totalReps: number;
  sessionsThisWeek: number;
  streakWeeks: number;
  weekly: { week: string; volume: number; sessions: number }[];
  topExercises: { exerciseId: string; name: string; image: string; volume: number; sets: number }[];
  records: { exerciseId: string; name: string; bestWeight: number; bestReps: number; est1rm: number }[];
}

export interface Suggestion {
  exerciseId: string;
  at: string;
  sets: { reps: number; weight: number }[];
  assisted: boolean;
  advice: "up" | "hold" | "down" | "reps";
  weight: number;
  reps: number;
}

export interface UsageStep {
  id: "accounts" | "plan" | "first" | "second" | "returned" | "fourthWeek";
  count: number;
  of: number;
}

// ── Subscriptions ───────────────────────────────────────────────────────────

export type ProviderId = "manual-qr" | "polar";
export type PaymentStatus = "pending" | "review" | "paid" | "failed" | "expired";

export interface Plan {
  code: string;
  name: string;
  priceCents: number;
  currency: string;
  /** 0 = never expires (the free plan). */
  periodDays: number;
  /** Pre-formatted by the API, e.g. "Bs 49.00". */
  amountLabel: string;
}

export interface BillingCatalog {
  plans: Plan[];
  providers: { id: ProviderId; enabled: boolean }[];
}

/** Lo que el pagador declara haber hecho; el admin lo coteja con el banco. */
export interface Declaration {
  operation: string;
  paidOn: string | null;
  bank: string | null;
  declaredAt: string;
}

export interface Payment {
  reference: string;
  planCode: string;
  provider: ProviderId;
  status: PaymentStatus;
  amountCents: number;
  currency: string;
  amountLabel: string;
  declaration: Declaration | null;
  createdAt: string;
  expiresAt: string | null;
  paidAt: string | null;
}

export interface Subscription {
  planCode: string;
  /** active | expired | cancelled | none */
  status: string;
  isPro: boolean;
  startedAt: string | null;
  expiresAt: string | null;
  pendingPayment: Payment | null;
}

/** What to show the payer for a QR Simple / bank transfer. */
export interface ChargeInstructions {
  bankName: string;
  accountName: string;
  accountNumber: string;
  qrImageUrl: string | null;
  reference: string;
  amountCents: number;
  currency: string;
  contact: string;
}

// ── Administración ──────────────────────────────────────────────────────────

/** Una cuenta vista desde el panel. Nunca trae credenciales. */
export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
  entitlement: Subscription;
  routines: number;
  sessions: number;
}

/** Un acceso concedido durante la beta cerrada. */
export interface AdminInvite {
  email: string;
  /** correo del admin que lo concedió, o null si vino de la semilla */
  invitedBy: string | null;
  createdAt: string;
  /** cuándo entró por primera vez; null mientras no haya usado la invitación */
  signedUp: string | null;
  name: string | null;
}

/** Un pago en la cola, con quién lo hizo (null si la cuenta ya no existe). */
export interface AdminPayment extends Payment {
  user: { email: string; name: string } | null;
}

export type Charge =
  | { kind: "instructions"; instructions: ChargeInstructions }
  | { kind: "redirect"; url: string; externalId: string };

export interface CheckoutResult {
  payment: Payment;
  charge: Charge;
}

/** Los datos corporales tal y como viajan al API. Todo nulable a propósito. */
export interface BodyProfileRow {
  sex?: "female" | "male" | null;
  age?: number | null;
  heightCm?: number | null;
  weightKg?: number | null;
  neckCm?: number | null;
  waistCm?: number | null;
  hipCm?: number | null;
  restingHr?: number | null;
  bodyFatPct?: number | null;
}
