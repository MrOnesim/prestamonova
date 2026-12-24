import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT } from '../data/loanData';
import { WhatsappIcon } from '../components/LoanApplicationModal';

export const ContactoPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Información sobre préstamo personal');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sentUrl, setSentUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const lines = [
      `*NUEVA CONSULTA - PRESTAMO NOVA*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Nombre:* ${name.trim()}`,
      `✉️ *Email:* ${email.trim()}`,
      ...(phone.trim() ? [`📞 *Teléfono:* ${phone.trim()}`] : []),
      `📌 *Motivo:* ${topic}`,
      ``,
      `💬 *Consulta:*`,
      message.trim(),
      `━━━━━━━━━━━━━━━━━━━━`,
      `_Enviado desde la página de contacto de prestamonova.com_`,
    ];

    const waUrl = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
    setSentUrl(waUrl);

    try {
      window.open(waUrl, '_blank');
    } catch {
      window.location.href = waUrl;
    }
    setSent(true);
  };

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
            <span className="text-white font-semibold">Contacto</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-emerald-400/20 border border-emerald-300/30 px-3.5 py-1 text-xs font-bold text-emerald-200">
              Atención Directa
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Contacto y Atención al Cliente
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Estamos a tu disposición para orientarte sobre la viabilidad de tu
              préstamo personal o corporativo. Escríbenos directamente por WhatsApp o
              correo electrónico.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              {/* WhatsApp VIP Card */}
              <div className="rounded-2xl border-2 border-[#25D366]/40 bg-white p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#25D366]">
                    <WhatsappIcon className="h-7 w-7 text-[#25D366]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Canal Prioritario
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0A2540]">
                      WhatsApp Oficial
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Chatea en tiempo real con un asesor financiero. Respuesta inmediata
                  durante el horario comercial.
                </p>

                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-extrabold text-[#07192B] shadow-sm hover:bg-[#20bd5a] transition-colors"
                >
                  <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                  <span>Abrir conversación en WhatsApp</span>
                </a>
              </div>

              {/* Telephone Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Teléfono directo
                  </span>
                  <div className="mt-1">
                    <a
                      href={CONTACT.phoneHref}
                      className="font-display text-lg font-bold text-[#0A2540] hover:text-blue-700 transition-colors"
                    >
                      {CONTACT.phone}
                    </a>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Llamadas y WhatsApp en España
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Correo electrónico
                  </span>
                  <div className="mt-1">
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="font-display text-sm sm:text-base font-bold text-[#0A2540] hover:text-blue-700 transition-colors"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Respuesta garantizada en menos de 24 horas
                  </p>
                </div>
              </div>

              {/* Security badge */}
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Tratamiento confidencial de datos conforme al RGPD europeo</span>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                {sent ? (
                  <div className="py-8 text-center space-y-4 animate-fade-in">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366] mx-auto">
                      <WhatsappIcon className="h-9 w-9 text-[#25D366]" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0A2540]">
                      ¡Tu mensaje se ha preparado para WhatsApp!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Tu consulta ha sido formateada para nuestro asesor en{' '}
                      <strong>{CONTACT.phone}</strong>. Haz clic abajo para abrir o
                      continuar la conversación:
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                      <a
                        href={sentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-xs font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] transition-all"
                      >
                        <WhatsappIcon className="h-4 w-4 text-[#07192B]" />
                        <span>Abrir chat en WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setName('');
                          setEmail('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0A2540]">
                        Envíanos tu consulta directa
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Se enviará de forma estructurada a nuestro asesor por WhatsApp.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ej. Laura Gómez"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Correo electrónico *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="tu@email.com"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Teléfono de contacto
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+34 600 000 000"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Motivo de la consulta
                        </label>
                        <select
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                        >
                          <option>Información sobre préstamo personal</option>
                          <option>Financiación empresarial (hasta 1.500.000 €)</option>
                          <option>Reunificación de deudas</option>
                          <option>Cancelación anticipada o plazos</option>
                          <option>Otra consulta</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Tu consulta o mensaje *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Tus datos se tratan de forma confidencial.
                      </span>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-xs font-extrabold text-[#07192B] shadow-sm hover:bg-[#20bd5a] transition-colors cursor-pointer"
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
    </div>
  );
};

export default ContactoPage;
