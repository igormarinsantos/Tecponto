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
const ConsertoGuarulhos = lazy(() => import("@/pages/ConsertoGuarulhos"));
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
      <Route path="/conserto-celular-guarulhos" element={<ConsertoGuarulhos />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
