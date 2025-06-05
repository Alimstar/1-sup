import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import PrivateRoute from "@/components/PrivateRoute";

// Components with lazy loading
const Index = lazy(() => import("./pages/Index"));
const Login = lazy(() => import("./pages/Login"));
const UserManagement = lazy(() => import("./pages/UserManagement"));
const Statistics = lazy(() => import("./pages/Statistics"));
const Profile = lazy(() => import("./pages/Profile"));
const Reports = lazy(() => import("./pages/Reports"));
const Documentation = lazy(() => import("./pages/Documentation"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 flex items-center justify-center"><div className="text-center"><div className="loading-spinner"></div><p className="mt-4 text-muted-foreground">Chargement...</p></div></div>}>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<PrivateRoute><Index /></PrivateRoute>} />
                <Route path="/gestion" element={<PrivateRoute><UserManagement /></PrivateRoute>} />
                <Route path="/statistiques" element={<PrivateRoute><Statistics /></PrivateRoute>} />
                <Route path="/profil" element={<PrivateRoute><Profile /></PrivateRoute>} />
                <Route path="/rapports" element={<PrivateRoute><Reports /></PrivateRoute>} />
                <Route path="/documentation" element={<PrivateRoute><Documentation /></PrivateRoute>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
