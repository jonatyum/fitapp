import type { Lang } from "./languages";

export const EXERCISE_NAMES: Record<string, Record<Lang, string>> = {
  "sled 45в° leg press": {
    es: "Prensa de piernas a 45°",
    en: "45° leg press",
  },
  "sled hack squat": {
    es: "Sentadilla hack en máquina",
    en: "Hack squat machine",
  },
  "dumbbell goblet squat": {
    es: "Sentadilla copa con mancuerna",
    en: "Dumbbell goblet squat",
  },
  "barbell full squat": {
    es: "Sentadilla con barra",
    en: "Barbell back squat",
  },
  "barbell front squat": {
    es: "Sentadilla frontal con barra",
    en: "Barbell front squat",
  },
  "smith squat": {
    es: "Sentadilla en máquina Smith",
    en: "Smith machine squat",
  },
  "dumbbell lunge": {
    es: "Zancadas con mancuernas",
    en: "Dumbbell lunge",
  },
  "dumbbell single leg split squat": {
    es: "Sentadilla búlgara con mancuernas",
    en: "Dumbbell Bulgarian split squat",
  },
  "dumbbell step-up": {
    es: "Subida al banco con mancuernas",
    en: "Dumbbell step-up",
  },
  "barbell lunge": {
    es: "Zancadas con barra",
    en: "Barbell lunge",
  },
  "walking lunge": {
    es: "Zancadas caminando",
    en: "Walking lunge",
  },
  "lever leg extension": {
    es: "Extensión de piernas en máquina",
    en: "Leg extension machine",
  },
  "barbell romanian deadlift": {
    es: "Peso muerto rumano con barra",
    en: "Barbell Romanian deadlift",
  },
  "dumbbell romanian deadlift": {
    es: "Peso muerto rumano con mancuernas",
    en: "Dumbbell Romanian deadlift",
  },
  "barbell deadlift": {
    es: "Peso muerto con barra",
    en: "Barbell deadlift",
  },
  "lever seated leg curl": {
    es: "Curl femoral sentado en máquina",
    en: "Seated leg curl machine",
  },
  "lever lying leg curl": {
    es: "Curl femoral tumbado en máquina",
    en: "Lying leg curl machine",
  },
  "dumbbell lying femoral": {
    es: "Curl femoral tumbado con mancuerna",
    en: "Lying dumbbell leg curl",
  },
  "barbell glute bridge": {
    es: "Puente de glúteos con barra",
    en: "Barbell glute bridge",
  },
  "cable pull through (with rope)": {
    es: "Extensión de cadera en polea con cuerda",
    en: "Cable pull-through",
  },
  "cable standing hip extension": {
    es: "Patada de glúteo en polea",
    en: "Cable glute kickback",
  },
  "dumbbell rear lunge": {
    es: "Zancada atrás con mancuernas",
    en: "Dumbbell reverse lunge",
  },
  "low glute bridge on floor": {
    es: "Puente de glúteos en el suelo",
    en: "Floor glute bridge",
  },
  "lever seated hip abduction": {
    es: "Abducción de cadera en máquina",
    en: "Hip abduction machine",
  },
  "lever seated hip adduction": {
    es: "Aducción de cadera en máquina",
    en: "Hip adduction machine",
  },
  "lever standing calf raise": {
    es: "Elevación de talones de pie en máquina",
    en: "Standing calf raise machine",
  },
  "lever seated calf raise": {
    es: "Elevación de talones sentado en máquina",
    en: "Seated calf raise machine",
  },
  "sled 45в° calf press": {
    es: "Elevación de talones en prensa",
    en: "Leg press calf raise",
  },
  "dumbbell standing calf raise": {
    es: "Elevación de talones con mancuernas",
    en: "Dumbbell standing calf raise",
  },
  "smith standing leg calf raise": {
    es: "Elevación de talones en máquina Smith",
    en: "Smith machine calf raise",
  },
  "lever chest press": {
    es: "Press de pecho en máquina",
    en: "Chest press machine",
  },
  "barbell bench press": {
    es: "Press de banca con barra",
    en: "Barbell bench press",
  },
  "dumbbell bench press": {
    es: "Press de banca con mancuernas",
    en: "Dumbbell bench press",
  },
  "smith bench press": {
    es: "Press de banca en máquina Smith",
    en: "Smith machine bench press",
  },
  "push-up": {
    es: "Flexiones de brazos",
    en: "Push-up",
  },
  "chest dip": {
    es: "Fondos en paralelas para pecho",
    en: "Chest dip",
  },
  "assisted chest dip (kneeling)": {
    es: "Fondos asistidos para pecho",
    en: "Assisted chest dip",
  },
  "dumbbell incline bench press": {
    es: "Press inclinado con mancuernas",
    en: "Incline dumbbell press",
  },
  "barbell incline bench press": {
    es: "Press inclinado con barra",
    en: "Incline barbell bench press",
  },
  "smith incline bench press": {
    es: "Press inclinado en máquina Smith",
    en: "Smith machine incline press",
  },
  "lever seated fly": {
    es: "Aperturas en máquina",
    en: "Pec deck fly",
  },
  "dumbbell fly": {
    es: "Aperturas con mancuernas",
    en: "Dumbbell fly",
  },
  "dumbbell incline fly": {
    es: "Aperturas inclinadas con mancuernas",
    en: "Incline dumbbell fly",
  },
  "cable standing fly": {
    es: "Cruce de poleas",
    en: "Cable crossover",
  },
  "lever military press": {
    es: "Press de hombro en máquina",
    en: "Shoulder press machine",
  },
  "dumbbell seated shoulder press": {
    es: "Press de hombro sentado con mancuernas",
    en: "Seated dumbbell shoulder press",
  },
  "dumbbell standing overhead press": {
    es: "Press de hombro de pie con mancuernas",
    en: "Standing dumbbell overhead press",
  },
  "barbell standing wide military press": {
    es: "Press militar con barra",
    en: "Barbell military press",
  },
  "barbell seated overhead press": {
    es: "Press militar sentado con barra",
    en: "Seated barbell overhead press",
  },
  "smith seated shoulder press": {
    es: "Press de hombro sentado en máquina Smith",
    en: "Seated Smith machine shoulder press",
  },
  "dumbbell arnold press": {
    es: "Press Arnold con mancuernas",
    en: "Dumbbell Arnold press",
  },
  "dumbbell lateral raise": {
    es: "Elevaciones laterales con mancuernas",
    en: "Dumbbell lateral raise",
  },
  "cable lateral raise": {
    es: "Elevaciones laterales en polea",
    en: "Cable lateral raise",
  },
  "lever seated reverse fly": {
    es: "Aperturas invertidas en máquina",
    en: "Reverse fly machine",
  },
  "dumbbell rear lateral raise": {
    es: "Pájaros con mancuernas",
    en: "Dumbbell rear lateral raise",
  },
  "cable standing rear delt row (with rope)": {
    es: "Jalón a la cara en polea",
    en: "Cable face pull",
  },
  "cable bar lateral pulldown": {
    es: "Jalón al pecho",
    en: "Lat pulldown",
  },
  "cable lateral pulldown with v-bar": {
    es: "Jalón al pecho con agarre cerrado",
    en: "Close-grip lat pulldown",
  },
  "cable underhand pulldown": {
    es: "Jalón al pecho con agarre supino",
    en: "Underhand lat pulldown",
  },
  "assisted pull-up": {
    es: "Dominadas asistidas en máquina",
    en: "Assisted pull-up machine",
  },
  "pull-up": {
    es: "Dominadas",
    en: "Pull-up",
  },
  "chin-up": {
    es: "Dominadas supinas",
    en: "Chin-up",
  },
  "cable straight arm pulldown": {
    es: "Jalón con brazos rectos en polea",
    en: "Straight-arm cable pulldown",
  },
  "dumbbell pullover": {
    es: "Pullover con mancuerna",
    en: "Dumbbell pullover",
  },
  "cable seated row": {
    es: "Remo sentado en polea",
    en: "Seated cable row",
  },
  "lever seated row": {
    es: "Remo sentado en máquina",
    en: "Seated row machine",
  },
  "lever t bar row": {
    es: "Remo en T",
    en: "T-bar row",
  },
  "barbell bent over row": {
    es: "Remo con barra",
    en: "Barbell bent-over row",
  },
  "dumbbell bent over row": {
    es: "Remo inclinado con mancuernas",
    en: "Dumbbell bent-over row",
  },
  "dumbbell one arm bent-over row": {
    es: "Remo a una mano con mancuerna",
    en: "One-arm dumbbell row",
  },
  "dumbbell incline row": {
    es: "Remo con mancuernas apoyado en banco",
    en: "Chest-supported dumbbell row",
  },
  "dumbbell biceps curl": {
    es: "Curl de bíceps con mancuernas",
    en: "Dumbbell biceps curl",
  },
  "dumbbell hammer curl": {
    es: "Curl martillo con mancuernas",
    en: "Dumbbell hammer curl",
  },
  "ez barbell curl": {
    es: "Curl de bíceps con barra EZ",
    en: "EZ-bar curl",
  },
  "barbell curl": {
    es: "Curl de bíceps con barra",
    en: "Barbell curl",
  },
  "cable curl": {
    es: "Curl de bíceps en polea",
    en: "Cable biceps curl",
  },
  "ez barbell close grip preacher curl": {
    es: "Curl predicador con barra EZ",
    en: "EZ-bar preacher curl",
  },
  "dumbbell incline curl": {
    es: "Curl inclinado con mancuernas",
    en: "Incline dumbbell curl",
  },
  "cable pushdown (with rope attachment)": {
    es: "Extensión de tríceps en polea con cuerda",
    en: "Rope triceps pushdown",
  },
  "cable pushdown": {
    es: "Extensión de tríceps en polea con barra",
    en: "Cable triceps pushdown",
  },
  "cable overhead triceps extension (rope attachment)": {
    es: "Extensión de tríceps sobre la cabeza en polea",
    en: "Overhead rope triceps extension",
  },
  "barbell lying triceps extension": {
    es: "Press francés con barra",
    en: "Lying barbell triceps extension",
  },
  "barbell close-grip bench press": {
    es: "Press de banca con agarre cerrado",
    en: "Close-grip bench press",
  },
  "dumbbell seated triceps extension": {
    es: "Extensión de tríceps sentado con mancuerna",
    en: "Seated dumbbell triceps extension",
  },
  "dumbbell kickback": {
    es: "Patada de tríceps con mancuerna",
    en: "Dumbbell triceps kickback",
  },
  "triceps dip": {
    es: "Fondos en paralelas para tríceps",
    en: "Triceps dip",
  },
  "assisted triceps dip (kneeling)": {
    es: "Fondos asistidos para tríceps",
    en: "Assisted triceps dip",
  },
  "bench dip (knees bent)": {
    es: "Fondos en banco",
    en: "Bench dip",
  },
  "lever seated crunch": {
    es: "Abdominales en máquina",
    en: "Ab crunch machine",
  },
  "cable kneeling crunch": {
    es: "Abdominales en polea de rodillas",
    en: "Kneeling cable crunch",
  },
  "crunch floor": {
    es: "Abdominales en el suelo",
    en: "Floor crunch",
  },
  "reverse crunch": {
    es: "Abdominales inversos",
    en: "Reverse crunch",
  },
  "dead bug": {
    es: "Dead bug",
    en: "Dead bug",
  },
  "hanging leg raise": {
    es: "Elevación de piernas colgado",
    en: "Hanging leg raise",
  },
  "lying leg raise flat bench": {
    es: "Elevación de piernas en banco",
    en: "Lying leg raise on bench",
  },
  "cable twist": {
    es: "Giro de torso en polea",
    en: "Cable twist",
  },
  "dumbbell side bend": {
    es: "Inclinación lateral con mancuerna",
    en: "Dumbbell side bend",
  },
  "cross body crunch": {
    es: "Abdominales cruzados",
    en: "Cross-body crunch",
  },
  "hyperextension": {
    es: "Extensión lumbar en banco",
    en: "Back extension",
  },
  "walking on incline treadmill": {
    es: "Caminata inclinada en caminadora",
    en: "Incline treadmill walk",
  },
  "run (equipment)": {
    es: "Trote en caminadora",
    en: "Treadmill run",
  },
  "stationary bike walk": {
    es: "Bicicleta estática",
    en: "Stationary bike",
  },
  "walk elliptical cross trainer": {
    es: "Elíptica",
    en: "Elliptical trainer",
  },
  "walking on stepmill": {
    es: "Escaladora",
    en: "Stair climber",
  },
  "run": {
    es: "Trote suave",
    en: "Easy run",
  },
};
