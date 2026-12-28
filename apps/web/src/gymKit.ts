import type { Lang } from "./i18n/languages";

type Row = Record<Lang, string>;

interface KitGroup {
  id: string;
  label: Row;
  items: { id: string; label: Row }[];
}

const item = (id: string, es: string, en: string) => ({ id: `gym:${id}`, label: { es, en } });

export const KIT_GROUPS: KitGroup[] = [
  {
    id: "free",
    label: { es: "Peso libre", en: "Free weights" },
    items: [
      item("dumbbells", "Mancuernas", "Dumbbells"),
      item("barbell", "Barra y discos", "Barbell and plates"),
      item("ez-bar", "Barra EZ", "EZ bar"),
    ],
  },
  {
    id: "benches",
    label: { es: "Bancos y barras fijas", en: "Benches and bars" },
    items: [
      item("flat-bench", "Banco plano", "Flat bench"),
      item("incline-bench", "Banco inclinable", "Incline bench"),
      item("squat-rack", "Rack de sentadillas", "Squat rack"),
      item("preacher-bench", "Banco predicador", "Preacher bench"),
      item("pull-up-bar", "Barra de dominadas", "Pull-up bar"),
      item("dip-bars", "Paralelas", "Dip bars"),
      item("back-extension", "Banco lumbar", "Back extension bench"),
    ],
  },
  {
    id: "legs",
    label: { es: "Máquinas de pierna", en: "Leg machines" },
    items: [
      item("leg-press", "Prensa", "Leg press"),
      item("hack-squat", "Hack squat", "Hack squat"),
      item("leg-extension", "Extensión de piernas", "Leg extension"),
      item("leg-curl", "Curl femoral", "Leg curl"),
      item("calf-machine", "Pantorrillas", "Calf raise"),
      item("hip-machine", "Abductores y aductores", "Hip abductor / adductor"),
    ],
  },
  {
    id: "upper",
    label: { es: "Máquinas de torso", en: "Upper-body machines" },
    items: [
      item("chest-press", "Press de pecho", "Chest press"),
      item("pec-deck", "Aperturas (pec deck)", "Pec deck"),
      item("shoulder-press", "Press de hombro", "Shoulder press"),
      item("row-machine", "Remo en máquina", "Row machine"),
      item("t-bar", "Remo en T", "T-bar row"),
      item("assisted", "Dominadas y fondos asistidos", "Assisted pull-up / dip"),
      item("ab-machine", "Abdominales", "Ab crunch"),
      item("smith", "Máquina Smith", "Smith machine"),
    ],
  },
  {
    id: "cables",
    label: { es: "Poleas", en: "Cables" },
    items: [
      item("cable", "Polea regulable", "Cable station"),
      item("lat-pulldown", "Jalón al pecho", "Lat pulldown"),
      item("seated-row", "Remo sentado en polea", "Seated cable row"),
    ],
  },
  {
    id: "cardio",
    label: { es: "Cardio", en: "Cardio" },
    items: [
      item("treadmill", "Caminadora", "Treadmill"),
      item("bike", "Bicicleta", "Bike"),
      item("elliptical", "Elíptica", "Elliptical"),
      item("stairs", "Escaladora", "Stair climber"),
    ],
  },
];

export const ALL_KIT = KIT_GROUPS.flatMap((g) => g.items.map((i) => i.id));

const KEY = "fitapp:gym-kit";

export function readKit(): string[] | null {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!Array.isArray(stored)) return null;
    const known = ALL_KIT.filter((id) => stored.includes(id));
    return known.length ? known : null;
  } catch {
    return null;
  }
}

export function saveKit(kit: string[] | null) {
  try {
    if (kit) localStorage.setItem(KEY, JSON.stringify(kit));
    else localStorage.removeItem(KEY);
  } catch {
    return;
  }
}
