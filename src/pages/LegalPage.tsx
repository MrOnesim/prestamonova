import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, FileText } from 'lucide-react';
import { CONTACT } from '../data/loanData';

export const LegalPage: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  let activeDoc: 'aviso' | 'privacidad' | 'terminos' | 'cookies' = 'aviso';
  if (path.includes('privacidad')) activeDoc = 'privacidad';
  else if (path.includes('terminos')) activeDoc = 'terminos';
  else if (path.includes('cookies')) activeDoc = 'cookies';

  const docContent = {
    aviso: {
      title: 'Aviso Legal',
      subtitle: 'Identificación del titular exigida por la LSSI-CE (Ley 34/2002)',
      paragraphs: [
        `Titular del sitio web: Prestamo Nova. Correo electrónico de contacto: ${CONTACT.email} · Teléfono: ${CONTACT.phone}.`,
        'Datos identificativos pendientes de completar: razón social, NIF, domicilio social y datos registrales.',
        'Objeto del portal: Prestamo Nova facilita información, simulación y tramitación online de préstamos personales (de 1.000 € a 50.000 €) y de financiación empresarial para autónomos, pymes y sociedades (de 25.000 € a 1.500.000 €), dirigidos a mayores de edad y a empresas con actividad en España.',
        'Propiedad intelectual: Todos los contenidos, calculadoras financieras, textos, marcas y diseños gráficos presentes en Prestamo Nova están protegidos por la legislación española y europea vigente.',
      ],
    },
    privacidad: {
      title: 'Política de Privacidad (RGPD)',
      subtitle: 'Reglamento (UE) 2016/679 y LOPDGDD 3/2018',
      paragraphs: [
        'Responsable del tratamiento: Prestamo Nova tratará tus datos personales con la máxima confidencialidad y únicamente con la finalidad de gestionar tu simulación, evaluar tu capacidad crediticia y tramitar tu solicitud de financiación.',
        'Seguridad técnica: Todas las comunicaciones entre tu navegador y nuestros servidores se realizan bajo cifrado TLS 1.3 / SSL de 256 bits. Nunca solicitamos claves de firma bancaria ni pagos por adelantado.',
        `Derechos del interesado: Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${CONTACT.email}.`,
      ],
    },
    terminos: {
      title: 'Condiciones Generales e Información Precontractual (INE)',
      subtitle: 'Ley 16/2011, de 24 de junio, de Contratos de Crédito al Consumo',
      paragraphs: [
        'Importes y plazos: Línea Personal, de 1.000 € a 50.000 € en cuotas mensuales constantes de 12 a 84 meses (TIN fijo desde 5,10% hasta 13,90% y TAE hasta 14,95%). Línea Empresa y Profesionales: de 25.000 € a 1.500.000 €, con plazos de 12 a 120 meses, TIN preferente desde 3,65% hasta 9,50%, TAE hasta 11,20% y carencia inicial opcional de hasta 6 meses.',
        'Sin letra pequeña ni costes ocultos: Comisión de estudio: 0,00 %. Comisión de apertura: 0,00 %. Cancelación anticipada total o parcial: sin penalizaciones (0,00 %), conforme a nuestras condiciones transparentes al consumidor.',
        'Derecho de desistimiento: Conforme al artículo 28 de la Ley 16/2011, dispones de un plazo de 14 días naturales desde la firma del contrato para desistir del préstamo sin necesidad de indicar los motivos y sin penalización alguna.',
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      subtitle: 'Transparencia sobre almacenamiento técnico y local',
      paragraphs: [
        'Cookies técnicas estrictamente necesarias: Este sitio web utiliza almacenamiento local técnico (localStorage) en tu propio dispositivo para conservar temporalmente los números de expediente de las solicitudes que decidas enviar durante tu sesión.',
        'Sin rastreo publicitario invasivo: No cedemos perfiles de navegación a redes publicitarias de terceros. Puedes borrar en cualquier momento los datos locales desde la configuración de tu navegador.',
      ],
    },
  };

  const current = docContent[activeDoc];

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-blue-700 transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{current.title}</span>
        </nav>

        {/* Tab links between legal documents */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          <Link
            to="/aviso-legal"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeDoc === 'aviso'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Aviso Legal
          </Link>
          <Link
            to="/politica-privacidad"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeDoc === 'privacidad'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Política de Privacidad
          </Link>
          <Link
            to="/terminos-condiciones"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeDoc === 'terminos'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Condiciones e INE
          </Link>
          <Link
            to="/politica-cookies"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeDoc === 'cookies'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Política de Cookies
          </Link>
        </div>

        {/* Card Document Body */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                {current.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {current.subtitle}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-600">
            {current.paragraphs.map((p, idx) => (
              <p key={idx} className="p-3.5 bg-slate-50/70 rounded-xl border border-slate-100">
                {p}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>Prestamo Nova · Transparencia y cumplimiento normativo</span>
            </span>
            <Link to="/" className="text-blue-700 font-bold hover:underline">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
