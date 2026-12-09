import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import { ADMIN_PATH } from "./lib/crm";
import { HelmetProvider } from "react-helmet-async";
import { FranchiseGuide, FranchiseGuides } from "./pages/FranchiseGuides";
import BusinessModelPage from "./pages/BusinessModelPage";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/models/:slug" element={<BusinessModelPage />} />
          <Route path="/franchise-guides" element={<FranchiseGuides />} />
          <Route path="/franchise-guides/:slug" element={<FranchiseGuide />} />
          <Route path={ADMIN_PATH} element={<Admin />} />
          <Route path="/staff-callback" element={<Admin />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
