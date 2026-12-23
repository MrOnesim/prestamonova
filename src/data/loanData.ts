export type LoanSegment = 'personal' | 'empresa';
export type LoanProfileId = 'estandar' | 'plus';

export type LoanPurposeId =
  | 'trabajos'
  | 'vehiculo'
  | 'reunificacion'
  | 'estudios'
  | 'viaje'
  | 'salud'
  | 'tesoreria'
  | 'equipamiento'
  | 'local'
  | 'stock'
  | 'contratacion'
  | 'expansion';

export type PurposeIcon =
  | 'hammer'
  | 'car'
  | 'layers'
  | 'graduation'
  | 'plane'
  | 'heart'
  | 'wallet'
  | 'wrench'
  | 'store'
  | 'package'
  | 'users'
  | 'trendingUp';

export type PrivilegeIcon =
  | 'clock'
  | 'shield'
  | 'percent'
  | 'fileCheck'
  | 'badgeCheck'
  | 'headphones'
  | 'landmark'
  | 'trendingUp'
  | 'calendar'
  | 'handshake'
  | 'userCheck'
  | 'layers';

export interface LoanProfileOption {
  id: LoanProfileId;
  label: string;
  hint: string;
  tinDiscount: number; // percentage points off the product TIN
}

export interface Privilege {
  id: string;
  title: string;
  description: string;
  icon: PrivilegeIcon;
}

export interface StatItem {
  id: string;
  target: number;
  prefix: string;
  suffix: string;
  formatThousands: boolean;
  label: string;
}

export interface LoanPurposeOption {
  id: LoanPurposeId;
  segment: LoanSegment;
  label: string;
  shortLabel: string;
  tin: number; // base yearly nominal rate for the standard profile
  icon: PurposeIcon;
  defaultAmount: number;
  defaultMonths: number;
  badge?: string;
  description: string;
  perks: string[];
}

export interface SegmentConfig {
  id: LoanSegment;
  label: string;
  tabLabel: string;
  shortLabel: string;
  minAmount: number;
  maxAmount: number;
  amountStep: number;
  amountPresets: number[];
  amountTicks: number[];
  minMonths: number;
  maxMonths: number;
  monthStep: number;
  monthPresets: number[];
  monthTicks: number[];
  tinMin: number;
  tinMax: number;
  taeMax: number;
  defaultAmount: number;
  defaultMonths: number;
  defaultPurposeId: LoanPurposeId;
  profiles: LoanProfileOption[];
  privileges: Privilege[];
  requirementsTitle: string;
  requirementsNote: string;
  requirementsImage: string;
  requirements: string[];
  stats: StatItem[];
  amountRangeNote: string;
  durationNote: string;
  applyLabel: string;
}

/* ------------------------------------------------------------------ */
/*  PRIVILEGIOS: dos lotes claramente distintos                       */
/* ------------------------------------------------------------------ */

const PERSONAL_PRIVILEGES: Privilege[] = [
  {
    id: 'rapida',
    title: 'Respuesta Rápida',
    icon: 'clock',
    description:
      'Recibe una respuesta en menos de 24 horas. Proceso ágil y sin complicaciones.',
  },
  {
    id: 'seguridad',
    title: 'Máxima Seguridad',
    icon: 'shield',
    description:
      'Tus datos están protegidos con la máxima seguridad. Transacciones seguras y confidenciales.',
  },
  {
    id: 'condiciones',
    title: 'Condiciones Competitivas',
    icon: 'percent',
    description:
      'Intereses competitivos y flexibilidad en los plazos de pago adaptados a tus necesidades.',
  },
  {
    id: 'transparente',
    title: 'Proceso Transparente',
    icon: 'fileCheck',
    description:
      'Proceso sencillo y transparente. Sin letra pequeña ni sorpresas desagradables.',
  },
  {
    id: 'sinAval',
    title: 'Sin Aval Necesario',
    icon: 'badgeCheck',
    description:
      'No necesitas aval para solicitar tu préstamo. Evaluamos tu capacidad de pago directamente.',
  },
  {
    id: 'atencion',
    title: 'Atención Personalizada',
    icon: 'headphones',
    description:
      'Nuestro equipo está disponible para ayudarte en cada paso del proceso.',
  },
];

const EMPRESA_PRIVILEGES: Privilege[] = [
  {
    id: 'emp-limite',
    title: 'Hasta 1.500.000 € de financiación',
    icon: 'landmark',
    description:
      'Liquidez para circulante, inversión, local o expansión, con importes desde 25.000 € y plazos de hasta 240 meses.',
  },
  {
    id: 'emp-tin',
    title: 'TIN preferente desde 4,65%',
    icon: 'trendingUp',
    description:
      'Condiciones específicas para autónomos, pymes y sociedades, con tipo fijo durante toda la vida del préstamo.',
  },
  {
    id: 'emp-carencia',
    title: 'Carencia inicial de hasta 6 meses',
    icon: 'calendar',
    description:
      'Adaptamos el calendario de pagos al ciclo de caja de tu negocio para que empieces a devolver cuando entren los ingresos.',
  },
  {
    id: 'emp-plan',
    title: 'Estudio con tu plan de negocio',
    icon: 'fileCheck',
    description:
      'Analizamos tu proyecto y tus cuentas con criterio empresarial, con respuesta de principio en 24 horas.',
  },
  {
    id: 'emp-asesor',
    title: 'Asesor dedicado',
    icon: 'userCheck',
    description:
      'Un gestor especializado en financiación empresarial te acompaña desde la primera simulación hasta la firma.',
  },
  {
    id: 'emp-comisiones',
    title: '0 € de comisión de apertura',
    icon: 'percent',
    description:
      'Sin comisión de estudio ni penalización por amortización anticipada total o parcial.',
  },
];

/* ------------------------------------------------------------------ */
/*  PRODUCTOS: 6 objetivos por segmento                               */
/* ------------------------------------------------------------------ */

export const LOAN_PURPOSES: LoanPurposeOption[] = [
  // ---------------------- PERSONAL ----------------------
  {
    id: 'trabajos',
    segment: 'personal',
    label: 'Reformas y hogar',
    shortLabel: 'Reformas',
    tin: 5.45,
    icon: 'hammer',
    defaultAmount: 18000,
    defaultMonths: 60,
    badge: 'TIN bonificado',
    description:
      'Renueva tu cocina, baño o vivienda, instala placas solares o mejora el aislamiento con plazos cómodos de hasta 240 meses.',
    perks: ['TIN bonificado desde 5,45%', 'Sin hipoteca ni aval', 'Desembolso en 24-48h'],
  },
  {
    id: 'vehiculo',
    segment: 'personal',
    label: 'Coche y movilidad',
    shortLabel: 'Vehículo',
    tin: 5.65,
    icon: 'car',
    defaultAmount: 15000,
    defaultMonths: 60,
    description:
      'Compra tu coche nuevo, híbrido o de ocasión, o financia una moto, una furgoneta o la instalación de un punto de carga.',
    perks: ['Sin reserva de dominio', 'Válido para concesionario o particular', 'Aprobación en 24 horas'],
  },
  {
    id: 'reunificacion',
    segment: 'personal',
    label: 'Reunificación de deudas',
    shortLabel: 'Reunificar',
    tin: 6.25,
    icon: 'layers',
    defaultAmount: 22000,
    defaultMonths: 72,
    description:
      'Agrupa tus préstamos, tarjetas y microcréditos en una única cuota mensual fija y recupera tu tranquilidad financiera.',
    perks: ['Reduce tu cuota mensual', 'Un único recibo al mes', 'Asesoramiento incluido'],
  },
  {
    id: 'estudios',
    segment: 'personal',
    label: 'Estudios y formación',
    shortLabel: 'Estudios',
    tin: 5.75,
    icon: 'graduation',
    defaultAmount: 6000,
    defaultMonths: 36,
    description:
      'Invierte en tu futuro: másters, oposiciones, formación internacional o cursos de especialización con cuotas adaptadas.',
    perks: ['Cuotas fijas adaptadas a ti', 'Proceso 100% digital', 'Cancelación anticipada gratuita'],
  },
  {
    id: 'viaje',
    segment: 'personal',
    label: 'Viaje y grandes proyectos',
    shortLabel: 'Viaje',
    tin: 6.1,
    icon: 'plane',
    defaultAmount: 5000,
    defaultMonths: 30,
    description:
      'Financia un viaje inolvidable, una boda o cualquier proyecto personal con cuotas cómodas y sin comisiones ocultas.',
    perks: ['Desde 1.000 €', 'Hasta 50.000 €', 'Sin comisión de apertura'],
  },
  {
    id: 'salud',
    segment: 'personal',
    label: 'Salud e imprevistos',
    shortLabel: 'Salud',
    tin: 5.55,
    icon: 'heart',
    defaultAmount: 4000,
    defaultMonths: 24,
    description:
      'Haz frente a tratamientos médicos, dentales o estéticos y a cualquier imprevisto familiar con una respuesta rápida.',
    perks: ['Respuesta en 24 horas', 'Cuotas fijas', 'Cancelación sin penalización'],
  },

  // ---------------------- EMPRESA ----------------------
  {
    id: 'tesoreria',
    segment: 'empresa',
    label: 'Tesorería y circulante',
    shortLabel: 'Circulante',
    tin: 3.95,
    icon: 'wallet',
    defaultAmount: 150000,
    defaultMonths: 24,
    badge: 'Más ágil',
    description:
      'Cubre desfases de caja, pagos a proveedores o el IVA con liquidez inmediata y un calendario de devolución adaptado a tus cobros.',
    perks: ['Liquidez en 24-48 horas', 'Hasta 1.500.000 €', 'Carencia de hasta 6 meses'],
  },
  {
    id: 'equipamiento',
    segment: 'empresa',
    label: 'Equipamiento y maquinaria',
    shortLabel: 'Equipamiento',
    tin: 4.25,
    icon: 'wrench',
    defaultAmount: 250000,
    defaultMonths: 48,
    description:
      'Renueva maquinaria, flota o tecnología para ganar productividad sin comprometer la tesorería de tu negocio.',
    perks: ['Financia hasta el 100% de la inversión', 'Plazos de hasta 240 meses', 'Tipo fijo desde el primer día'],
  },
  {
    id: 'local',
    segment: 'empresa',
    label: 'Local o nave comercial',
    shortLabel: 'Local / Nave',
    tin: 4.45,
    icon: 'store',
    defaultAmount: 400000,
    defaultMonths: 96,
    badge: 'Hasta 1,5 M€',
    description:
      'Acondiciona, amplía o adquiere tu espacio de trabajo para atender mejor a tus clientes y ganar capacidad operativa.',
    perks: ['Reformas y adecuación', 'Hasta 1.500.000 €', 'Sin cambiar de banco'],
  },
  {
    id: 'stock',
    segment: 'empresa',
    label: 'Stock y materias primas',
    shortLabel: 'Stock',
    tin: 4.6,
    icon: 'package',
    defaultAmount: 120000,
    defaultMonths: 24,
    description:
      'Compra inventario, prepara campañas de temporada o asegura materiales con una línea flexible que se adapta a tu actividad.',
    perks: ['Importes desde 25.000 €', 'Amortización anticipada sin coste', 'Estudio en 24 horas'],
  },
  {
    id: 'contratacion',
    segment: 'empresa',
    label: 'Contratación y equipo',
    shortLabel: 'Contratación',
    tin: 4.8,
    icon: 'users',
    defaultAmount: 80000,
    defaultMonths: 36,
    description:
      'Financia nuevas incorporaciones, formación y costes de estructura mientras tu equipo crece y se consolida.',
    perks: ['Hasta 1.500.000 €', 'Plazos a medida hasta 240 meses', 'Carencia inicial opcional'],
  },
  {
    id: 'expansion',
    segment: 'empresa',
    label: 'Expansión e inversión',
    shortLabel: 'Expansión',
    tin: 4.35,
    icon: 'trendingUp',
    defaultAmount: 300000,
    defaultMonths: 84,
    badge: 'Proyectos estratégicos',
    description:
      'Abre nuevos mercados, adquiere competidores o financia inversiones estratégicas con un plan de financiación a medida.',
    perks: ['Estudio con plan de negocio', 'Hasta 1.500.000 €', 'Asesor dedicado'],
  },
];

/* ------------------------------------------------------------------ */
/*  ESTADÍSTICAS Y CONFIGURACIÓN POR SEGMENTO                         */
/* ------------------------------------------------------------------ */

export const SEGMENT_CONFIG: Record<LoanSegment, SegmentConfig> = {
  personal: {
    id: 'personal',
    label: 'Préstamo Personal',
    tabLabel: 'Préstamo Personal',
    shortLabel: 'Personal',
    minAmount: 1000,
    maxAmount: 50000,
    amountStep: 500,
    amountPresets: [1000, 5000, 10000, 20000, 50000],
    amountTicks: [1000, 25000, 50000],
    minMonths: 12,
    maxMonths: 120,
    monthStep: 6,
    monthPresets: [12, 24, 48, 84, 120],
    monthTicks: [12, 60, 120],
    tinMin: 5.1,
    tinMax: 5.1,
    taeMax: 14.95,
    defaultAmount: 10000,
    defaultMonths: 48,
    defaultPurposeId: 'trabajos',
    profiles: [
      { id: 'estandar', label: 'Particulares', hint: 'Tarifa estándar', tinDiscount: 0 },
      { id: 'plus', label: 'Prestige', hint: 'Ingresos netos > 3.500 €/mes', tinDiscount: 0.35 },
    ],
    privileges: PERSONAL_PRIVILEGES,
    requirementsTitle: '¿Qué necesitas para solicitarlo?',
    requirementsNote:
      'En Prestamo Nova simplificamos al máximo los requisitos para que no pierdas tiempo:',
    requirementsImage:
      'https://images.pexels.com/photos/7579203/pexels-photo-7579203.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    requirements: [
      'Ser mayor de 18 años y residir en España.',
      'DNI o NIE en vigor (verificación 100% online).',
      'Comprobar tu situación laboral e ingresos actuales.',
      'Ser titular de una cuenta bancaria (IBAN español).',
      'Sin necesidad de avalista ni cambiar tu nómina de banco.',
    ],
    stats: [
      { id: 'max-loan', target: 50000, prefix: '', suffix: ' €', formatThousands: true, label: 'Préstamo Máximo' },
      { id: 'response-hours', target: 24, prefix: '', suffix: 'h', formatThousands: false, label: 'Horas de Respuesta' },
      { id: 'min-loan', target: 1000, prefix: '', suffix: ' €', formatThousands: true, label: 'Importe Mínimo' },
      { id: 'max-months', target: 120, prefix: '', suffix: '', formatThousands: false, label: 'Meses de Plazo Máximo' },
    ],
    amountRangeNote: 'Entre 1.000 € y 50.000 €',
    durationNote: 'Plazo de 12 a 120 meses',
    applyLabel: 'Solicitar mi préstamo',
  },
  empresa: {
    id: 'empresa',
    label: 'Préstamo Empresa',
    tabLabel: 'Préstamo Empresa',
    shortLabel: 'Empresa',
    minAmount: 25000,
    maxAmount: 1500000,
    amountStep: 5000,
    amountPresets: [50000, 150000, 300000, 750000, 1500000],
    amountTicks: [25000, 750000, 1500000],
    minMonths: 12,
    maxMonths: 240,
    monthStep: 6,
    monthPresets: [12, 24, 48, 120, 240],
    monthTicks: [12, 120, 240],
    tinMin: 4.65,
    tinMax: 9.0,
    taeMax: 11.2,
    defaultAmount: 300000,
    defaultMonths: 84,
    defaultPurposeId: 'expansion',
    profiles: [
      { id: 'estandar', label: 'Empresa Estándar', hint: 'Facturación anual hasta 250.000 €', tinDiscount: 0 },
      { id: 'plus', label: 'Empresa Plus', hint: 'Facturación anual > 250.000 €', tinDiscount: 0.3 },
    ],
    privileges: EMPRESA_PRIVILEGES,
    requirementsTitle: '¿Qué necesita tu empresa para solicitarlo?',
    requirementsNote:
      'La línea Empresa y Profesionales está pensada para autónomos, pymes y sociedades constituidas en España:',
    requirementsImage:
      'https://images.pexels.com/photos/7857531/pexels-photo-7857531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    requirements: [
      'Ser autónomo, pyme o sociedad con actividad en España.',
      'DNI o NIE del representante legal y documentación societaria vigente.',
      'Última declaración de la renta o cuentas anuales depositadas.',
      'Plan de negocio o previsión de tesorería desde 300.000 €.',
      'Garantías flexibles según el proyecto, sin cambiar de banco.',
    ],
    stats: [
      { id: 'max-business-loan', target: 1500000, prefix: '', suffix: ' €', formatThousands: true, label: 'Financiación máxima para empresas' },
      { id: 'business-response', target: 24, prefix: '', suffix: 'h', formatThousands: false, label: 'Horas para respuesta de principio' },
      { id: 'min-business-loan', target: 25000, prefix: '', suffix: ' €', formatThousands: true, label: 'Importe mínimo para empresas' },
      { id: 'max-business-months', target: 240, prefix: '', suffix: '', formatThousands: false, label: 'Meses de plazo máximo' },
    ],
    amountRangeNote: 'Entre 25.000 € y 1.500.000 €',
    durationNote: 'Plazo de 12 a 240 meses',
    applyLabel: 'Solicitar financiación empresarial',
  },
};

export function getPurposesForSegment(segment: LoanSegment): LoanPurposeOption[] {
  return LOAN_PURPOSES.filter((p) => p.segment === segment);
}

export function getPurposeById(
  id: LoanPurposeId | string,
  segment: LoanSegment
): LoanPurposeOption {
  const options = getPurposesForSegment(segment);
  return options.find((p) => p.id === id) ?? options[0];
}

export function getSegmentConfig(segment: LoanSegment): SegmentConfig {
  return SEGMENT_CONFIG[segment];
}

export function getEffectiveTin(
  purpose: LoanPurposeOption,
  profileId: LoanProfileId
): number {
  const config = SEGMENT_CONFIG[purpose.segment];
  const profile = config.profiles.find((p) => p.id === profileId) ?? config.profiles[0];
  const discounted = purpose.tin - profile.tinDiscount;
  return Math.max(config.tinMin, Math.round(discounted * 100) / 100);
}

/* ------------------------------------------------------------------ */
/*  CONTENIDO DE MARCA / OPINIONES / FAQ                              */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  email: 'prestamonova@financier.com',
  phone: '+34 600 59 73 76',
  phoneRaw: '34600597376',
  phoneHref: 'tel:+34600597376',
  whatsappUrl: 'https://wa.me/34600597376',
} as const;

export const NOVA_TESTIMONIALS = [
  {
    id: 'maria',
    name: 'María González',
    city: 'Madrid',
    initials: 'MG',
    rating: 5,
    quote:
      'Proceso muy rápido y sencillo. Recibí mi préstamo en menos de 48 horas. Excelente servicio al cliente.',
  },
  {
    id: 'carlos',
    name: 'Carlos Ruiz',
    city: 'Barcelona',
    initials: 'CR',
    rating: 5,
    quote:
      'Sin complicaciones, sin letra pequeña. Todo muy claro desde el principio. Recomiendo 100%.',
  },
  {
    id: 'ana',
    name: 'Ana Martínez',
    city: 'Valencia',
    initials: 'AM',
    rating: 5,
    quote:
      'La mejor experiencia que he tenido con un préstamo. Atención personalizada y condiciones excelentes.',
  },
];

export const NOVA_FAQS = [
  {
    id: 'faq-1',
    question: '¿Cuánto tiempo tarda la aprobación?',
    answer:
      'Normalmente recibes una respuesta en menos de 24 horas. Una vez aprobado, el dinero puede estar en tu cuenta en 24-48 horas.',
  },
  {
    id: 'faq-2',
    question: '¿Necesito un aval para solicitar un préstamo?',
    answer:
      'No, no necesitas aval. Evaluamos tu capacidad de pago basándonos en tu situación laboral y económica actual.',
  },
  {
    id: 'faq-3',
    question: '¿Qué documentación necesito presentar?',
    answer:
      'Solo necesitas tu DNI o NIE y comprobar tu situación laboral. El proceso es 100% online y sencillo.',
  },
  {
    id: 'faq-4',
    question: '¿Puedo cancelar el préstamo anticipadamente?',
    answer:
      'Sí, puedes cancelar tu préstamo anticipadamente sin penalizaciones. Te informaremos de cualquier condición al contratar.',
  },
  {
    id: 'faq-5',
    question: '¿Qué ocurre si tengo dificultades para pagar una cuota?',
    answer:
      'Contacta con nosotros lo antes posible. Buscaremos una solución adaptada a tu situación para ayudarte a cumplir con tus pagos.',
  },
  {
    id: 'faq-6',
    question: '¿Tengo que cambiar de banco o contratar seguros vinculados?',
    answer:
      'No. Con Prestamo Nova recibes la transferencia directamente en tu cuenta bancaria habitual en España (IBAN ES) y no exigimos contratar seguros ni domiciliar recibos.',
  },
  {
    id: 'faq-7',
    question: '¿Puedo financiar mi empresa o mi actividad como autónomo?',
    answer:
      'Sí. La línea Empresa y Profesionales está pensada para autónomos, pymes y sociedades: importes desde 25.000 € hasta 1.500.000 €, plazos de 12 a 240 meses y un asesor especializado que estudia tu proyecto.',
  },
  {
    id: 'faq-8',
    question: '¿Qué privilegios tiene un préstamo de empresa frente a uno personal?',
    answer:
      'La financiación empresarial parte de un TIN preferente desde 4,65%, permite importes de hasta 1.500.000 € y plazos de hasta 240 meses, e incluye carencia inicial de hasta 6 meses, estudio con tu plan de negocio y un asesor dedicado. Los préstamos personales van de 1.000 € a 50.000 €, hasta 120 meses, con respuesta en 24 horas y sin aval.',
  },
];

/* ------------------------------------------------------------------ */
/*  CÁLCULOS FINANCIEROS                                              */
/* ------------------------------------------------------------------ */

export interface LoanCalculationResult {
  amount: number;
  months: number;
  tin: number;
  tae: number;
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  openingFee: number;
}

export interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
}

export function formatIntegerES(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatCurrencyES(value: number, decimals = 2): string {
  if (decimals === 0) {
    return `${formatIntegerES(value)} €`;
  }
  const fixed = value.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formattedInt},${decPart} €`;
}

export function formatPercentES(value: number): string {
  return `${value.toFixed(2).replace('.', ',')}%`;
}

export function calculateLoanSummary(
  amount: number,
  months: number,
  tinAnnualPercent: number
): LoanCalculationResult {
  const monthlyRate = tinAnnualPercent / 100 / 12;
  let monthlyPayment = 0;

  if (monthlyRate === 0) {
    monthlyPayment = amount / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyPayment = (amount * (monthlyRate * factor)) / (factor - 1);
  }

  const totalPayment = monthlyPayment * months;
  const totalInterest = totalPayment - amount;
  const tae = (Math.pow(1 + monthlyRate, 12) - 1) * 100;

  return {
    amount,
    months,
    tin: tinAnnualPercent,
    tae,
    monthlyPayment,
    totalPayment,
    totalInterest,
    openingFee: 0,
  };
}

export function generateAmortizationSchedule(
  amount: number,
  months: number,
  tinAnnualPercent: number
): AmortizationRow[] {
  const { monthlyPayment } = calculateLoanSummary(amount, months, tinAnnualPercent);
  const monthlyRate = tinAnnualPercent / 100 / 12;
  let balance = amount;
  const rows: AmortizationRow[] = [];

  for (let m = 1; m <= months; m++) {
    const interest = balance * monthlyRate;
    let principal = monthlyPayment - interest;
    if (m === months) {
      principal = balance;
    }
    balance = Math.max(0, balance - principal);
    rows.push({
      month: m,
      payment: principal + interest,
      principal,
      interest,
      remainingBalance: balance,
    });
  }

  return rows;
}

/* ------------------------------------------------------------------ */
/*  EXPEDIENTES                                                        */
/* ------------------------------------------------------------------ */

export interface LoanApplicationRecord {
  reference: string;
  createdAt: string;
  segment: LoanSegment;
  profileLabel: string;
  purposeLabel: string;
  amount: number;
  months: number;
  monthlyPayment: number;
  tin: number;
  tae: number;
  applicantName: string;
  companyName?: string;
  dni?: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  employmentStatus: string;
  monthlyIncome: number;
  comments?: string;
  status: 'en_estudio' | 'preaprobado' | 'documentacion_verificada';
}

const demoSummary = calculateLoanSummary(15000, 48, 5.1);

export const DEMO_APPLICATION: LoanApplicationRecord = {
  reference: 'PN-2026-40812',
  createdAt: 'Hoy, 10:24h',
  segment: 'personal',
  profileLabel: 'Prestige',
  purposeLabel: 'Reformas y hogar',
  amount: 15000,
  months: 48,
  monthlyPayment: demoSummary.monthlyPayment,
  tin: 5.1,
  tae: demoSummary.tae,
  applicantName: 'Javier Ortega Morales',
  email: 'j.ortega@ejemplo.es',
  phone: '+34 612 489 210',
  city: 'Madrid',
  country: 'España',
  employmentStatus: 'Empleado con contrato indefinido',
  monthlyIncome: 3800,
  status: 'preaprobado',
};

export interface FullLoanFormData {
  reference: string;
  createdAt: string;
  segment: LoanSegment;
  profileLabel: string;
  purposeLabel: string;
  amount: number;
  months: number;
  monthlyPayment: number;
  tin: number;
  tae: number;
  totalPayment: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birth?: string;
  country: string;
  city: string;
  companyName?: string;
  employmentStatus: string;
  monthlyIncome: number;
  monthlyCharges?: number;
  housing?: string;
  legalForm?: string;
  seniority?: string;
  annualTurnover?: number;
  iban?: string;
  comments?: string;
  docs?: Record<string, string | { name: string; dataUrl: string; type: string }>;
}

export function generateLoanWhatsappText(data: FullLoanFormData): string {
  const isBusiness = data.segment === 'empresa';
  const lines: string[] = [
    `*NUEVA SOLICITUD DE PRÉSTAMO - PRESTAMO NOVA*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `📋 *Nº Expediente:* ${data.reference}`,
    `📅 *Fecha de solicitud:* ${data.createdAt}`,
    `🏢 *Línea:* ${isBusiness ? 'Préstamo Empresa' : 'Préstamo Personal'} (${data.profileLabel})`,
    `🎯 *Finalidad:* ${data.purposeLabel}`,
    ``,
    `💰 *DATOS FINANCIEROS*`,
    `▫️ *Monto Solicitado:* ${formatCurrencyES(data.amount, 0)}`,
    `▫️ *Plazo de Devolución:* ${data.months} meses`,
    `▫️ *Cuota Mensual Fija:* ${formatCurrencyES(data.monthlyPayment)}/mes`,
    `▫️ *TIN Fijo:* ${formatPercentES(data.tin)} | *TAE:* ${formatPercentES(data.tae)}`,
    `▫️ *Total a Devolver:* ${formatCurrencyES(data.totalPayment)}`,
    `▫️ *Comisión de Apertura:* 0,00 €`,
    ``,
    `👤 *DATOS DEL SOLICITANTE*`,
    `▫️ *Nombre:* ${data.firstName} ${data.lastName}`,
    ...(isBusiness && data.companyName ? [`▫️ *Razón Social:* ${data.companyName}`] : []),
    `▫️ *Teléfono:* ${data.phone}`,
    `▫️ *Email:* ${data.email}`,
    ...(data.birth ? [`▫️ *Fecha de Nacimiento:* ${data.birth}`] : []),
    `▫️ *Ubicación:* ${data.city}, ${data.country}`,
    ``,
    `💼 *SITUACIÓN ECONÓMICA*`,
    `▫️ *Situación:* ${data.employmentStatus}`,
    `▫️ *Ingresos Netos Mensuales:* ${formatCurrencyES(data.monthlyIncome, 0)}/mes`,
    ...(data.monthlyCharges !== undefined
      ? [`▫️ *Cargas / Cuotas Actuales:* ${formatCurrencyES(data.monthlyCharges, 0)}/mes`]
      : []),
    ...(isBusiness && data.legalForm ? [`▫️ *Forma Jurídica:* ${data.legalForm}`] : []),
    ...(isBusiness && data.seniority ? [`▫️ *Antigüedad del Negocio:* ${data.seniority}`] : []),
    ...(isBusiness && data.annualTurnover
      ? [`▫️ *Facturación Anual:* ${formatCurrencyES(data.annualTurnover, 0)}`]
      : []),
    ...(!isBusiness && data.housing ? [`▫️ *Situación de Vivienda:* ${data.housing}`] : []),
    ...(data.iban ? [`▫️ *IBAN de Abono:* ${data.iban}`] : []),
    ...(data.comments ? [``, `📝 *Comentarios Adicionales:*`, `${data.comments}`] : []),
    ...(data.docs && Object.values(data.docs).some(Boolean)
      ? [
          ``,
          `📎 *Documentación Declarada:*`,
          ...Object.entries(data.docs)
            .filter(([, val]) => Boolean(val))
            .map(
              ([key, val]) =>
                `  • ${
                  key === 'idFront'
                    ? 'DNI/NIE Anverso'
                    : key === 'idBack'
                    ? 'DNI/NIE Reverso'
                    : 'Justificante Ingresos'
                }: ${val}`
            ),
        ]
      : []),
    ``,
    `━━━━━━━━━━━━━━━━━━━━`,
    `_Enviado desde el formulario oficial prestamonova.com_`,
  ];

  return lines.join('\n');
}

export function generateLoanWhatsappUrl(data: FullLoanFormData): string {
  const message = generateLoanWhatsappText(data);
  return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;
}
