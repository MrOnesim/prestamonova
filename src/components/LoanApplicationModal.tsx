import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  FileSearch,
  Upload,
  FileText,
  Trash2,
  Info,
  Users,
  Briefcase,
} from 'lucide-react';
import {
  CONTACT,
  FullLoanFormData,
  LoanApplicationRecord,
  LoanProfileId,
  LoanPurposeId,
  LoanSegment,
  SEGMENT_CONFIG,
  calculateLoanSummary,
  formatCurrencyES,
  formatIntegerES,
  formatPercentES,
  generateLoanWhatsappText,
  generateLoanWhatsappUrl,
  getEffectiveTin,
  getPurposeById,
  getPurposesForSegment,
} from '../data/loanData';
import { saveSubmission } from '../data/submissionsStore';
import { PURPOSE_ICONS } from './HeroSimulator';

/* ------------------- Compression des pièces jointes ------------------- */

// Les requêtes Vercel sont limitées à ~4,5 Mo : on garde une marge.
const MAX_DOC_DATAURL_CHARS = 3_400_000;

/**
 * Compresse une image côté client (redimensionnement + JPEG) pour que
 * les photos de téléphone puissent être envoyées avec la demande.
 */
async function compressImageFile(file: File): Promise<string> {
  const fallback = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve(event.target?.result as string);
    reader.onerror = () => reject(new Error('read error'));
    reader.readAsDataURL(file);
  });

  try {
    const bitmap = await createImageBitmap(file);
    const maxSide = 1920;
    let width = bitmap.width;
    let height = bitmap.height;
    const scale = Math.min(1, maxSide / Math.max(width, height));
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return fallback;

    let quality = 0.85;
    let dataUrl = fallback;
    for (let attempt = 0; attempt < 6; attempt++) {
      canvas.width = width;
      canvas.height = height;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(bitmap, 0, 0, width, height);
      dataUrl = canvas.toDataURL('image/jpeg', quality);
      if (dataUrl.length <= MAX_DOC_DATAURL_CHARS) break;
      // Réduit encore la taille et la qualité
      width = Math.max(1, Math.round(width * 0.8));
      height = Math.max(1, Math.round(height * 0.8));
      quality = Math.max(0.4, quality - 0.15);
    }
    if (typeof bitmap.close === 'function') bitmap.close();
    return dataUrl;
  } catch {
    return fallback;
  }
}

export const WhatsappIcon: React.FC<{ className?: string }> = ({
  className = 'h-5 w-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

interface LoanApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSegment: LoanSegment;
  initialProfileId: LoanProfileId;
  initialAmount: number;
  initialMonths: number;
  initialPurposeId: LoanPurposeId;
  onSuccessSave: (record: LoanApplicationRecord) => void;
  onOpenTracker: () => void;
}

type DocKey = 'idFront' | 'idBack' | 'incomeProof';

interface DocFile {
  name: string;
  dataUrl: string;
  type: string;
}

const STEP_LABELS = ['Tu préstamo', 'Tu identidad', 'Tu situación', 'Resumen'];

const EMPLOYMENT_OPTIONS = [
  'Empleado por cuenta ajena (indefinido)',
  'Empleado por cuenta ajena (temporal)',
  'Autónomo / profesional independiente',
  'Funcionario / empleado público',
  'Pensionista / jubilado',
  'Empresario / socio',
  'Estudiante',
  'Desempleado',
];

const HOUSING_OPTIONS = [
  'Vivienda en propiedad sin hipoteca',
  'Vivienda en propiedad con hipoteca',
  'Alquiler',
  'Vivienda familiar',
  'Otro',
];

const LEGAL_FORMS = [
  'Autónomo / empresario individual',
  'Sociedad Limitada (S.L.)',
  'Sociedad Anónima (S.A.)',
  'Sociedad Cooperativa',
  'Comunidad de bienes',
  'Startup / empresa en constitución',
  'Otra',
];

const SENIORITY_OPTIONS = [
  'Menos de 1 año',
  'Entre 1 y 3 años',
  'Entre 3 y 5 años',
  'Más de 5 años',
];

const COUNTRIES = [
  'España',
  'Portugal',
  'Francia',
  'Italia',
  'Alemania',
  'Países Bajos',
  'Bélgica',
  'Luxemburgo',
  'Suiza',
  'Reino Unido',
  'Estados Unidos',
  'México',
  'Colombia',
  'Argentina',
  'Chile',
  'Perú',
  'Ecuador',
  'Otro',
];

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15';
const labelClass = 'mb-1 block text-xs font-semibold text-slate-700';

export const LoanApplicationModal: React.FC<LoanApplicationModalProps> = ({
  isOpen,
  onClose,
  initialSegment,
  initialProfileId,
  initialAmount,
  initialMonths,
  initialPurposeId,
  onSuccessSave,
  onOpenTracker,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1 — Votre prêt
  const [segment, setSegment] = useState<LoanSegment>(initialSegment);
  const [profileId, setProfileId] = useState<LoanProfileId>(initialProfileId);
  const [purposeId, setPurposeId] = useState<LoanPurposeId>(initialPurposeId);
  const [amount, setAmount] = useState(initialAmount);
  const [months, setMonths] = useState(initialMonths);
  const [comments, setComments] = useState('');

  // Step 2 — Votre identité
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');
  const [country, setCountry] = useState('España');
  const [city, setCity] = useState('');
  const [companyName, setCompanyName] = useState('');

  // Step 3 — Votre situation
  const [income, setIncome] = useState<string>('');
  const [charges, setCharges] = useState<string>('0');
  const [employment, setEmployment] = useState(EMPLOYMENT_OPTIONS[0]);
  const [housing, setHousing] = useState(HOUSING_OPTIONS[0]);
  const [legalForm, setLegalForm] = useState(LEGAL_FORMS[0]);
  const [seniority, setSeniority] = useState(SENIORITY_OPTIONS[2]);
  const [annualTurnover, setAnnualTurnover] = useState<string>('');
  const [iban, setIban] = useState('');
  const [docs, setDocs] = useState<Record<DocKey, DocFile | null>>({
    idFront: null,
    idBack: null,
    incomeProof: null,
  });

  // Step 4 — Récapitulatif
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [acceptMarketing, setAcceptMarketing] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<LoanApplicationRecord | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState('');
  const [submittedWhatsappText, setSubmittedWhatsappText] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  // Avertissement si une pièce jointe n'a pas pu être enregistrée
  const [docWarning, setDocWarning] = useState(false);

  // Sync loan values with the simulator each time the modal opens
  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setSegment(initialSegment);
    setProfileId(initialProfileId);
    setPurposeId(initialPurposeId);
    setAmount(initialAmount);
    setMonths(initialMonths);
    setSubmittedRecord(null);
    setErrorMsg('');
    setDocWarning(false);
    setAcceptPrivacy(false);
    setAcceptMarketing(false);
    setComments('');
    setDocs({ idFront: null, idBack: null, incomeProof: null });
  }, [
    isOpen,
    initialSegment,
    initialProfileId,
    initialPurposeId,
    initialAmount,
    initialMonths,
  ]);

  if (!isOpen) return null;

  const config = SEGMENT_CONFIG[segment];
  const isBusiness = segment === 'empresa';
  const purposes = getPurposesForSegment(segment);
  const selectedPurpose = getPurposeById(purposeId, segment);
  const profiles = config.profiles;
  const activeProfile = profiles.find((p) => p.id === profileId) ?? profiles[0];
  const tin = getEffectiveTin(selectedPurpose, profileId);
  const calc = calculateLoanSummary(amount, months, tin);

  const monthlyIncome = Number(income) || 0;
  const monthlyCharges = Number(charges) || 0;
  const annualTurnoverNumber = Number(annualTurnover) || 0;

  const effortRatio =
    monthlyIncome > 0
      ? ((calc.monthlyPayment + monthlyCharges) / monthlyIncome) * 100
      : 0;

  const amountProgress =
    ((amount - config.minAmount) / (config.maxAmount - config.minAmount)) * 100;
  const monthProgress =
    ((months - config.minMonths) / (config.maxMonths - config.minMonths)) * 100;

  const switchSegment = (next: LoanSegment) => {
    if (next === segment) return;
    const nextConfig = SEGMENT_CONFIG[next];
    setSegment(next);
    setProfileId('estandar');
    setPurposeId(nextConfig.defaultPurposeId);
    setAmount(nextConfig.defaultAmount);
    setMonths(nextConfig.defaultMonths);
    setErrorMsg('');
  };

  const validateStep2 = () => {
    if (firstName.trim().length < 2) {
      setErrorMsg('Indica tu nombre.');
      return false;
    }
    if (lastName.trim().length < 2) {
      setErrorMsg('Indica tus apellidos.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Introduce un correo electrónico válido.');
      return false;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Introduce un teléfono móvil válido (al menos 9 dígitos).');
      return false;
    }
    if (!birth) {
      setErrorMsg('Indica tu fecha de nacimiento.');
      return false;
    }
    const birthDate = new Date(birth);
    if (Number.isNaN(birthDate.getTime())) {
      setErrorMsg('La fecha de nacimiento no es válida.');
      return false;
    }
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age -= 1;
    }
    if (age < 18) {
      setErrorMsg('Debes ser mayor de edad para solicitar esta financiación.');
      return false;
    }
    if (city.trim().length < 2) {
      setErrorMsg('Indica tu ciudad de residencia.');
      return false;
    }
    if (!country) {
      setErrorMsg('Selecciona tu país de residencia.');
      return false;
    }
    if (isBusiness && companyName.trim().length < 2) {
      setErrorMsg('Indica la razón social de tu empresa.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const validateStep3 = () => {
    if (monthlyIncome < 450) {
      setErrorMsg(
        isBusiness
          ? 'Indica los ingresos netos mensuales de tu negocio (mínimo 450 €).'
          : 'Indica tus ingresos netos mensuales (mínimo 450 €).'
      );
      return false;
    }
    if (isBusiness && annualTurnoverNumber <= 0) {
      setErrorMsg('Indica la facturación anual aproximada de tu empresa.');
      return false;
    }
    if (iban.trim() && iban.replace(/\s/g, '').length < 15) {
      setErrorMsg('El IBAN introducido no parece válido. Puedes dejarlo vacío.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleFile = (key: DocKey, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    void (async () => {
      try {
        // Les images sont compressées côté client : les photos de téléphone
        // (3-8 Mo) passent sous ~300 Ko sans perte perceptible.
        if (file.type.startsWith('image/') && file.type !== 'image/svg+xml') {
          const dataUrl = await compressImageFile(file);
          if (dataUrl.length > MAX_DOC_DATAURL_CHARS) {
            setErrorMsg(
              `Le fichier "${file.name}" est trop volumineux même après compression. Essaie avec une photo plus petite.`
            );
            return;
          }
          setDocs((prev) => ({
            ...prev,
            [key]: { name: file.name, dataUrl, type: 'image/jpeg' },
          }));
          return;
        }

        // Autres formats (PDF…) : lecture directe avec limite de taille
        if (file.size * 1.4 > MAX_DOC_DATAURL_CHARS) {
          setErrorMsg(
            `Le fichier "${file.name}" dépasse la taille maximale (~2,5 Mo). Merci d'utiliser un fichier plus léger.`
          );
          return;
        }
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => resolve(event.target?.result as string);
          reader.onerror = () => reject(new Error('read error'));
          reader.readAsDataURL(file);
        });
        setDocs((prev) => ({
          ...prev,
          [key]: { name: file.name, dataUrl, type: file.type },
        }));
      } catch {
        setErrorMsg("Impossible de lire le fichier. Réessaie avec un autre fichier.");
      }
    })();
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptPrivacy) {
      setErrorMsg(
        'Debes aceptar la política de privacidad para que podamos estudiar tu solicitud.'
      );
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    const employmentStatus = isBusiness ? legalForm : employment;

    const randomNum = Math.floor(10000 + Math.random() * 89999);
    const now = new Date();
    const timeStr = now.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const fullData: FullLoanFormData = {
      reference: `PN-2026-${randomNum}`,
      createdAt: now.toISOString(),
      segment,
      profileLabel: activeProfile.label,
      purposeLabel: selectedPurpose.label,
      amount,
      months,
      monthlyPayment: calc.monthlyPayment,
      tin,
      tae: calc.tae,
      totalPayment: calc.totalPayment,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      birth: birth.trim() || undefined,
      country,
      city: city.trim(),
      companyName: isBusiness ? companyName.trim() : undefined,
      employmentStatus,
      monthlyIncome,
      monthlyCharges: Number(charges) || 0,
      housing: !isBusiness ? housing : undefined,
      legalForm: isBusiness ? legalForm : undefined,
      seniority: isBusiness ? seniority : undefined,
      annualTurnover: isBusiness ? Number(annualTurnover) || undefined : undefined,
      iban: iban.trim() || undefined,
      comments: comments.trim() || undefined,
      docs: Object.values(docs).some(Boolean) ? docs : undefined,
    };

    const waText = generateLoanWhatsappText(fullData);
    const waUrl = generateLoanWhatsappUrl(fullData);

    setSubmittedWhatsappText(waText);
    setSubmittedWhatsappUrl(waUrl);

    // Registra la solicitud en la base de datos (Neon) para que el panel
    // administrativo pueda revisarla. No bloquea el envío por WhatsApp.
    void saveSubmission(fullData)
      .then((res) => {
        if (res.failedDocuments.length > 0) {
          setDocWarning(true);
        }
      })
      .catch(() => {
        // Un fallo de red no debe bloquear el envío por WhatsApp
      });

    // Automatically trigger WhatsApp opening
    try {
      window.open(waUrl, '_blank');
    } catch {
      // Pop-up handled by button on confirmation
    }

    setTimeout(() => {
      const record: LoanApplicationRecord = {
        reference: fullData.reference,
        createdAt: fullData.createdAt,
        segment,
        profileLabel: activeProfile.label,
        purposeLabel: selectedPurpose.label,
        amount,
        months,
        monthlyPayment: calc.monthlyPayment,
        tin,
        tae: calc.tae,
        applicantName: `${firstName.trim()} ${lastName.trim()}`,
        companyName: isBusiness ? companyName.trim() : undefined,
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        country,
        employmentStatus,
        monthlyIncome,
        comments: comments.trim() || undefined,
        status: effortRatio <= 40 ? 'preaprobado' : 'en_estudio',
      };

      setIsSubmitting(false);
      setSubmittedRecord(record);
      onSuccessSave(record);
    }, 650);
  };

  const resetAndClose = () => {
    setSubmittedRecord(null);
    setSubmittedWhatsappUrl('');
    setSubmittedWhatsappText('');
    setStep(1);
    setErrorMsg('');
    setDocWarning(false);
    onClose();
  };

  const handleCopyRef = () => {
    if (!submittedRecord) return;
    navigator.clipboard?.writeText(submittedRecord.reference);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleCopyFullMessage = () => {
    if (!submittedWhatsappText) return;
    navigator.clipboard?.writeText(submittedWhatsappText);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2500);
  };

  const docSlots: { key: DocKey; label: string }[] = [
    {
      key: 'idFront',
      label: isBusiness
        ? 'DNI/NIE del representante (anverso)'
        : 'Documento de identidad (anverso)',
    },
    {
      key: 'idBack',
      label: isBusiness
        ? 'DNI/NIE del representante (reverso)'
        : 'Documento de identidad (reverso)',
    },
    {
      key: 'incomeProof',
      label: isBusiness
        ? 'Última declaración o cuentas anuales'
        : 'Justificante de ingresos',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#040D1A] px-5 py-4 text-white sm:px-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Solicitud segura · Cifrado SSL 256-bit</span>
            </div>
            <h3 className="mt-0.5 font-display text-lg font-bold">
              {submittedRecord
                ? 'Solicitud registrada con éxito'
                : 'Solicitar préstamo — Prestamo Nova'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Cerrar ventana"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step progress */}
        {!submittedRecord && (
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 sm:px-7">
            <div className="grid grid-cols-4 gap-2">
              {STEP_LABELS.map((label, idx) => {
                const num = (idx + 1) as 1 | 2 | 3 | 4;
                const active = step === num;
                const done = step > num;
                return (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : active
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : num}
                    </span>
                    <span
                      className={`hidden truncate text-xs font-semibold sm:inline ${
                        active
                          ? 'text-blue-700'
                          : done
                          ? 'text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="max-h-[78vh] overflow-y-auto p-5 sm:p-7">
          {submittedRecord ? (
            <div className="space-y-6 py-2 text-center animate-fade-in">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div className="space-y-2">
                <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                  {submittedRecord.status === 'preaprobado'
                    ? 'Pre-evaluación inicial favorable'
                    : 'Solicitud en estudio prioritario'}
                </span>
                <h4 className="font-display text-2xl font-extrabold text-[#040D1A]">
                  ¡Gracias, {submittedRecord.applicantName.split(' ')[0]}!
                </h4>
                <p className="mx-auto max-w-md text-sm text-slate-600">
                  Hemos recibido tu solicitud de{' '}
                  <strong>{formatCurrencyES(submittedRecord.amount, 0)}</strong> para{' '}
                  <strong>{submittedRecord.purposeLabel}</strong>. Nuestro equipo te
                  enviará la respuesta a <strong>{submittedRecord.email}</strong> en menos
                  de <strong>24 horas</strong>.
                </p>
              </div>

              {docWarning && (
                <div className="mx-auto max-w-md rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-left text-xs leading-relaxed text-amber-900">
                  <strong>⚠️ Atención:</strong> alguna(s) de tus piezas adjuntas no ha
                  podido guardarse automáticamente. Por favor, envíala(s) también por
                  WhatsApp o e-mail para que podamos estudiar tu expediente sin demora.
                </div>
              )}

              <div className="mx-auto max-w-md rounded-2xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Número de expediente Prestamo Nova
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-3">
                  <span className="font-display tabular-nums text-2xl font-extrabold text-blue-800">
                    {submittedRecord.reference}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 cursor-pointer"
                  >
                    {copiedRef ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mx-auto max-w-md space-y-1.5 rounded-xl bg-slate-50 p-4 text-left text-xs text-slate-600 ring-1 ring-slate-200/80">
                <div className="flex justify-between gap-3">
                  <span>Línea de financiación:</span>
                  <strong className="text-slate-900">
                    {submittedRecord.segment === 'empresa'
                      ? 'Préstamo Empresa'
                      : 'Préstamo Personal'}{' '}
                    · {submittedRecord.profileLabel}
                  </strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Importe y plazo:</span>
                  <strong className="tabular-nums text-slate-900">
                    {formatCurrencyES(submittedRecord.amount, 0)} ·{' '}
                    {submittedRecord.months} meses
                  </strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Cuota mensual estimada:</span>
                  <strong className="tabular-nums text-slate-900">
                    {formatCurrencyES(submittedRecord.monthlyPayment)}/mes
                  </strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Tipo orientativo:</span>
                  <strong className="tabular-nums text-slate-900">
                    TIN {formatPercentES(submittedRecord.tin)} (TAE{' '}
                    {formatPercentES(submittedRecord.tae)})
                  </strong>
                </div>
              </div>

              {/* WhatsApp Transmission Card */}
              <div className="mx-auto max-w-md rounded-2xl border-2 border-[#25D366]/40 bg-emerald-50/80 p-5 space-y-3">
                <div className="flex items-center justify-center gap-2 text-sm font-extrabold text-[#0D632F]">
                  <WhatsappIcon className="h-5 w-5 text-[#25D366]" />
                  <span>Enviado a WhatsApp ({CONTACT.phone})</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Todos los datos de tu formulario han sido redactados y enviados a nuestro
                  asesor en WhatsApp. Pulsa el botón para abrir o continuar la conversación:
                </p>

                <a
                  href={submittedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] transition-all"
                >
                  <WhatsappIcon className="h-5 w-5 text-[#07192B]" />
                  <span>Abrir solicitud en WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyFullMessage}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>¡Texto de la solicitud copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar datos completos de la solicitud</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onOpenTracker();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-bold text-blue-800 hover:bg-blue-100 cursor-pointer"
                >
                  <FileSearch className="h-4 w-4" />
                  <span>Ver seguimiento de mi solicitud</span>
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="inline-flex items-center justify-center rounded-xl bg-[#040D1A] px-6 py-3 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Volver al inicio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFinalSubmit} className="space-y-5">
              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* ============================ STEP 1 ============================ */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className={labelClass}>Tipo de financiación</span>
                    <div className="mt-1.5 inline-flex w-full rounded-2xl bg-slate-100 p-1.5 sm:w-auto">
                      {(['personal', 'empresa'] as LoanSegment[]).map((seg) => {
                        const active = segment === seg;
                        const Icon = seg === 'personal' ? Users : Briefcase;
                        return (
                          <button
                            key={seg}
                            type="button"
                            onClick={() => switchSegment(seg)}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer sm:flex-none ${
                              active
                                ? 'bg-white text-blue-700 shadow-md'
                                : 'text-slate-500 hover:text-blue-700'
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            {seg === 'personal' ? 'Préstamo personal' : 'Préstamo empresa'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className={labelClass}>Objeto del financiamiento</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {purposes.map((purpose) => {
                        const Icon = PURPOSE_ICONS[purpose.icon];
                        const active = purpose.id === selectedPurpose.id;
                        return (
                          <button
                            key={purpose.id}
                            type="button"
                            onClick={() => setPurposeId(purpose.id)}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-xs font-bold transition-all cursor-pointer ${
                              active
                                ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-100'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-blue-600' : 'text-slate-400'
                              }`}
                            />
                            <span className="leading-tight">{purpose.shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-end justify-between gap-3">
                      <label htmlFor="app-amount" className="text-sm font-bold text-[#040D1A]">
                        Monto deseado
                      </label>
                      <span className="font-display tabular-nums text-2xl font-extrabold text-blue-700">
                        {formatIntegerES(amount)} €
                      </span>
                    </div>
                    <input
                      id="app-amount"
                      type="range"
                      min={config.minAmount}
                      max={config.maxAmount}
                      step={config.amountStep}
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="nova-slider mt-3 w-full"
                      style={{
                        background: `linear-gradient(to right, #00B494 0%, #00B494 ${amountProgress}%, #E4E9EE ${amountProgress}%, #E4E9EE 100%)`,
                      }}
                    />
                    <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-slate-400">
                      {config.amountTicks.map((tick) => (
                        <span key={tick}>{formatIntegerES(tick)} €</span>
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{config.amountRangeNote}</p>
                  </div>

                  <div>
                    <div className="flex items-end justify-between gap-3">
                      <label htmlFor="app-months" className="text-sm font-bold text-[#040D1A]">
                        Plazo de reembolso
                      </label>
                      <span className="font-display tabular-nums text-xl font-extrabold text-[#040D1A]">
                        {months} <span className="text-sm font-bold text-slate-500">meses</span>
                      </span>
                    </div>
                    <input
                      id="app-months"
                      type="range"
                      min={config.minMonths}
                      max={config.maxMonths}
                      step={config.monthStep}
                      value={months}
                      onChange={(e) => setMonths(Number(e.target.value))}
                      className="nova-slider mt-3 w-full"
                      style={{
                        background: `linear-gradient(to right, #00B494 0%, #00B494 ${monthProgress}%, #E4E9EE ${monthProgress}%, #E4E9EE 100%)`,
                      }}
                    />
                    <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-slate-400">
                      {config.monthTicks.map((tick) => (
                        <span key={tick}>{tick} meses</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className={labelClass}>Perfil</span>
                    <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {profiles.map((profile) => {
                        const active = profile.id === profileId;
                        return (
                          <button
                            key={profile.id}
                            type="button"
                            onClick={() => setProfileId(profile.id)}
                            className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                              active
                                ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100'
                                : 'border-slate-200 bg-white hover:border-blue-300'
                            }`}
                          >
                            <span className="flex items-center justify-between gap-2">
                              <span
                                className={`font-display text-sm font-bold ${
                                  active ? 'text-blue-800' : 'text-slate-800'
                                }`}
                              >
                                {profile.label}
                              </span>
                              {profile.tinDiscount > 0 && (
                                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                                  −{profile.tinDiscount.toFixed(2).replace('.', ',')} pp
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                              {profile.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sección oficial de Prestamo Nova: Información del Préstamo */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl leading-none" role="img" aria-label="Dinero">
                        💰
                      </span>
                      <h4 className="font-display text-base font-extrabold text-[#0A2540]">
                        Información del Préstamo
                      </h4>
                    </div>

                    <div>
                      <label htmlFor="app-direct-amount" className={labelClass}>
                        Monto Solicitado (€) *
                      </label>
                      <input
                        id="app-direct-amount"
                        type="number"
                        min={segment === 'empresa' ? 25000 : 1000}
                        max={config.maxAmount}
                        step={100}
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className={`${inputClass} tabular-nums`}
                      />
                      <p className="mt-1 text-[11px] text-slate-500">
                        {segment === 'empresa'
                          ? 'Mínimo: 25.000€ | Máximo: 1.500.000€'
                          : 'Mínimo: 1.000 € | Máximo: 50.000 €'}
                      </p>
                    </div>

                    <div>
                      <label htmlFor="app-direct-months" className={labelClass}>
                        Duración de Rembolso (meses) *
                      </label>
                      <input
                        id="app-direct-months"
                        type="number"
                        min={1}
                        max={config.maxMonths}
                        step={1}
                        value={months}
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className={`${inputClass} tabular-nums`}
                      />
                      <p className="mt-1 text-[11px] text-slate-500">Personal: 12 a 120 meses · Empresa: 12 a 240 meses</p>
                    </div>

                    <div>
                      <label htmlFor="app-comments" className={labelClass}>
                        Comentarios Adicionales (opcional)
                      </label>
                      <textarea
                        id="app-comments"
                        rows={2}
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        placeholder="Cuéntanos para qué necesitas el préstamo..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-slate-500">Cuota mensual estimada</div>
                        <div className="font-display tabular-nums text-2xl font-extrabold text-[#040D1A]">
                          {formatCurrencyES(calc.monthlyPayment)}
                          <span className="text-xs font-normal text-slate-500"> /mes</span>
                        </div>
                      </div>
                      <div className="space-y-0.5 text-right text-xs tabular-nums text-slate-600">
                        <div>
                          TIN fijo: <strong>{formatPercentES(calc.tin)}</strong> · TAE:{' '}
                          <strong>{formatPercentES(calc.tae)}</strong>
                        </div>
                        <div>
                          Total a devolver:{' '}
                          <strong>{formatCurrencyES(calc.totalPayment)}</strong>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-start gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-500">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        El tipo y la cuota mensual se mantienen inalterados durante toda la
                        vida del préstamo. Sin comisión de apertura.
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep(2);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ============================ STEP 2 ============================ */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {isBusiness && (
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Razón social de la empresa *</label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Ej. Nova Proyectos S.L."
                          className={inputClass}
                        />
                      </div>
                    )}

                    <div>
                      <label className={labelClass}>
                        {isBusiness ? 'Nombre del representante *' : 'Nombre *'}
                      </label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Ej. María"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        {isBusiness ? 'Apellidos del representante *' : 'Apellidos *'}
                      </label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Ej. González Pérez"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Correo electrónico *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@correo.es"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Teléfono móvil *</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+34 612 345 678"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Fecha de nacimiento *</label>
                      <input
                        type="date"
                        value={birth}
                        onChange={(e) => setBirth(e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>País de residencia *</label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={inputClass}
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Ciudad *</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ej. Madrid"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <p className="text-[11px] leading-relaxed text-slate-500">
                    Tus datos se tratan de forma confidencial y cifrada. La documentación
                    acreditativa se solicitará tras el acuerdo de principio.
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep(1);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Anterior</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (validateStep2()) setStep(3);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ============================ STEP 3 ============================ */}
              {step === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        {isBusiness
                          ? 'Ingresos netos mensuales del negocio (€) *'
                          : 'Ingresos netos mensuales (€) *'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={50}
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        placeholder="Ej. 2100"
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        {isBusiness
                          ? 'Cuotas mensuales de préstamos actuales (€)'
                          : 'Cargas mensuales (alquiler, créditos) (€)'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={25}
                        value={charges}
                        onChange={(e) => setCharges(e.target.value)}
                        placeholder="0"
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>

                    {isBusiness ? (
                      <>
                        <div>
                          <label className={labelClass}>Forma jurídica *</label>
                          <select
                            value={legalForm}
                            onChange={(e) => setLegalForm(e.target.value)}
                            className={inputClass}
                          >
                            {LEGAL_FORMS.map((f) => (
                              <option key={f}>{f}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className={labelClass}>Antigüedad del negocio *</label>
                          <select
                            value={seniority}
                            onChange={(e) => setSeniority(e.target.value)}
                            className={inputClass}
                          >
                            {SENIORITY_OPTIONS.map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className={labelClass}>Facturación anual (€) *</label>
                          <input
                            type="number"
                            min={0}
                            step={1000}
                            value={annualTurnover}
                            onChange={(e) => setAnnualTurnover(e.target.value)}
                            placeholder="Ej. 420000"
                            className={`${inputClass} tabular-nums`}
                          />
                        </div>

                        <div>
                          <label className={labelClass}>IBAN de abono (opcional)</label>
                          <input
                            type="text"
                            value={iban}
                            onChange={(e) => setIban(e.target.value)}
                            placeholder="ES00 0000 0000 0000 0000 0000"
                            className={`${inputClass} uppercase`}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <label className={labelClass}>Selecciona tu situación *</label>
                          <select
                            value={employment}
                            onChange={(e) => setEmployment(e.target.value)}
                            className={inputClass}
                          >
                            {EMPLOYMENT_OPTIONS.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className={labelClass}>Situación de vivienda *</label>
                          <select
                            value={housing}
                            onChange={(e) => setHousing(e.target.value)}
                            className={inputClass}
                          >
                            {HOUSING_OPTIONS.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className={labelClass}>IBAN de abono (opcional)</label>
                          <input
                            type="text"
                            value={iban}
                            onChange={(e) => setIban(e.target.value)}
                            placeholder="ES00 0000 0000 0000 0000 0000"
                            className={`${inputClass} uppercase`}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Documents upload — structure from the Creditoplus form */}
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-blue-700" />
                      <span className="text-sm font-bold text-[#040D1A]">
                        Documentación justificativa
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                      Formatos aceptados: JPG, PNG o PDF. Se solicitan tras el acuerdo de
                      principio; puedes añadirlos ahora de forma opcional.
                    </p>

                    <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {docSlots.map((slot) => {
                        const doc = docs[slot.key];
                        const isImage = doc && doc.type.startsWith('image/');
                        return (
                          <div key={slot.key}>
                            <span className="mb-1 block text-[11px] font-semibold text-slate-600">
                              {slot.label}
                            </span>
                            {doc ? (
                              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
                                {isImage ? (
                                  <div className="flex flex-col items-center gap-1.5">
                                    <img
                                      src={doc.dataUrl}
                                      alt={doc.name}
                                      className="max-h-32 max-w-full rounded-lg border border-emerald-200 object-contain"
                                    />
                                    <div className="flex items-center justify-between gap-2 w-full">
                                      <span className="text-xs truncate font-medium text-emerald-900">{doc.name}</span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setDocs((prev) => ({ ...prev, [slot.key]: null }))
                                        }
                                        className="shrink-0 rounded p-0.5 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                                        aria-label={`Eliminar ${slot.label}`}
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                      <FileText className="h-4 w-4 text-emerald-700" />
                                      <span className="text-xs truncate font-medium text-emerald-900 max-w-[180px]">{doc.name}</span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setDocs((prev) => ({ ...prev, [slot.key]: null }))
                                      }
                                      className="shrink-0 rounded p-0.5 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                                      aria-label={`Eliminar ${slot.label}`}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700">
                                <Upload className="h-3.5 w-3.5 shrink-0" />
                                <span>Elegir archivo</span>
                                <input
                                  type="file"
                                  accept=".jpg,.jpeg,.png,.pdf"
                                  className="hidden"
                                  onChange={(e) => handleFile(slot.key, e)}
                                />
                              </label>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Real-time effort rate */}
                  {monthlyIncome > 0 && (
                    <div
                      className={`rounded-xl p-3.5 text-xs ring-1 ${
                        effortRatio <= 35
                          ? 'bg-emerald-50 text-emerald-900 ring-emerald-200'
                          : effortRatio <= 40
                          ? 'bg-amber-50 text-amber-900 ring-amber-200'
                          : 'bg-slate-100 text-slate-700 ring-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-bold">
                        <span>Tasa de endeudamiento estimada</span>
                        <span className="tabular-nums">
                          {effortRatio.toFixed(1).replace('.', ',')}%
                        </span>
                      </div>
                      <p className="mt-1">
                        {effortRatio <= 40
                          ? 'Tu capacidad de reembolso se sitúa dentro de los umbrales habitualmente aceptados.'
                          : 'Por encima del 40%, ampliar el plazo o reducir el importe mejora tus posibilidades de aceptación.'}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep(2);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Anterior</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (validateStep3()) setStep(4);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ============================ STEP 4 ============================ */}
              {step === 4 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                      <span className="font-display text-sm font-bold text-[#040D1A]">
                        Resumen de tu solicitud
                      </span>
                      <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                        {isBusiness ? 'Línea Empresa' : 'Línea Personal'} ·{' '}
                        {activeProfile.label}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Titular:</span>
                        <span className="text-right font-semibold text-slate-900">
                          {firstName} {lastName}
                          {isBusiness ? ` · ${companyName}` : ''}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Contacto:</span>
                        <span className="text-right font-semibold text-slate-900">
                          {email} · {phone}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Residencia:</span>
                        <span className="text-right font-semibold text-slate-900">
                          {city}, {country}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-slate-200 pt-2">
                        <span className="text-slate-500">Producto:</span>
                        <span className="text-right font-semibold text-slate-900">
                          {selectedPurpose.label}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Importe y plazo:</span>
                        <span className="text-right font-semibold tabular-nums text-slate-900">
                          {formatCurrencyES(amount, 0)} en {months} meses
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Cuota mensual fija:</span>
                        <span className="text-right font-bold tabular-nums text-blue-700">
                          {formatCurrencyES(calc.monthlyPayment)} / mes
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">TIN / TAE orientativo:</span>
                        <span className="text-right font-semibold tabular-nums text-slate-900">
                          {formatPercentES(calc.tin)} / {formatPercentES(calc.tae)}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Total a devolver:</span>
                        <span className="text-right font-semibold tabular-nums text-slate-900">
                          {formatCurrencyES(calc.totalPayment)}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-slate-200 pt-2">
                        <span className="text-slate-500">
                          {isBusiness ? 'Forma jurídica / antigüedad:' : 'Situación / vivienda:'}
                        </span>
                        <span className="text-right font-semibold text-slate-900">
                          {isBusiness
                            ? `${legalForm} · ${seniority}`
                            : `${employment} · ${housing}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Effort rate bar */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between gap-3 text-xs font-bold text-slate-800">
                      <span>Tasa de endeudamiento estimada</span>
                      <span className="tabular-nums">
                        {monthlyIncome > 0
                          ? `${effortRatio.toFixed(1).replace('.', ',')}%`
                          : '—'}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full ${
                          effortRatio <= 40 ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${Math.min(100, effortRatio)}%` }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                      {monthlyIncome <= 0
                        ? 'Completa tus ingresos para calcular tu tasa de endeudamiento.'
                        : effortRatio <= 40
                        ? 'Tu capacidad de reembolso se sitúa dentro de los umbrales habitualmente aceptados.'
                        : 'Por encima del 40%, ampliar el plazo o reducir el importe mejora tus posibilidades de aceptación.'}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-600">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={acceptPrivacy}
                        onChange={(e) => setAcceptPrivacy(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                      />
                      <span>
                        Acepto la <strong>política de privacidad</strong> y autorizo a
                        Prestamo Nova a estudiar mi solicitud de forma confidencial y
                        conforme al RGPD.
                      </span>
                    </label>

                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={acceptMarketing}
                        onChange={(e) => setAcceptMarketing(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                      />
                      <span>
                        Deseo recibir el seguimiento de mi expediente y ofertas
                        personalizadas por correo electrónico (opcional).
                      </span>
                    </label>
                  </div>

                  {/* WhatsApp Submission Note */}
                  <div className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50/80 p-3.5 text-xs text-emerald-950">
                    <WhatsappIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                    <div>
                      <span className="font-extrabold block text-[#0D632F]">
                        Envío directo a WhatsApp (+34 600 59 73 76)
                      </span>
                      <span className="text-slate-600">
                        Al pulsar el botón, todos los datos completados en el formulario
                        se enviarán directamente a nuestro asesor por WhatsApp para su
                        revisión inmediata.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => {
                        setErrorMsg('');
                        setStep(3);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Modificar</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-7 py-3.5 text-sm font-extrabold text-[#07192B] shadow-md hover:bg-[#20bd5a] disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Enviando formulario a WhatsApp...</span>
                        </>
                      ) : (
                        <>
                          <WhatsappIcon className="h-5 w-5 text-[#07192B]" />
                          <span>Enviar solicitud por WhatsApp</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
