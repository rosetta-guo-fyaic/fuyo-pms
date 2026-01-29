import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Whitepaper from "./pages/Whitepaper";
import ProductCodes from "./pages/ProductCodes";
import PoolKeys from "./pages/PoolKeys";
import SOPManagement from "./pages/SOPManagement";
import Orders from "./pages/Orders";
import Suppliers from "./pages/Suppliers";
import ExceptionCenter from "./pages/ExceptionCenter";
import Analytics from "./pages/Analytics";
import SystemSettings from "./pages/SystemSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/whitepaper" element={<Whitepaper />} />
            <Route path="/products/codes" element={<ProductCodes />} />
            <Route path="/operations/poolkeys" element={<PoolKeys />} />
            <Route path="/operations/sop" element={<SOPManagement />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/exceptions" element={<ExceptionCenter />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<SystemSettings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
