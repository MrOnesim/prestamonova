import React, { useState } from 'react';
import {
  Star,
  ChevronDown,
  ArrowRight,
  Phone,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT, NOVA_TESTIMONIALS, NOVA_FAQS } from '../data/loanData';
import { PrestamoNovaLogo } from './Navbar';
import { WhatsappIcon } from './LoanApplicationModal';

export type LegalDocType = 'aviso' | 'privacidad' | 'terminos' | 'cookies';

interface TestimonialsFaqContactProps {
  onOpenApply: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export const TestimonialsFaqContact: React.FC<TestimonialsFaqContactProps> = ({
  onOpenApply,
  onOpenLegal,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactTopic, setContactTopic] = useState('Información sobre préstamo personal');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactWaUrl, setContactWaUrl] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    const waLines = [
      `*NUEVA CONSULTA - PRESTAMO NOVA*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Nombre:* ${contactName.trim()}`,
      `✉️ *Email:* ${contactEmail.trim()}`,
      ...(contactPhone.trim() ? [`📞 *Teléfono:* ${contactPhone.trim()}`] : []),
      `📌 *Motivo:* ${contactTopic}`,
      ``,
      `💬 *Consulta:*`,
      contactMessage.trim(),
      `━━━━━━━━━━━━━━━━━━━━`,
      `_Enviado desde el sitio web prestamonova.com_`,
    ];

    const waUrl = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(waLines.join('\n'))}`;
    setContactWaUrl(waUrl);

    try {
      window.open(waUrl, '_blank');
    } catch {
      window.location.href = waUrl;
    }
    setContactSent(true);
  };

  return (
    <>
      {/* Testimonials Section */}
      <section id="opiniones" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>Opiniones de clientes</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#040D1A] sm:text-4xl">
              Miles de clientes satisfechos confían en nosotros
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Conoce la experiencia real de quienes ya han financiado sus proyectos con
              Prestamo Nova.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NOVA_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-base leading-relaxed text-slate-700">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-display text-sm font-bold text-white">
                      {item.initials}
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-[#040D1A]">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">{item.city}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Preguntas Frecuentes
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#040D1A] sm:text-4xl">
              Resolvemos tus dudas más comunes
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Transparencia total antes, durante y después de contratar tu préstamo personal.
            </p>
          </div>

          <div className="mt-10 space-y-3.5">
            {NOVA_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-blue-300 bg-blue-50/30'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#040D1A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-blue-700 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-slate-600 animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Banner (Verbatim from prestamonova.com) */}
      <section className="px-4 py-6 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#040D1A] via-[#0A1E35] to-blue-800 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <h2 className="font-display text-2xl font-extrabold sm:text-4xl">
            ¿Listo para impulsar tu próximo proyecto?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-slate-200">
            Completa el formulario en menos de 5 minutos y recibe una respuesta en 24 horas
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onOpenApply}
              className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-8 py-4 text-base font-bold text-[#07192B] shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>Solicitar Préstamo Ahora</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-300">
            Estudio gratuito y sin compromiso
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 border-t border-slate-200/60 mt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                  Atención al Cliente
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-[#040D1A]">
                  ¿Tienes alguna consulta? Estamos aquí para ayudarte
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  Nuestro equipo de asesores financieros en España te acompaña antes y
                  durante toda la vida de tu préstamo.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Teléfono
                    </div>
                    <a
                      href={CONTACT.phoneHref}
                      className="font-display text-lg font-bold text-[#040D1A] hover:text-blue-700"
                    >
                      {CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Correo Electrónico
                    </div>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="font-display text-base font-bold text-[#040D1A] hover:text-blue-700"
                    >
                      {CONTACT.email}
                    </a>
                    <p className="text-xs text-slate-500">Respuesta en menos de 24h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                {contactSent ? (
                  <div className="py-10 text-center space-y-4 animate-fade-in">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366]">
                      <WhatsappIcon className="h-8 w-8 text-[#25D366]" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#040D1A]">
                      ¡Tu consulta se ha enviado a WhatsApp!
                    </h3>
                    <p className="mx-auto max-w-md text-sm text-slate-600">
                      Tu mensaje ha sido formateado para nuestro asesor en WhatsApp ({CONTACT.phone}).
                      Pulsa el botón para abrir o continuar la conversación:
                    </p>
                    <div className="pt-1 flex flex-col sm:flex-row justify-center gap-3">
                      <a
                        href={contactWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] transition-colors"
                      >
                        <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                        <span>Abrir conversación en WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSent(false);
                          setContactName('');
                          setContactEmail('');
                          setContactPhone('');
                          setContactMessage('');
                        }}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <h3 className="font-display text-xl font-bold text-[#040D1A]">
                      Envíanos un mensaje directo
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Ej. Laura Gómez"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Correo electrónico *
                        </label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="tu@email.com"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Teléfono de contacto
                        </label>
                        <input
                          type="tel"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+34 600 000 000"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Motivo de la consulta
                        </label>
                        <select
                          value={contactTopic}
                          onChange={(e) => setContactTopic(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        >
                          <option>Información sobre préstamo personal</option>
                          <option>Financiación empresarial (hasta 1.500.000 €)</option>
                          <option>Estado de mi solicitud en curso</option>
                          <option>Reunificación de deudas</option>
                          <option>Cancelación anticipada o cuotas</option>
                          <option>Otra consulta</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Tu consulta *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" />
                        Tus datos se tratan conforme al RGPD europeo.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] transition-colors cursor-pointer"
                      >
                        <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                        <span>Enviar Consulta por WhatsApp</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#040D1A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-10 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <PrestamoNovaLogo darkText={false} />
              <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                Solicita tu préstamo personal o la financiación de tu empresa con Prestamo
                Nova. Proceso rápido, condiciones competitivas y respuesta en 24 horas.
                Préstamos personales de 1.000€ a 50.000€ y línea Empresa de hasta
                1.500.000€, 100% online en toda España.
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-emerald-400 ring-1 ring-white/10">
                <ShieldCheck className="h-4 w-4" />
                <span>Transacciones confidenciales con cifrado TLS 1.3</span>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Préstamos
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#servicios" className="hover:text-white transition-colors">
                    Préstamo Personal (1.000€ – 50.000€)
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-white transition-colors">
                    Préstamo Reforma de Vivienda
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-white transition-colors">
                    Reunificación de Deudas
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-white transition-colors">
                    Financiación de Vehículos
                  </a>
                </li>
                <li>
                  <a href="#simulador" className="hover:text-white transition-colors">
                    Calculadora de Cuotas
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Navegación
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#ventajas" className="hover:text-white transition-colors">
                    Ventajas
                  </a>
                </li>
                <li>
                  <a href="#opiniones" className="hover:text-white transition-colors">
                    Opiniones Clientes
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Preguntas Frecuentes
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="hover:text-white transition-colors">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Información Legal
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('aviso')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Aviso Legal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacidad')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Política de Privacidad (RGPD)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terminos')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Condiciones Generales e INE
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('cookies')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Política de Cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Mandatory Regulatory Credit Transparency Disclosure */}
          <div className="mt-8 space-y-3 text-xs leading-relaxed text-slate-400">
            <p>
              <strong className="text-slate-300">Información transparente conforme a la Ley 16/2011 de Contratos de Crédito al Consumo:</strong>{' '}
              Prestamo Nova ofrece préstamos personales de 1.000 € a 50.000 €, con plazos de
              devolución de 12 a 120 meses, TIN fijo de 5,10% y TAE según la oferta definitiva.
              14,95%. La línea Empresa y Profesionales financia de 25.000 € a 1.500.000 €, con
              plazos de 12 a 240 meses, TIN preferente desde 4,65% hasta 9%, TAE hasta
              11,20% y carencia inicial opcional de hasta 6 meses. Las condiciones finales se
              determinan en función del importe, el plazo y el análisis de solvencia. Comisión
              de apertura: 0,00 €. Cancelación anticipada total o parcial: 0,00 %.
            </p>
            <p>
              <strong className="text-slate-300">Ejemplo representativo (línea personal):</strong>{' '}
              Para un importe solicitado de 10.000 € a devolver en 48 cuotas mensuales iguales
              con un TIN fijo del 5,10% (TAE 5,22%), la cuota mensual será de 230,74 € y el
              importe total adeudado por el consumidor será de 11.075,52 €. La concesión está
              sujeta al estudio previo de capacidad de pago y a la información precontractual
              normalizada europea (INE).
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-500 border-t border-white/5">
              <span>
                © {new Date().getFullYear()} Prestamo Nova. Todos los derechos reservados.
              </span>
              <span>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">
                  {CONTACT.email}
                </a>{' '}
                ·{' '}
                <a href={CONTACT.phoneHref} className="hover:text-white transition-colors">
                  {CONTACT.phone}
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
