import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  ShieldCheck,
  Percent,
  FileCheck2,
  BadgeCheck,
  Headphones,
  Landmark,
  TrendingUp,
  CalendarClock,
  Handshake,
  UserCheck,
  Layers,
  Users,
  Briefcase,
} from 'lucide-react';
import {
  SEGMENT_CONFIG,
  LoanSegment,
  PrivilegeIcon,
  formatIntegerES,
} from '../data/loanData';

const ICON_MAP: Record<PrivilegeIcon, React.ElementType> = {
  clock: Clock,
  shield: ShieldCheck,
  percent: Percent,
  fileCheck: FileCheck2,
  badgeCheck: BadgeCheck,
  headphones: Headphones,
  landmark: Landmark,
  trendingUp: TrendingUp,
  calendar: CalendarClock,
  handshake: Handshake,
  userCheck: UserCheck,
  layers: Layers,
};

interface AnimatedStatItemProps {
  target: number;
  prefix: string;
  suffix: string;
  formatThousands: boolean;
  label: string;
  startAnimation: boolean;
}

const AnimatedStatItem: React.FC<AnimatedStatItemProps> = ({
  target,
  prefix,
  suffix,
  formatThousands,
  label,
  startAnimation,
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;
    let rafId: number;
    const duration = 1200;
    const startTime = performance.now();
    setValue(0);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [startAnimation, target]);

  const formattedNumber = formatThousands ? formatIntegerES(value) : value.toString();

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-7 text-center backdrop-blur-sm">
      <span className="font-display tabular-nums text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {prefix}
        {formattedNumber}
        <span className="text-emerald-400">{suffix}</span>
      </span>
      <span className="mt-2 text-sm font-medium text-slate-300">{label}</span>
    </div>
  );
};

interface StatsAndFeaturesProps {
  segment: LoanSegment;
  onChangeSegment: (segment: LoanSegment) => void;
}

export const StatsAndFeatures: React.FC<StatsAndFeaturesProps> = ({
  segment,
  onChangeSegment,
}) => {
  const config = SEGMENT_CONFIG[segment];
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [animateStats, setAnimateStats] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setAnimateStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isBusiness = segment === 'empresa';

  return (
    <>
      {/* 6 advantages — different for each segment */}
      <section id="ventajas" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              {isBusiness ? 'Línea Empresa y Profesionales' : '¿Por qué Prestamo Nova?'}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#040D1A] sm:text-4xl">
              {isBusiness
                ? 'Ventajas exclusivas para empresas y profesionales'
                : 'Ofrecemos las mejores condiciones para tu préstamo personal'}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {isBusiness
                ? 'Financiación de hasta 1.500.000 € con condiciones preferentes, plazos de hasta 120 meses y un asesor dedicado a tu proyecto.'
                : 'Diseñamos una experiencia financiera rápida, segura y sin papeleos innecesarios para que cumplas tus objetivos con total tranquilidad.'}
            </p>

            {/* Segment switch: personal vs business privileges */}
            <div
              className="mt-7 inline-flex rounded-2xl bg-slate-100 p-1.5"
              role="tablist"
              aria-label="Tipo de cliente"
            >
              {(['personal', 'empresa'] as LoanSegment[]).map((seg) => {
                const active = segment === seg;
                const Icon = seg === 'personal' ? Users : Briefcase;
                return (
                  <button
                    key={seg}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeSegment(seg)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer sm:px-5 ${
                      active
                        ? 'bg-white text-blue-700 shadow-md'
                        : 'text-slate-500 hover:text-blue-700'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{seg === 'personal' ? 'Particulares' : 'Empresas'}</span>
                  </button>
                );
              })}
            </div>
            {isBusiness && (
              <p className="mt-3 text-xs font-semibold text-emerald-700">
                Línea Empresa: hasta 1.500.000 € · TIN preferente desde 3,65% · Hasta 120
                meses
              </p>
            )}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {config.privileges.map((privilege) => {
              const IconComponent = ICON_MAP[privilege.icon];
              return (
                <div
                  key={`${segment}-${privilege.id}`}
                  className="group relative rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#040D1A]">
                    {privilege.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {privilege.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Animated stats band — amounts differ for business */}
      <section
        ref={statsRef}
        className="relative overflow-hidden bg-[#040D1A] py-14 sm:py-16"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 50%, rgba(37, 99, 235, 0.5), transparent 45%), radial-gradient(circle at 85% 50%, rgba(16, 185, 129, 0.35), transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.stats.map((stat) => (
              <AnimatedStatItem
                key={`${segment}-${stat.id}`}
                target={stat.target}
                prefix={stat.prefix}
                suffix={stat.suffix}
                formatThousands={stat.formatThousands}
                label={stat.label}
                startAnimation={animateStats}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
