import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  Headphones,
  Landmark,
  Lock,
  Percent,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import { EditorialSimulator } from '../components/EditorialSimulator';
import { WhatsAppIcon } from '../components/Navbar';
import {
  CONTACT,
  LoanPurposeId,
  LoanProfileId,
  LoanSegment,
  NOVA_FAQS,
  NOVA_TESTIMONIALS,
} from '../data/loanData';

interface HomePageProps {
  onOpenApply: () => void;
  onOpenApplyWith?: (params: {
    segment: LoanSegment;
    profileId: LoanProfileId;
    amount: number;
    months: number;
    purposeId: LoanPurposeId;
  }) => void;
  onOpenAmortization?: (
    amount: number,
    months: number,
    tin: number,
    purposeLabel: string
  ) => void;
}

const HERO_IMAGE =
  'https://images.pexels.com/photos/4247819/pexels-photo-4247819.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=2000';

const PROJECTS = [
  {
    label: 'Obras y reformas',
    from: 'desde 1.000 €',
    image:
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    purpose: 'trabajos' as LoanPurposeId,
  },
  {
    label: 'Compra de un vehículo',
    from: 'desde 5.000 €',
    image:
      'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    purpose: 'vehiculo' as LoanPurposeId,
  },
  {
    label: 'Lanzar tu actividad',
    from: 'desde 25.000 €',
    image:
      'https://images.pexels.com/photos/7857531/pexels-photo-7857531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    purpose: 'tesoreria' as LoanPurposeId,
    segment: 'empresa' as LoanSegment,
  },
  {
    label: 'Consolidar tus créditos',
    from: 'hasta 50.000 €',
    image:
      'https://images.pexels.com/photos/7579203/pexels-photo-7579203.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    purpose: 'reunificacion' as LoanPurposeId,
  },
];

const ADVANTAGES = [
  {
    icon: Clock,
    title: 'Respuesta en 1 día hábil',
    description:
      'Un asesor estudia tu solicitud y te da una respuesta de principio en menos de 24 horas, sin desplazamientos.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad y confidencialidad',
    description:
      'Datos cifrados y verificación 100% online. Solo pedimos tu DNI después de que decidas seguir adelante.',
  },
  {
    icon: Percent,
    title: 'Tipo fijo garantizado',
    description:
      'Tu TIN y tu cuota mensual no cambian en ningún momento. Sin sorpresas ni revisiones a tipo variable.',
  },
  {
    icon: BadgeCheck,
    title: 'Sin aval ni fiador',
    description:
      'Evaluamos tu capacidad de pago directamente. No necesitas garantes ni cambiar la domiciliación de tu nómina.',
  },
  {
    icon: Headphones,
    title: 'Un asesor dedicado',
    description:
      'Una persona localizable por WhatsApp o teléfono te acompaña desde la simulación hasta la firma electrónica.',
  },
  {
    icon: FileCheck2,
    title: 'Cero comisiones ocultas',
    description:
      '0 € de comisión de apertura y 0% de penalización por amortización anticipada, total o parcial.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Simula en 30 segundos',
    description:
      'Ajusta importe, plazo y perfil. Verás tu cuota fija, el TIN, el TAE y el coste total al instante.',
  },
  {
    number: '02',
    title: 'Completa la solicitud',
    description:
      'Envía tus datos básicos online o por WhatsApp. Sin papeleo ni envíos postales.',
  },
  {
    number: '03',
    title: 'Recibe tu respuesta',
    description:
      'Estudiamos tu expediente y te contactamos en 1 día hábil con las condiciones definitivas.',
  },
  {
    number: '04',
    title: 'Firma y recibe el dinero',
    description:
      'Firma electrónicamente y recibe la transferencia en tu cuenta habitual en 24-48 horas.',
  },
];

const STATS = [
  { target: 50000, prefix: '', suffix: ' €', format: true, label: 'Importe máximo · Personal' },
  { target: 1500000, prefix: '', suffix: ' €', format: true, label: 'Financiación máxima · Empresa' },
  { target: 24, prefix: '', suffix: ' h', format: false, label: 'Respuesta de principio' },
  { target: 84, prefix: '', suffix: ' m', format: false, label: 'Plazo máximo · Personal' },
];

function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const Reveal: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const StatCounter: React.FC<{
  target: number;
  prefix: string;
  suffix: string;
  format: boolean;
  label: string;
  active: boolean;
}> = ({ target, prefix, suffix, format, label, active }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1300;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  const formatted = format
    ? value.toLocaleString('es-ES')
    : value.toString();

  return (
    <div className="text-center">
      <p className="tabular-nums font-display text-2xl text-[#33C4A8] sm:text-4xl lg:text-6xl">
        {prefix}
        {formatted}
        {suffix}
      </p>
      <p className="mt-3 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-[#A3BFD6] sm:text-xs sm:tracking-[0.14em]">
        {label}
      </p>
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({
  onOpenApply,
  onOpenApplyWith,
  onOpenAmortization,
}) => {
  const [openFaq, setOpenFaq] = useState<string | null>(NOVA_FAQS[0].id);
  const stats = useInView<HTMLDivElement>(0.2);

  const applyWith = (purpose: LoanPurposeId, segment: LoanSegment = 'personal') =>
    onOpenApplyWith?.({
      segment,
      profileId: 'estandar',
      amount: segment === 'empresa' ? 150000 : 10000,
      months: segment === 'empresa' ? 48 : 24,
      purposeId: purpose,
    }) ?? onOpenApply();

  const amortization =
    onOpenAmortization ??
    (() => {
      onOpenApply();
    });

  return (
    <div>
      {/* ============================ HERO ============================ */}
      <section
        id="inicio"
        className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#040D1A] pt-28 pb-16 text-white sm:min-h-[860px]"
      >
        <img
          src={HERO_IMAGE}
          alt="Pareja planificando su próximo proyecto con Prestamo Nova"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[#040D1A]/55" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(4,13,26,0.45) 0%, rgba(4,13,26,0.62) 55%, rgba(4,13,26,0.9) 100%)',
          }}
        />

        <div className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#33C4A8]" />
            Financiación 100% online · España
          </span>

          <h1 className="animate-reveal mt-8 text-4xl leading-[1.03] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Préstamo personal
            <br />
            <span className="text-[#33C4A8]">con condiciones claras</span>
          </h1>

          <p className="animate-reveal mx-auto mt-7 max-w-3xl font-sans text-base leading-relaxed text-white/90 sm:text-xl">
            De 1.000 € a 50.000 € a tipo fijo, sin aval y sin comisión de apertura.
            Crédito ofrecido y concedido en 24 horas, a la demanda. Y hasta 1.500.000 €
            para tu empresa. La oferta definitiva depende del estudio de tu expediente.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a href="#simulador" className="btn-pill btn-pill-primary px-8 py-4 text-base">
              <span>Iniciar la simulación</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={onOpenApply}
              className="btn-pill btn-pill-glass px-8 py-4 text-base cursor-pointer"
            >
              Hacer mi solicitud
            </button>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { icon: ShieldCheck, text: 'Seguridad bancaria' },
              { icon: Landmark, text: 'Sin aval ni fiador' },
              { icon: Clock, text: 'Crédito en 24 h' },
            ].map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 font-sans text-xs font-semibold text-white/85 backdrop-blur-sm"
              >
                <Icon className="h-3.5 w-3.5 text-[#33C4A8]" />
                {text}
              </span>
            ))}
          </div>

          <p className="mt-6 font-sans text-xs text-white/60">
            Simulación gratuita, sin compromiso
          </p>

          {/* Miniaturas de proyectos, como en la referencia */}
          <div className="mt-12 hidden items-center justify-center gap-3 sm:flex">
            {[
              'Un hogar renovado',
              'Tu próximo vehículo',
              'Un proyecto que arranca',
            ].map((caption, i) => (
              <div
                key={caption}
                className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-md"
              >
                <img
                  src={PROJECTS[i].image}
                  alt=""
                  className="h-7 w-7 rounded-full object-cover"
                  loading="lazy"
                />
                <span className="font-sans text-[11px] font-semibold text-white/85">
                  {caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== BANDA DE AVISO ======================== */}
      <section className="bg-[#FAF7F2] px-4 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 rounded-3xl border border-[#0A1E35]/10 bg-white px-6 py-5 text-center shadow-xs sm:flex-row sm:text-left">
          <div>
            <p className="font-sans text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#007A66]">
              Crédito en 24 horas · Respuesta inmediata
            </p>
            <p className="mt-1 font-display text-xl text-[#040D1A] sm:text-2xl">
              Préstamos personales respaldados por condiciones transparentes y tipo fijo.
            </p>
          </div>
          <a
            href="#simulador"
            className="btn-pill btn-pill-primary shrink-0 px-6 py-3 text-sm"
          >
            Solicitar ahora <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* ========================= SIMULADOR ========================= */}
      <EditorialSimulator
        onOpenApplyWith={
          onOpenApplyWith ??
          (() => onOpenApply())
        }
        onOpenAmortization={amortization}
      />

      {/* ======================== TUS PROYECTOS ======================== */}
      <section className="bg-white px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Tus proyectos</span>
              <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl lg:text-6xl">
                Una financiación para cada etapa de tu vida
              </h2>
            </div>
            <a
              href="#simulador"
              className="inline-flex items-center gap-2 font-sans text-sm font-extrabold text-[#007A66] hover:text-[#040D1A] transition-colors"
            >
              Simular mi proyecto <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((project) => (
              <Reveal key={project.label}>
                <button
                  type="button"
                  onClick={() => applyWith(project.purpose, project.segment)}
                  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-3xl text-left cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.label}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A]/90 via-[#040D1A]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-display text-2xl leading-tight">
                      {project.label}
                    </p>
                    <p className="mt-1.5 font-sans text-sm font-semibold text-[#33C4A8]">
                      {project.from}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 font-sans text-xs font-bold text-white/80 transition-transform group-hover:translate-x-1">
                      Simular <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== POR QUÉ PRESTAMO NOVA ==================== */}
      <section id="ventajas" className="scroll-mt-24 bg-[#FAF7F2] px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">Por qué Prestamo Nova</span>
            <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl lg:text-6xl">
              Todo lo que se espera de un préstamo,{' '}
              <span className="text-[#00B494]">sin lo que se teme</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#556B80] sm:text-lg">
              Menos papeleo, más transparencia y una persona localizable cuando la
              necesites.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map(({ icon: Icon, title, description }) => (
              <Reveal key={title}>
                <div className="h-full rounded-3xl border border-[#0A1E35]/10 bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#00B494]/40 hover:shadow-[0_24px_60px_-45px_rgba(4,13,26,0.45)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F8F4] text-[#007A66]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-sans text-lg font-extrabold text-[#040D1A]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#556B80]">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= BANDA DE CIFRAS ======================= */}
      <section
        ref={stats.ref}
        className="relative overflow-hidden bg-[#040D1A] px-4 py-20 text-white sm:px-8 lg:py-24"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, rgba(0,180,148,0.25), transparent 45%), radial-gradient(circle at 85% 80%, rgba(51,196,168,0.18), transparent 45%)',
          }}
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCounter key={stat.label} {...stat} active={stats.visible} />
          ))}
        </div>
      </section>

      {/* ======================== CÓMO FUNCIONA ======================== */}
      <section id="como-funciona" className="scroll-mt-24 bg-white px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Cómo funciona</span>
              <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl lg:text-6xl">
                Cuatro pasos, claros y sin compromiso
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#556B80]">
                Sin desplazamientos, sin envíos postales. Empiezas en el móvil y
                terminas con una firma electrónica.
              </p>
            </div>
            <Link
              to="/ventajas"
              className="inline-flex items-center gap-2 font-sans text-sm font-extrabold text-[#007A66] hover:text-[#040D1A] transition-colors"
            >
              Ver todas las ventajas <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.number}>
                <div className="relative h-full rounded-3xl border border-[#0A1E35]/10 bg-[#FAF7F2] p-7">
                  <span className="font-display text-5xl text-[#00B494]/45">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-sans text-lg font-extrabold text-[#040D1A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#556B80]">
                    {step.description}
                  </p>
                  {i < STEPS.length - 1 && (
                    <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-[#00B494] lg:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== TRANSPARENCIA ======================== */}
      <section className="bg-[#FAF7F2] px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Transparencia</span>
            <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl">
              Cada euro justificado, antes de firmar
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#556B80] sm:text-lg">
              Nuestro simulador desglosa el capital, los intereses y el coste total
              (MTIC). Sin comisión de apertura, sin seguros vinculados y sin
              penalización por amortización anticipada.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#simulador"
                className="btn-pill btn-pill-navy px-6 py-3.5 text-sm"
              >
                Probar el simulador <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/simulador"
                className="btn-pill border border-[#0A1E35]/15 bg-white px-6 py-3.5 text-sm text-[#040D1A] hover:bg-[#E8F8F4]"
              >
                Ver tabla de amortización
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-[28px] border border-[#0A1E35]/10 bg-white p-7 shadow-[0_24px_70px_-48px_rgba(4,13,26,0.4)] sm:p-9">
              <div className="flex items-center justify-between border-b border-[#0A1E35]/10 pb-5">
                <div>
                  <p className="font-sans text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#70889D]">
                    Ejemplo representativo
                  </p>
                  <p className="mt-1 font-display text-2xl text-[#040D1A]">
                    10.000 € a 48 meses
                  </p>
                </div>
                <span className="rounded-full bg-[#E8F8F4] px-3 py-1.5 font-sans text-xs font-extrabold text-[#007A66]">
                  TIN 5,10% · TAE 5,22%
                </span>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ['Importe solicitado', '10.000,00 €'],
                  ['Cuota mensual fija', '230,74 €'],
                  ['Intereses totales', '1.075,52 €'],
                  ['Comisión de apertura', '0,00 €'],
                  ['Importe total adeudado', '11.075,52 €'],
                ].map(([label, value], i) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between gap-3 ${
                      i === 4
                        ? 'border-t border-[#0A1E35]/10 pt-3 font-extrabold text-[#040D1A]'
                        : 'text-[#556B80]'
                    }`}
                  >
                    <dt>{label}</dt>
                    <dd className="tabular-nums font-bold text-[#040D1A]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-[#FAF7F2] p-3.5 text-xs leading-relaxed text-[#556B80]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#007A66]" />
                Información precontractual normalizada europea (INE) facilitada antes
                de la firma. Concesión sujeta al estudio de solvencia.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================== OPINIONES ======================== */}
      <section id="opiniones" className="scroll-mt-24 bg-white px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Opiniones de clientes</span>
              <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl lg:text-6xl">
                Proyectos concretos, decisiones serenas
              </h2>
            </div>
            <Link
              to="/opiniones"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A1E35]/12 bg-[#FAF7F2] px-5 py-3 font-sans text-sm font-extrabold text-[#040D1A] transition-colors hover:bg-[#E8F8F4]"
            >
              <Star className="h-4 w-4 fill-[#F3B72B] text-[#F3B72B]" />
              4,8/5 · Ver todas las opiniones <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {NOVA_TESTIMONIALS.map((item) => (
              <Reveal key={item.id}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#0A1E35]/10 bg-[#FAF7F2] p-7">
                  <div>
                    <div className="flex gap-0.5 text-[#F3B72B]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-5 font-display text-xl leading-snug text-[#040D1A]">
                      « {item.quote} »
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-[#0A1E35]/10 pt-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#040D1A] font-sans text-xs font-extrabold text-[#33C4A8]">
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-sans text-sm font-extrabold text-[#040D1A]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#70889D]">{item.city}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PREGUNTAS FRECUENTES ===================== */}
      <section id="faq" className="scroll-mt-24 bg-[#FAF7F2] px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="mt-5 text-4xl leading-[1.08] text-[#040D1A] sm:text-5xl">
              Respondemos a tus dudas
            </h2>
            <p className="mt-4 text-base text-[#556B80]">
              Las preguntas más habituales, respondidas de forma clara y directa.
            </p>
          </Reveal>

          <div className="mt-10 space-y-3">
            {NOVA_FAQS.slice(0, 6).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                    isOpen ? 'border-[#00B494]/50' : 'border-[#0A1E35]/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-sans text-sm font-extrabold text-[#040D1A] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#007A66] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-fade-in border-t border-[#0A1E35]/8 px-6 py-4 text-sm leading-relaxed text-[#556B80]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 font-sans text-sm font-extrabold text-[#007A66] hover:text-[#040D1A] transition-colors"
            >
              Ver todas las preguntas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================= CTA FINAL ========================= */}
      <section className="bg-white px-4 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-[#040D1A] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 10%, rgba(0,180,148,0.4), transparent 50%), radial-gradient(circle at 85% 90%, rgba(51,196,168,0.25), transparent 45%)',
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-dark">Solicitud online</span>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">
              ¿Listo para financiar tu proyecto?
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-[#CDDCE9]">
              Completa la solicitud en unos minutos. Respuesta de principio en 1 día
              hábil; el DNI se pide después, solo si decides continuar.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenApply}
                className="btn-pill btn-pill-primary px-8 py-4 text-base cursor-pointer"
              >
                Solicitar mi préstamo <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-glass px-8 py-4 text-base"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#33C4A8]" />
                Escribir por WhatsApp
              </a>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-sans text-xs text-[#A3BFD6]">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#33C4A8]" /> Sin comisiones
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#33C4A8]" /> Sin compromiso
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#33C4A8]" /> 100% online
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
