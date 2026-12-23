import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PrestamoNovaLogo } from './Navbar';

interface OfficialCardsShowcaseProps {
  onOpenApply: () => void;
}

interface OfficialCardData {
  id: number;
  number: number;
  text: string;
  image: string;
  badgeBg: string; // 'green' | 'teal'
}

const OFFICIAL_CARDS: OfficialCardData[] = [
  {
    id: 1,
    number: 1,
    text: 'Financiación simple rápida y 100 % transparente.',
    image: '/images/cards/card-1-euro-hand.jpg',
    badgeBg: 'bg-[#009B5A]',
  },
  {
    id: 2,
    number: 2,
    text: 'Obtén tus fondos con confianza sin costes ocultos.',
    image: '/images/cards/card-2-euro-fan.jpg',
    badgeBg: 'bg-[#0A2E4C]',
  },
  {
    id: 3,
    number: 3,
    text: 'Tu proyecto financiado rápido bien y sin sorpresas.',
    image: '/images/cards/card-3-euro-business.jpg',
    badgeBg: 'bg-[#0A2E4C]',
  },
  {
    id: 4,
    number: 4,
    text: 'Soluciones fiables sin papeleo innecesario.',
    image: '/images/cards/card-3-euro-business.jpg',
    badgeBg: 'bg-[#0A2E4C]',
  },
  {
    id: 5,
    number: 5,
    text: 'La financiación que necesitas cuando la necesitas.',
    image: '/images/cards/card-5-euro-hands.jpg',
    badgeBg: 'bg-[#0A2E4C]',
  },
];

export const OfficialCardsShowcase: React.FC<OfficialCardsShowcaseProps> = ({
  onOpenApply,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => {
    setActiveIdx((curr) => (curr === 0 ? OFFICIAL_CARDS.length - 1 : curr - 1));
  };

  const next = () => {
    setActiveIdx((curr) => (curr === OFFICIAL_CARDS.length - 1 ? 0 : curr + 1));
  };

  return (
    <section className="bg-slate-100/70 py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-200">
            Valores y Compromiso Prestamo Nova
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0A2540] sm:text-4xl">
            Financiación a tu medida con total transparencia
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Diseñado para ofrecerte agilidad, claridad absoluta en cada paso y fondos
            directos para tus proyectos personales y profesionales.
          </p>
        </div>

        {/* Desktop Grid (Showcase of all cards) */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-5 gap-4">
          {OFFICIAL_CARDS.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image with brand overlay */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={card.image}
                  alt={card.text}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Official logo top-left */}
                <div className="absolute top-2.5 left-2.5 rounded-lg bg-white/95 px-2 py-1 shadow-sm backdrop-blur-xs">
                  <PrestamoNovaLogo size="sm" />
                </div>
              </div>

              {/* Card Badge and Text Content matching real brand cards */}
              <div className="relative p-4 flex flex-col justify-between flex-1 bg-white">
                {/* Number Circle Badge */}
                <div className="relative -mt-8 mb-2 flex items-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#009B5A] bg-white font-display text-lg font-extrabold text-[#0A2540] shadow-md">
                    {card.number}
                  </span>
                </div>

                {/* Text Bubble Banner matching Prestamo Nova graphics */}
                <div
                  className={`rounded-xl p-3.5 text-white ${card.badgeBg} shadow-sm`}
                >
                  <p className="font-display text-xs sm:text-sm font-bold leading-snug">
                    {card.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet / Mobile Interactive Carousel */}
        <div className="mt-8 lg:hidden">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200">
            <div className="relative h-56 w-full overflow-hidden bg-slate-100">
              <img
                src={OFFICIAL_CARDS[activeIdx].image}
                alt={OFFICIAL_CARDS[activeIdx].text}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-xs">
                <PrestamoNovaLogo size="sm" />
              </div>
            </div>

            <div className="p-5">
              <div className="relative -mt-10 mb-3 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#009B5A] bg-white font-display text-xl font-extrabold text-[#0A2540] shadow-md">
                  {OFFICIAL_CARDS[activeIdx].number}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                    aria-label="Siguiente"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                className={`rounded-xl p-4 text-white ${OFFICIAL_CARDS[activeIdx].badgeBg}`}
              >
                <p className="font-display text-base font-bold leading-snug">
                  {OFFICIAL_CARDS[activeIdx].text}
                </p>
              </div>

              {/* Dots */}
              <div className="mt-4 flex justify-center gap-1.5">
                {OFFICIAL_CARDS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      activeIdx === i ? 'w-6 bg-blue-700' : 'w-2 bg-slate-300'
                    }`}
                    aria-label={`Ir a tarjeta ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onOpenApply}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/25 transition-all hover:bg-blue-800 cursor-pointer"
          >
            <span>Solicitar mi préstamo ahora</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
