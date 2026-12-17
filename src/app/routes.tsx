import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { adPages, type AdNicheKey } from "@/features/ads/adPages";

// Cada página baixa só o próprio código, então a página de anúncio abre mais rápido.
const Home = lazy(() => import("@/pages/Home"));
const Repare = lazy(() => import("@/pages/Repare"));
const Troque = lazy(() => import("@/pages/Troque"));
const Compre = lazy(() => import("@/pages/Compre"));
const Garantia = lazy(() => import("@/pages/Garantia"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const Contato = lazy(() => import("@/pages/Contato"));
const Privacidade = lazy(() => import("@/pages/Privacidade"));
const AdLanding = lazy(() => import("@/pages/AdLanding"));
const ErrorPage = lazy(() => import("@/pages/ErrorPage"));

const adNicheKeys = Object.keys(adPages) as AdNicheKey[];

const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-screen bg-background" />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/repare" element={<Repare />} />
      <Route path="/troque" element={<Troque />} />
      <Route path="/compre" element={<Compre />} />
      <Route path="/garantia" element={<Garantia />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/privacidade" element={<Privacidade />} />
      {/* Páginas de anúncio por nicho (lista em features/ads/adPages.ts) */}
      {adNicheKeys.map((niche) => (
        <Route key={niche} path={adPages[niche].path} element={<AdLanding niche={niche} />} />
      ))}
      <Route path="*" element={<ErrorPage kind="404" />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
