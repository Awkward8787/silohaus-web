import { Route, Routes } from "react-router-dom";
import { Shell } from "./components/Shell";
import { CheckoutPage } from "./pages/CheckoutPage";
import { DocsPage } from "./pages/DocsPage";
import { DownloadPage } from "./pages/DownloadPage";
import { HomePage } from "./pages/HomePage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PricingPage } from "./pages/PricingPage";

export { ThemeProvider } from "./theme-context";

export function AppRoutes() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/privacy" element={<LegalPage path="/privacy" />} />
        <Route path="/terms" element={<LegalPage path="/terms" />} />
        <Route path="/refunds" element={<LegalPage path="/refunds" />} />
        <Route path="/acceptable-use" element={<LegalPage path="/acceptable-use" />} />
        <Route path="/security" element={<LegalPage path="/security" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Shell>
  );
}
