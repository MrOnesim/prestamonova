import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT, NOVA_TESTIMONIALS } from '../data/loanData';
import { WhatsappIcon } from '../components/LoanApplicationModal';

interface OpinionesPageProps {
  onOpenApply: () => void;
}

export const OpinionesPage: React.FC<OpinionesPageProps> = ({ onOpenApply }) => {
  const extendedReviews = [
    ...NOVA_TESTIMONIALS,
    {
      id: 'david',
      name: 'David Moreno',
      city: 'Sevilla',
      initials: 'DM',
      rating: 5,
      quote:
        'Necesitaba liquidez rápida para adquirir equipamiento para mi taller. La atención por WhatsApp fue impecable y resolvieron todo en menos de 24 horas.',
    },
    {
      id: 'laura',
      name: 'Laura Soler',
      city: 'Zaragoza',
      initials: 'LS',
      rating: 5,
      quote:
        'Pude agrupar varios microcréditos caros en una sola mensualidad fija mucho más baja. El ahorro mensual se nota desde el primer día.',
    },
    {
      id: 'pablo',
      name: 'Pablo Herrero',
      city: 'Málaga',
      initials: 'PH',
      rating: 5,
      quote:
        'Totalmente transparente, sin sorpresas ni comisiones raras. El cuadro de amortización que vi en el simulador coincidía al céntimo con el contrato.',
    },
  ];

  return (
    <div className="space-y-0">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#040D1A] via-[#0A1E35] to-[#0E2A45] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-sky-200/80 mb-4">
            <Link to="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Opiniones</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/30 px-3.5 py-1 text-xs font-bold text-amber-200">
              Experiencias Reales
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Opiniones y Experiencias de Nuestros Clientes
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Descubre los testimonios de particulares y empresarios que han confiado en
              Prestamo Nova para financiar sus proyectos en toda España.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extendedReviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  {/* Stars */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 italic">
                    "{rev.quote}"
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-display text-sm font-bold text-white">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-[#0A2540]">
                        {rev.name}
                      </div>
                      <div className="text-xs text-slate-500">{rev.city}</div>
                    </div>
                  </div>

                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Verificado</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Feedback Form CTA */}
          <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 text-center max-w-2xl mx-auto space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700 mx-auto">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#0A2540]">
              ¿Tienes alguna duda sobre nuestros préstamos?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Ponte en contacto con nuestro equipo de atención y resolveremos tus
              preguntas al instante.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={onOpenApply}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-xs font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>Solicitar Préstamo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-xs font-extrabold text-[#07192B] hover:bg-[#20bd5a] transition-colors"
              >
                <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                <span>Hablar por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OpinionesPage;
