import React from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { ClinicProvider } from './context/ClinicContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { CasesPage } from './pages/CasesPage';
import { TeamTechPage } from './pages/TeamTechPage';
import { PlansPage } from './pages/PlansPage';
import { BookingPage } from './pages/BookingPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { PatientPortalPage } from './pages/PatientPortalPage';
import { EmergenciesPage } from './pages/EmergenciesPage';
import { LegalPage } from './pages/LegalPage';

export const App: React.FC = () => {
  return (
    <ClinicProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tratamientos" element={<TreatmentsPage />} />
            <Route path="/tratamientos/:slug" element={<TreatmentDetailPage />} />
            <Route path="/casos" element={<CasesPage />} />
            <Route path="/equipo" element={<TeamTechPage />} />
            <Route path="/planes" element={<PlansPage />} />
            <Route path="/agendar" element={<BookingPage />} />
            <Route path="/confirmacion" element={<ConfirmationPage />} />
            <Route path="/portal" element={<PatientPortalPage />} />
            <Route path="/urgencias" element={<EmergenciesPage />} />
            <Route path="/legal/:slug" element={<LegalPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ClinicProvider>
  );
};

export default App;
