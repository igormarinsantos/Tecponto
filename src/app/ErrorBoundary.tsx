import { Component, type ReactNode } from "react";
import ErrorPage from "@/pages/ErrorPage";

// Se alguma parte do site quebrar (inclusive arquivo antigo que sumiu depois de uma
// publicação), mostra a página de erro no lugar da tela branca.
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Erro ao abrir a página:", error);
  }

  render() {
    return this.state.failed ? <ErrorPage kind="falha" /> : this.props.children;
  }
}

export default ErrorBoundary;
