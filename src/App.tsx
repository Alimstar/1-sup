
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LocalizationProvider } from "./contexts/LocalizationContext";
import { AuthProvider } from "./components/auth/AuthProvider";
import PrivateRoute from "./components/PrivateRoute";
import EnhancedIndex from "./components/advanced/EnhancedIndex";
import UserManagement from "./pages/UserManagement";
import Statistics from "./pages/Statistics";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Documentation from "./pages/Documentation";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <LocalizationProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Route publique de connexion */}
              <Route path="/login" element={<Login />} />
              
              {/* Routes protégées nécessitant une authentification */}
              <Route path="/" element={
                <PrivateRoute>
                  <EnhancedIndex />
                </PrivateRoute>
              } />
              
              <Route path="/gestion" element={
                <PrivateRoute requireAdmin={true}>
                  <UserManagement />
                </PrivateRoute>
              } />
              
              <Route path="/statistiques" element={
                <PrivateRoute>
                  <Statistics />
                </PrivateRoute>
              } />
              
              <Route path="/rapports" element={
                <PrivateRoute>
                  <Reports />
                </PrivateRoute>
              } />
              
              <Route path="/profile" element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } />
              
              <Route path="/documentation" element={
                <PrivateRoute>
                  <Documentation />
                </PrivateRoute>
              } />
              
              {/* Redirection vers login pour les routes non définies */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </LocalizationProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
