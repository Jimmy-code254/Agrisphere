/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import { AuthGuard } from "./components/AuthGuard";
import { AssetPreloader } from "./components/AssetManager";
import AIAgronomist from "./pages/AIAgronomist";
import DiseaseDetection from "./pages/DiseaseDetection";
import Marketplace from "./pages/Marketplace";
import MapPage from "./pages/MapPage";
import Weather from "./pages/Weather";
import FarmManagement from "./pages/FarmManagement";
import DroneOperations from "./pages/DroneOperations";
import Analytics from "./pages/Analytics";
import Finance from "./pages/Finance";
import SupplyChain from "./pages/SupplyChain";
import Livestock from "./pages/Livestock";
import Community from "./pages/Community";
import Education from "./pages/Education";
import Research from "./pages/Research";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { SettingsProvider } from "./contexts/SettingsContext";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <NotificationProvider>
          <AssetPreloader>
            <BrowserRouter>
              <Routes>
              <Route element={<RootLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                {/* Add other public routes like About, Pricing here in a real app */}
              </Route>
              
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={
                  <AuthGuard>
                    <Dashboard />
                  </AuthGuard>
                } />
                <Route path="farm" element={
                  <AuthGuard allowedRoles={["Farmer", "Agri-business"]}>
                    <FarmManagement />
                  </AuthGuard>
                } />
                <Route path="livestock" element={
                  <AuthGuard allowedRoles={["Farmer", "Agri-business"]}>
                    <Livestock />
                  </AuthGuard>
                } />
                <Route path="map" element={
                  <AuthGuard>
                    <MapPage />
                  </AuthGuard>
                } />
                <Route path="ai" element={
                  <AuthGuard>
                    <AIAgronomist />
                  </AuthGuard>
                } />
                <Route path="disease" element={
                  <AuthGuard allowedRoles={["Farmer", "Researcher"]}>
                    <DiseaseDetection />
                  </AuthGuard>
                } />
                <Route path="weather" element={
                  <AuthGuard>
                    <Weather />
                  </AuthGuard>
                } />
                <Route path="drone" element={
                  <AuthGuard allowedRoles={["Farmer", "Agri-business", "Drone Pilot"]}>
                    <DroneOperations />
                  </AuthGuard>
                } />
                <Route path="marketplace" element={
                  <AuthGuard allowedRoles={["Farmer", "Buyer", "Agri-business", "Investor"]}>
                    <Marketplace />
                  </AuthGuard>
                } />
                <Route path="supply" element={
                  <AuthGuard allowedRoles={["Farmer", "Buyer", "Logistics"]}>
                    <SupplyChain />
                  </AuthGuard>
                } />
                <Route path="finance" element={
                  <AuthGuard allowedRoles={["Farmer", "Investor", "Buyer"]}>
                    <Finance />
                  </AuthGuard>
                } />
                <Route path="analytics" element={
                  <AuthGuard allowedRoles={["Farmer", "Agri-business", "Researcher", "Investor"]}>
                    <Analytics />
                  </AuthGuard>
                } />
                <Route path="community" element={
                  <AuthGuard>
                    <Community />
                  </AuthGuard>
                } />
                <Route path="education" element={
                  <AuthGuard>
                    <Education />
                  </AuthGuard>
                } />
                <Route path="research" element={
                  <AuthGuard allowedRoles={["Researcher", "Investor"]}>
                    <Research />
                  </AuthGuard>
                } />
                
                {/* Fallback for unbuilt pages */}
                <Route path="*" element={
                  <div className="flex h-[50vh] items-center justify-center flex-col text-slate-500">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">Module Active</h2>
                    <p>Core systems online. Additional UI rendering pending updates.</p>
                  </div>
                } />
              </Route>
            </Routes>
          </BrowserRouter>
          </AssetPreloader>
        </NotificationProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}



