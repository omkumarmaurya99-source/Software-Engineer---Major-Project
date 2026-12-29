import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BhashaKitProvider } from './context/BhashaKitContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';
import { StorefrontPage } from './pages/StorefrontPage';
import { TranslationStudioPage } from './pages/TranslationStudioPage';
import { RequirementsPage } from './pages/RequirementsPage';
import { UmlPage } from './pages/UmlPage';
import { ProjectPlanPage } from './pages/ProjectPlanPage';
import { EstimationPage } from './pages/EstimationPage';
import { TestingLabPage } from './pages/TestingLabPage';
import { RiskManagementPage } from './pages/RiskManagementPage';
import { DocumentationPage } from './pages/DocumentationPage';

export default function App() {
  return (
    <BhashaKitProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/storefront" element={<StorefrontPage />} />
            <Route path="/studio" element={<TranslationStudioPage />} />
            <Route path="/requirements" element={<RequirementsPage />} />
            <Route path="/uml" element={<UmlPage />} />
            <Route path="/project-plan" element={<ProjectPlanPage />} />
            <Route path="/estimation" element={<EstimationPage />} />
            <Route path="/testing" element={<TestingLabPage />} />
            <Route path="/risks" element={<RiskManagementPage />} />
            <Route path="/docs" element={<DocumentationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BhashaKitProvider>
  );
}
