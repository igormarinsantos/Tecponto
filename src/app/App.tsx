import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import Header from "@/layouts/Header";
import AppRoutes from "./routes";
import RouteSeo, { isKnownPath } from "./RouteSeo";
import ErrorBoundary from "./ErrorBoundary";
import { isAdPage } from "@/features/ads/adPages";

const queryClient = new QueryClient();

// Páginas de anúncio não mostram o menu do site, para a pessoa focar em chamar.
// A página de erro também fica sem menu, limpa.
const SiteHeader = () => {
  const { pathname } = useLocation();
  return isAdPage(pathname) || !isKnownPath(pathname) ? null : <Header />;
};

// Trocar de página limpa um erro anterior.
const PageErrorBoundary = ({ children }: { children: ReactNode }) => (
  <ErrorBoundary key={useLocation().pathname}>{children}</ErrorBoundary>
);

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <RouteSeo />
        <PageErrorBoundary>
          <SiteHeader />
          <AppRoutes />
        </PageErrorBoundary>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
