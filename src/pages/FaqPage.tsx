import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { CONTACT } from '../data/loanData';
import { WhatsappIcon } from '../components/LoanApplicationModal';

interface FaqPageProps {
  onOpenApply: () => void;
}

interface FaqItem {
  id: string;
  category: 'general' | 'personal' | 'empresa' | 'pagos';
  categoryLabel: string;
  question: string;
  answer: string;
}

const ALL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    categoryLabel: 'General',
    question: '¿Cuánto tiempo tarda la aprobación del préstamo?',
    answer:
      'Normalmente recibes una respuesta de principio en menos de 24 horas laborables. Una vez aprobado el estudio y firmado el contrato digitalmente, la transferencia puede estar en tu cuenta en un plazo de 24 a 48 horas.',
  },
  {
    id: 'faq-2',
    category: 'personal',
    categoryLabel: 'Particulares',
    question: '¿Necesito un aval para solicitar un préstamo personal?',
    answer:
      'No, para la línea particular no necesitas presentar aval ni hipotecar ningún bien. Evaluamos tu capacidad de pago basándonos directamente en tus ingresos estables y tu situación laboral actual.',
  },
  {
    id: 'faq-3',
    category: 'general',
    categoryLabel: 'Requisitos',
    question: '¿Qué documentación necesito presentar?',
    answer:
      'Solo necesitas tu DNI o NIE en vigor y comprobar tu situación laboral (nómina, pensión o justificante de ingresos). Para empresas se solicitan cuentas anuales o declaración de la renta. El proceso es 100% online y sencillo.',
  },
  {
    id: 'faq-4',
    category: 'pagos',
    categoryLabel: 'Pagos',
    question: '¿Puedo cancelar o amortizar el préstamo anticipadamente?',
    answer:
      'Sí, puedes amortizar anticipadamente de forma total o parcial sin ninguna penalización económica (0,00% de coste por cancelación anticipada). Te entregamos la información transparente en tu contrato.',
  },
  {
    id: 'faq-5',
    category: 'pagos',
    categoryLabel: 'Pagos',
    question: '¿Qué ocurre si tengo dificultades para pagar una cuota?',
    answer:
      'Te aconsejamos contactar con nosotros lo antes posible a través de WhatsApp o e-mail. Buscaremos una solución adaptada a tu situación, como una flexibilización de fechas o reajuste de cuota, para ayudarte a cumplir con tus pagos.',
  },
  {
    id: 'faq-6',
    category: 'general',
    categoryLabel: 'General',
    question: '¿Tengo que cambiar de banco o contratar seguros vinculados?',
    answer:
      'No. Con Prestamo Nova recibes el importe directamente en tu cuenta bancaria habitual en España (IBAN ES) y no exigimos contratar pólizas de seguro vinculadas ni domiciliar recibos.',
  },
  {
    id: 'faq-7',
    category: 'empresa',
    categoryLabel: 'Empresas',
    question: '¿Qué importe máximo puedo solicitar para mi empresa o actividad como autónomo?',
    answer:
      'La línea Empresa y Profesionales permite financiar hasta 1.500.000 € para autónomos, pymes y sociedades, con plazos de 12 a 240 meses, tipo preferente desde 4,65% TIN y carencia de hasta 6 meses.',
  },
  {
    id: 'faq-8',
    category: 'empresa',
    categoryLabel: 'Empresas',
    question: '¿En qué consiste la carencia inicial de hasta 6 meses para empresas?',
    answer:
      'Durante los primeros 6 meses puedes optar por abonar únicamente los intereses o posponer la amortización de capital, adaptando el calendario al flujo de caja y al periodo de puesta en marcha de tu inversión.',
  },
  {
    id: 'faq-9',
    category: 'general',
    categoryLabel: 'General',
    question: '¿Mis datos personales están protegidos?',
    answer:
      'Absolutamente. Cumplimos rigurosamente con el Reglamento General de Protección de Datos (RGPD UE 2016/679) y la Ley Orgánica 3/2018 (LOPDGDD). Tus datos se transmiten mediante canal cifrado SSL / TLS 1.3.',
  },
];

export const FaqPage: React.FC<FaqPageProps> = ({ onOpenApply }) => {
  const [activeCategory, setActiveCategory] = useState<string>('todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const filteredFaqs = ALL_FAQS.filter((f) => {
    const matchesCategory =
      activeCategory === 'todas' || f.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <span className="text-white font-semibold">Preguntas Frecuentes</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-blue-500/20 border border-sky-400/30 px-3.5 py-1 text-xs font-bold text-sky-200">
              Centro de Ayuda y FAQ
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Preguntas Frecuentes
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Resolvemos tus dudas sobre requisitos, plazos, tipos de interés y condiciones
              con total transparencia y sin letra pequeña.
            </p>

            {/* Search Input */}
            <div className="pt-2 max-w-xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar en preguntas frecuentes (ej. aval, plazo, cuota...)"
                  className="w-full rounded-2xl bg-white/10 border border-white/20 py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-slate-300 focus:bg-white focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main FAQ Content */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'todas', label: 'Todas las preguntas' },
              { id: 'general', label: 'General y Proceso' },
              { id: 'personal', label: 'Préstamo Personal' },
              { id: 'empresa', label: 'Línea Empresa (1,5M €)' },
              { id: 'pagos', label: 'Pagos y Cancelación' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-3">
                <HelpCircle className="h-8 w-8 text-slate-400 mx-auto" />
                <p className="text-sm text-slate-600">
                  No se encontraron preguntas para "<strong>{searchQuery}</strong>".
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('todas');
                  }}
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  Restablecer búsqueda
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-2xl border transition-colors bg-white ${
                      isOpen ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[#0A2540]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-blue-700 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Contact support box */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0A2540]">
                  ¿No encuentras la respuesta que buscas?
                </h3>
                <p className="text-xs text-slate-600">
                  Nuestro equipo en WhatsApp responde tus dudas de inmediato.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-extrabold text-[#07192B] hover:bg-[#20bd5a] transition-colors"
              >
                <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                <span>Preguntar en WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onOpenApply}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-5 py-3 text-xs font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>Solicitar</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqPage;
