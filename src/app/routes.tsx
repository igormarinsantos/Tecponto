import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

// Cada página baixa só o próprio código, então a página de anúncio abre mais rápido.
const Home = lazy(() => import("@/pages/Home"));
const Repare = lazy(() => import("@/pages/Repare"));
const Troque = lazy(() => import("@/pages/Troque"));
const Compre = lazy(() => import("@/pages/Compre"));
const Garantia = lazy(() => import("@/pages/Garantia"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const Contato = lazy(() => import("@/pages/Contato"));
const AdLanding = lazy(() => import("@/pages/AdLanding"));
const NotFound = lazy(() => import("@/pages/NotFound"));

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
      {/* Páginas de anúncio por nicho (textos em features/ads/adNiches.tsx) */}
      <Route path="/conserto-celular-guarulhos" element={<AdLanding niche="geral" />} />
      <Route path="/troca-de-tela-guarulhos" element={<AdLanding niche="tela" />} />
      <Route path="/troca-de-bateria-guarulhos" element={<AdLanding niche="bateria" />} />
      <Route path="/conserto-iphone-guarulhos" element={<AdLanding niche="iphone" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
