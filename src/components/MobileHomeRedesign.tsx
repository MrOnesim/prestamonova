import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Briefcase,
  Smartphone,
  Send,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Percent,
  Star,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react';

// ============================================================================
// CONFIGURATION DES SCENARIOS "GRAND TEST"
// ============================================================================

const TEST_SCENARIOS = [
  {
    id: 'personal-reform',
    label: 'R�nover ma maison',
    icon: '??',
    segment: 'personal',
    amount: 25000,
    months: 120,
    purpose: 'reform',
    profile: 'standard',
    description: 'Travaux, cuisine, salle de bain...',
    ctaLabel: 'Tester 25 000 � / 10 ans',
  },
  {
    id: 'personal-car',
    label: 'Acheter une voiture',
    icon: '??',
    segment: 'personal',
    amount: 18000,
    months: 60,
    purpose: 'vehicle',
    profile: 'standard',
    description: 'Neuve ou occasion, sans apport',
    ctaLabel: 'Tester 18 000 � / 5 ans',
  },
  {
    id: 'business-growth',
    label: 'D�velopper mon activit�',
    icon: '??',
    segment: 'empresa',
    amount: 50000,
    months: 72,
    purpose: 'working_capital',
    profile: 'autonomo',
    description: 'Tr�sorerie, mat�riel, expansion',
    ctaLabel: 'Tester 50 000 � / 6 ans',
  },
] as const;

// ============================================================================
// QUESTIONS FR�QUENTES (Format accord�on mobile)
// ============================================================================

const FAQ_ITEMS = [
  {
    q: 'Combien de temps pour obtenir une r�ponse ?',
    a: 'Moins de 24h ouvr�es apr�s envoi du dossier complet. Notre �quipe analyse chaque demande rapidement.',
  },
  {
    q: 'Y a-t-il des frais de dossier ou d\'ouverture ?',
    a: 'Non. 0 � de commission d\'ouverture, 0 � de frais de dossier. La transparence est notre priorit�.',
  },
  {
    q: 'Puis-je rembourser par anticipation ?',
    a: 'Oui, sans p�nalit�s. La cancellation anticip�e est gratuite � tout moment.',
  },
  {
    q: 'Faut-il changer de banque ?',
    a: 'Non. Le pr�t est ind�pendant de votre banque actuelle. Les virements se font sur votre compte habituel.',
  },
];

// ============================================================================
// T�MOIGNAGES (Carousel mobile simple)
// ============================================================================

const TESTIMONIALS = [
  {
    name: 'Marie D.',
    city: 'Madrid',
    stars: 5,
    text: 'J\'ai obtenu 22 000 � pour ma r�novation en 48h. Processus simple, taux fixe, zero surprise.',
  },
  {
    name: 'Carlos R.',
    city: 'Barcelone',
    stars: 5,
    text: 'Pour mon food-truck, 45 000 � avec 6 mois de carence. Mon conseiller a tout g�r� par WhatsApp.',
  },
  {
    name: 'Ana L.',
    city: 'Valence',
    stars: 5,
    text: 'Regroup� mes 3 cr�dits en un seul. Mensualit� divis�e par 2. Je dors tranquille maintenant.',
  },
];

// ============================================================================
// COMPOSANT PRINCIPAL - MOBILE HOME REDESIGN
// ============================================================================

export const MobileHomeRedesign: React.FC<{ onOpenApply: () => void }> = ({ 
  onOpenApply 
}) => {
  const [selectedScenario, setSelectedScenario] = useState<typeof TEST_SCENARIOS[0] | null>(null);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsappData, setWhatsappData] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // G�n�rer le message WhatsApp pr�-rempli
  const generateWhatsAppMessage = (scenario: typeof TEST_SCENARIOS[0]) => {
    const labels: Record<string, string> = {
      'personal': 'Pr�t Personnel',
      'empresa': 'Pr�t Entreprise',
      'reform': 'R�novation',
      'vehicle': 'V�hicule',
      'working_capital': 'Fonds de roulement',
    };
    
    // Calcul approximatif (TIN 5.5% personnel, 4.2% entreprise)
    const tin = scenario.segment === 'personal' ? 5.5 : 4.2;
    const monthlyRate = tin / 100 / 12;
    const monthlyPayment = scenario.amount * monthlyRate * Math.pow(1 + monthlyRate, scenario.months) / (Math.pow(1 + monthlyRate, scenario.months) - 1);
    const totalPayment = monthlyPayment * scenario.months;

    return `*SIMULATION PR�T - PRESTAMO NOVA*
????????????????????
?? *Type:* ${labels[scenario.segment]}
?? *Projet:* ${labels[scenario.purpose] || scenario.label}
?? *Montant:* ${scenario.amount.toLocaleString('fr-FR')} �
?? *Dur�e:* ${scenario.months} mois (${scenario.months/12} ans)
?? *Mensualit� estim�e:* ${monthlyPayment.toFixed(2).replace('.', ',')} �/mois
?? *TIN fixe:* ${tin}% | *TAE:* ~${(tin + 0.3).toFixed(1)}%
?? *Total � rembourser:* ${totalPayment.toFixed(2).replace('.', ',')} �
????????????????????
Bonjour, j'ai fait cette simulation et je souhaite �tre contact� pour avancer sur mon dossier.`;
  };

  const handleScenarioClick = (scenario: typeof TEST_SCENARIOS[0]) => {
    setSelectedScenario(scenario);
    const msg = generateWhatsAppMessage(scenario);
    setWhatsappData(msg);
    setShowWhatsAppModal(true);
  };

  const openWhatsApp = () => {
    if (whatsappData) {
      const url = `https://wa.me/34600000000?text=${encodeURIComponent(whatsappData)}`;
      window.open(url, '_blank');
    }
    setShowWhatsAppModal(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(whatsappData);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ================================================================
          1. HERO FULL-SCREEN MOBILE - Photo background + 2 CTA
          ================================================================ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/4247819/pexels-photo-4247819.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1080&h=1920"
            alt="Couple planifiant leur projet de vie"
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#040D1A]/80 via-[#0A1E35]/60 to-transparent" />
        </div>

        {/* Floating particles/glow effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-10 w-48 h-48 rounded-full bg-emerald-400/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-10 w-64 h-64 rounded-full bg-sky-400/15 blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 px-5 pb-10 pt-20 max-w-md mx-auto w-full text-center">
          {/* Badge de confiance */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-2 mb-6 border border-white/20">
            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
            <span className="text-sm font-semibold text-white">R�ponse en &lt; 24h � 100% en ligne</span>
          </div>

          {/* Titre principal */}
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-white mb-4">
            Votre projet m�rite
            <br />
            <span className="bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
              le bon financement
            </span>
          </h1>

          {/* Sous-titre */}
          <p className="text-slate-100/90 text-base leading-relaxed mb-8 max-w-xs mx-auto">
            Pr�t personnel jusqu'� 50 000 � ou financement entreprise jusqu'� 1,5 M�.
            Taux fixe, z�ro frais cach�, sans changer de banque.
          </p>

          {/* 2 BOUTONS PRINCIPAUX - Mobile First */}
          <div className="space-y-3">
            {/* CTA Principal - Demander un pr�t */}
            <button
              type="button"
              onClick={onOpenApply}
              className="w-full flex items-center justify-center gap-3 rounded-2xl bg-emerald-500 px-6 py-4.5 text-lg font-extrabold text-[#07192B] shadow-xl shadow-emerald-500/30 hover:bg-emerald-400 active:scale-[0.98] transition-all cursor-pointer border-0"
            >
              <span>Demander mon pr�t</span>
              <ArrowRight className="h-6 w-6" />
            </button>

            {/* CTA Secondaire - Simulateur rapide */}
            <button
              type="button"
              onClick={() => document.getElementById('grand-test')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full flex items-center justify-center gap-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 px-6 py-4.5 text-lg font-bold text-white hover:bg-white/25 transition-all cursor-pointer"
            >
              <Smartphone className="h-6 w-6" />
              <span>Tester ma mensualit�</span>
            </button>
          </div>

          {/* Indicateurs de confiance - minimal */}
          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-200/80">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span>0 � frais</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-sky-300" />
              <span>Annulation gratuite</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Percent className="h-4 w-4 text-emerald-300" />
              <span>Taux fixe garanti</span>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
            <ArrowRight className="h-6 w-6 text-white/50 rotate-90" />
          </div>
        </div>
      </section>

      {/* ================================================================
          2. GRAND TEST - 3 Sc�narios pr�-remplis (Mobile Cards)
          ================================================================ */}
      <section 
        id="grand-test" 
        className="py-16 px-5 bg-slate-50"
        aria-labelledby="grand-test-title"
      >
        <div className="max-w-md mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
              Grand Test Rapide
            </span>
            <h2 id="grand-test-title" className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              Choisissez votre projet, voyez la mensualit�
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              3 sc�narios r�els pr�-configur�s. Un clic = simulation + WhatsApp pr�t � envoyer.
            </p>
          </div>

          {/* Scenario Cards - Stack vertical sur mobile */}
          <div className="space-y-4" role="list">
            {TEST_SCENARIOS.map((scenario, index) => (
              <article
                key={scenario.id}
                className={`relative group rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                  selectedScenario?.id === scenario.id
                    ? 'border-emerald-400 bg-white ring-2 ring-emerald-100 shadow-lg shadow-emerald-100'
                    : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-md'
                }`}
                role="listitem"
              >
                {/* Card Content */}
                <button
                  type="button"
                  onClick={() => handleScenarioClick(scenario)}
                  className="w-full p-5 text-left flex items-start gap-4"
                  aria-pressed={selectedScenario?.id === scenario.id}
                >
                  {/* Icon Circle */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center text-2xl shadow-lg shadow-blue-500/25">
                    {scenario.icon}
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-base font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors">
                      {scenario.label}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-500">{scenario.description}</p>
                    
                    {/* Preview details */}
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-medium">
                        {scenario.amount.toLocaleString('fr-FR')} �
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
                        {scenario.months} mois
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">
                        TIN ~{scenario.segment === 'personal' ? '5,5%' : '4,2%'}
                      </span>
                    </div>
                  </div>

                  {/* Arrow indicator */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-emerald-50 group-hover:text-emerald-600 flex items-center justify-center transition-all">
                    <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                  </div>
                </button>

                {/* Selected state - Show estimated payment & WhatsApp action */}
                {selectedScenario?.id === scenario.id && (
                  <div className="border-t border-emerald-100 bg-emerald-50/50 px-5 py-4 animate-fade-in">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                          <Send className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-emerald-800">Mensualit� estim�e</p>
                          {/* Quick calc */}
                          <p className="font-display text-xl font-extrabold text-emerald-700">
                            {(() => {
                              const tin = scenario.segment === 'personal' ? 5.5 : 4.2;
                              const r = tin / 100 / 12;
                              const pmt = scenario.amount * r * Math.pow(1 + r, scenario.months) / (Math.pow(1 + r, scenario.months) - 1);
                              return pmt.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' �';
                            })()}/mois
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleScenarioClick(scenario)}
                        className="flex-shrink-0 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-emerald-400 transition-all flex items-center gap-2"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Envoyer par WhatsApp</span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* CTA vers simulateur complet */}
          <div className="mt-8 text-center">
            <Link
              to="/simulador"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-500 bg-white px-6 py-3.5 text-base font-bold text-blue-700 hover:bg-blue-50 transition-all"
            >
              <span>Acc�der au simulateur complet</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. WHATSAPP MODAL - Pattern pr�-rempli
          ================================================================ */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="whatsapp-modal-title">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-in sm:rounded-3xl">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 id="whatsapp-modal-title" className="font-display text-lg font-bold text-[#0A2540]">
                    Pr�t � envoyer
                  </h3>
                  <p className="text-xs text-slate-500">Message pr�-rempli pour votre conseiller</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowWhatsAppModal(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                aria-label="Fermer"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Message Preview */}
            <div className="p-5 max-h-64 overflow-y-auto bg-slate-50/50">
              <pre className="text-sm font-mono text-slate-700 whitespace-pre-wrap leading-relaxed">{whatsappData}</pre>
            </div>

            {/* Actions */}
            <div className="p-5 border-t border-slate-100 space-y-3">
              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full flex items-center justify-center gap-3 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-extrabold text-[#07192B] shadow-lg hover:bg-[#20bd5a] transition-all"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Ouvrir dans WhatsApp</span>
                <ExternalLink className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={copyToClipboard}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                <span>Copier le message</span>
              </button>
              <button
                type="button"
                onClick={() => setShowWhatsAppModal(false)}
                className="w-full text-center text-sm font-medium text-slate-500 hover:text-slate-700"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          4. QUESTIONS FR�QUENTES - Accord�on mobile
          ================================================================ */}
      <section className="py-16 px-5 bg-white border-y border-slate-100" aria-labelledby="faq-title">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
              Questions fr�quentes
            </span>
            <h2 id="faq-title" className="font-display text-2xl font-extrabold text-[#0A2540]">
              R�ponses rapides � vos doutes
            </h2>
          </div>

          <div className="space-y-3" role="list">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={index}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden"
                role="listitem"
                open={openFaqIndex === index}
              >
                <summary
                  className="flex items-center justify-between p-5 cursor-pointer list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenFaqIndex(openFaqIndex === index ? null : index);
                  }}
                >
                  <p className="font-display text-base font-semibold text-[#0A2540] pr-4">
                    {item.q}
                  </p>
                  <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center transition-all group-open:rotate-180">
                    <ChevronDown className="h-4 w-4 text-slate-500" />
                  </div>
                </summary>
                <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed animate-fade-in">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          5. T�MOIGNAGES - Carousel mobile simple
          ================================================================ */}
      <section className="py-16 px-5 bg-slate-50" aria-labelledby="testimonials-title">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 mb-3">
              Ils nous font confiance
            </span>
            <h2 id="testimonials-title" className="font-display text-2xl font-extrabold text-[#0A2540]">
              Ce que disent nos clients
            </h2>
          </div>

          {/* Testimonial Card */}
          <div className="relative">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  testimonialIndex === index ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
              >
                <article className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  {/* Quote */}
                  <blockquote className="text-slate-700 leading-relaxed mb-5 italic">
                    {"{testimonial.text}"}
                  </blockquote>
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center font-display font-bold text-white">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-display font-bold text-[#0A2540]">{testimonial.name}</p>
                      <p className="text-xs text-slate-500">{testimonial.city}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}

            {/* Dots Navigation */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setTestimonialIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    testimonialIndex === index
                      ? 'bg-blue-600 w-8'
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`T�moignage ${index + 1}`}
                  aria-current={testimonialIndex === index ? 'true' : 'false'}
                />
              ))}
            </div>
          </div>

          {/* CTA vers page avis */}
          <div className="mt-8 text-center">
            <Link
              to="/opiniones"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <span>Voir tous les avis ({TESTIMONIALS.length}+)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          6. FOOTER MINIMAL MOBILE
          ================================================================ */}
      <footer className="bg-[#040D1A] text-white py-10 px-5">
        <div className="max-w-md mx-auto space-y-6 text-center">
          {/* Logo + Tagline */}
          <div>
            <svg className="mx-auto h-10 w-10 text-emerald-400 mb-3" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/>
              <path d="M10 16l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-slate-300 text-sm">Prestamo Nova - Financement transparent pour tous vos projets</p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400" aria-label="Footer navigation">
            <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
            <Link to="/contacto" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/ventajas" className="hover:text-white transition-colors">Avantages</Link>
            <Link to="/opiniones" className="hover:text-white transition-colors">Avis</Link>
            <Link to="/legal" className="hover:text-white transition-colors">Mentions l�gales</Link>
          </nav>

          {/* Copyright */}
          <p className="text-[11px] text-slate-500">
            � 2025 Prestamo Nova. Interm�diaire de cr�dit enregistr�. Banque de Espa�a.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MobileHomeRedesign;
