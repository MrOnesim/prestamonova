import { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { LoanApplicationModal } from './components/LoanApplicationModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import {
  AmortizationModal,
  ApplicationTrackerModal,
} from './components/UtilityModals';
import {
  LoanApplicationRecord,
  LoanProfileId,
  LoanPurposeId,
  LoanSegment,
} from './data/loanData';

const PersonalLoansPage = lazy(() => import('./pages/PersonalLoansPage'));
const BusinessLoansPage = lazy(() => import('./pages/BusinessLoansPage'));
const SimulatorPage = lazy(() => import('./pages/SimulatorPage'));
const VentajasPage = lazy(() => import('./pages/VentajasPage'));
const OpinionesPage = lazy(() => import('./pages/OpinionesPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactoPage = lazy(() => import('./pages/ContactoPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

const STORAGE_KEY = 'prestamonova_applications_v2';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center">Cargando...</div>}>
        <AppShell />
      </Suspense>
    </BrowserRouter>
  );
}

/**
 * Shell del sitio. En /admin se muestra únicamente el panel de administración,
 * sin la barra pública ni el pie de página, tal como en un back-office.
 */
function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Support legacy hash URLs (e.g. /#/admin): rewrite them to real paths
  // so bookmarks like https://.../#/admin keep working with BrowserRouter.
  useEffect(() => {
    const h = window.location.hash;
    if (h.startsWith('#/')) {
      const target = h.slice(1) + window.location.search;
      window.history.replaceState(null, '', target);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  }, []);

  // Modals
  const [applyOpen, setApplyOpen] = useState<boolean>(false);
  const [amortizationOpen, setAmortizationOpen] = useState<boolean>(false);
  const [trackerOpen, setTrackerOpen] = useState<boolean>(false);

  // Amortization modal parameters
  const [amortAmount, setAmortAmount] = useState<number>(12000);
  const [amortMonths, setAmortMonths] = useState<number>(48);
  const [amortTin, setAmortTin] = useState<number>(5.45);
  const [amortLabel, setAmortLabel] = useState<string>('Préstamo Personal');

  // Application modal initial values
  const [modalSegment, setModalSegment] = useState<LoanSegment>('personal');
  const [modalProfileId, setModalProfileId] = useState<LoanProfileId>('estandar');
  const [modalAmount, setModalAmount] = useState<number>(10000);
  const [modalMonths, setModalMonths] = useState<number>(48);
  const [modalPurposeId, setModalPurposeId] = useState<LoanPurposeId>('trabajos');

  // Saved applications (tracker modal)
  const [savedApplications, setSavedApplications] = useState<
    LoanApplicationRecord[]
  >([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedApplications(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSaveApplication = (record: LoanApplicationRecord) => {
    setSavedApplications((prev) => {
      const next = [record, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleOpenAmortization = (
    amount: number,
    months: number,
    tin: number,
    label: string
  ) => {
    setAmortAmount(amount);
    setAmortMonths(months);
    setAmortTin(tin);
    setAmortLabel(label);
    setAmortizationOpen(true);
  };

  const openApplyForPersonal = () => {
    setModalSegment('personal');
    setModalProfileId('estandar');
    setModalAmount(10000);
    setModalMonths(48);
    setModalPurposeId('trabajos');
    setApplyOpen(true);
  };

  const openApplyForBusiness = () => {
    setModalSegment('empresa');
    setModalProfileId('estandar');
    setModalAmount(150000);
    setModalMonths(48);
    setModalPurposeId('tesoreria');
    setApplyOpen(true);
  };

  const openApplyWith = (params: {
    segment: LoanSegment;
    profileId: LoanProfileId;
    amount: number;
    months: number;
    purposeId: LoanPurposeId;
  }) => {
    setModalSegment(params.segment);
    setModalProfileId(params.profileId);
    setModalAmount(params.amount);
    setModalMonths(params.months);
    setModalPurposeId(params.purposeId);
    setApplyOpen(true);
  };

  /* ----------------------- Panel de administración ----------------------- */
  if (isAdminRoute) {
    return <AdminPage />;
  }

  /* --------------------------- Sitio público ---------------------------- */
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 font-sans antialiased">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenApply={() => setApplyOpen(true)}
                onOpenApplyWith={openApplyWith}
                onOpenAmortization={handleOpenAmortization}
              />
            }
          />
          <Route
            path="/prestamo-personal"
            element={
              <PersonalLoansPage
                onOpenApply={openApplyForPersonal}
                onOpenAmortization={handleOpenAmortization}
              />
            }
          />
          <Route
            path="/prestamo-empresa"
            element={
              <BusinessLoansPage
                onOpenApply={openApplyForBusiness}
                onOpenAmortization={handleOpenAmortization}
              />
            }
          />
          <Route
            path="/simulador"
            element={<SimulatorPage onOpenApply={() => setApplyOpen(true)} />}
          />
          <Route
            path="/ventajas"
            element={<VentajasPage onOpenApply={() => setApplyOpen(true)} />}
          />
          <Route
            path="/opiniones"
            element={<OpinionesPage onOpenApply={() => setApplyOpen(true)} />}
          />
          <Route
            path="/faq"
            element={<FaqPage onOpenApply={() => setApplyOpen(true)} />}
          />
          <Route path="/contacto" element={<ContactoPage />} />

          {/* Legal pages */}
          <Route path="/aviso-legal" element={<LegalPage />} />
          <Route path="/politica-privacidad" element={<LegalPage />} />
          <Route path="/terminos-condiciones" element={<LegalPage />} />
          <Route path="/politica-cookies" element={<LegalPage />} />

          {/* Fallback */}
          <Route
            path="*"
            element={
              <HomePage
                onOpenApply={() => setApplyOpen(true)}
                onOpenApplyWith={openApplyWith}
                onOpenAmortization={handleOpenAmortization}
              />
            }
          />
        </Routes>
      </main>

      <Footer />

      <FloatingWhatsApp />

      {/* Multi-step loan application modal (sends to WhatsApp + admin store) */}
      <LoanApplicationModal
        isOpen={applyOpen}
        onClose={() => setApplyOpen(false)}
        initialSegment={modalSegment}
        initialProfileId={modalProfileId}
        initialAmount={modalAmount}
        initialMonths={modalMonths}
        initialPurposeId={modalPurposeId}
        onSuccessSave={handleSaveApplication}
        onOpenTracker={() => setTrackerOpen(true)}
      />

      {/* Amortization table modal */}
      <AmortizationModal
        isOpen={amortizationOpen}
        onClose={() => setAmortizationOpen(false)}
        amount={amortAmount}
        months={amortMonths}
        tin={amortTin}
        purposeLabel={amortLabel}
        onApplyFromSchedule={() => setApplyOpen(true)}
      />

      {/* Application status tracker modal */}
      <ApplicationTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        savedApplications={savedApplications}
        onStartNewApplication={() => setApplyOpen(true)}
      />
    </div>
  );
}

export default App;
