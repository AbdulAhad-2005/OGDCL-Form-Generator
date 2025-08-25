import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MsalProvider } from "@azure/msal-react";
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig } from "./config/authConfig";
import { AuthProvider } from "./contexts/AuthContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

// Import all components
import Dashboard from "./components/Dashboard";
import FormBuilderPage from "./components/FormBuilderPage";
import FormPreviewPage from "./components/FormPreviewPage";
import FormSubmissionPage from "./components/FormSubmissionPage";
import EndUserHome from "./components/EndUserHome";
import ManagerDashboard from "./components/ManagerDashboard";
import FormsList from "./components/FormsList";

// Create MSAL instance
const msalInstance = new PublicClientApplication(msalConfig);

function App() {
  const location = useLocation();

  // Hide header on form builder pages for more screen space
  const hideHeader =
    location.pathname.includes("/edit") || location.pathname.includes("/new");

  return (
    <MsalProvider instance={msalInstance}>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <ErrorBoundary>
            <ProtectedRoute>
              {!hideHeader && <Header />}
              <main className={hideHeader ? "h-screen" : ""}>
                <Routes>
                  {/* Main Dashboard - Admin/Manager view */}
                  <Route path="/" element={<Dashboard />} />

                  {/* Form Management */}
                  <Route path="/forms" element={<FormsList />} />
                  <Route path="/forms/new" element={<FormBuilderPage />} />
                  <Route path="/forms/:id/edit" element={<FormBuilderPage />} />
                  <Route
                    path="/forms/:id/preview"
                    element={<FormPreviewPage />}
                  />

                  {/* End User Interface */}
                  <Route path="/submit" element={<EndUserHome />} />
                  <Route
                    path="/submit/:formId"
                    element={<FormSubmissionPage />}
                  />

                  {/* Manager Interface */}
                  <Route
                    path="/manager-dashboard"
                    element={<ManagerDashboard />}
                  />
                  <Route path="/manager" element={<ManagerDashboard />} />
                  <Route
                    path="/manager/:managerId"
                    element={<ManagerDashboard />}
                  />

                  {/* Redirect old routes for compatibility */}
                  <Route
                    path="/form/edit/:id"
                    element={<Navigate to="/forms/:id/edit" replace />}
                  />
                  <Route
                    path="/form/submit/:id"
                    element={<Navigate to="/submit/:id" replace />}
                  />
                  <Route
                    path="/approvals"
                    element={<Navigate to="/manager" replace />}
                  />
                  <Route
                    path="/user"
                    element={<Navigate to="/submit" replace />}
                  />
                  <Route
                    path="/manager-login"
                    element={<Navigate to="/manager" replace />}
                  />
                  <Route
                    path="/submissions"
                    element={<Navigate to="/manager" replace />}
                  />
                  <Route
                    path="/submissions/:id"
                    element={<FormSubmissionPage />}
                  />

                  {/* 404 fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </ProtectedRoute>
          </ErrorBoundary>
        </div>
      </AuthProvider>
    </MsalProvider>
  );
}

export default App;
